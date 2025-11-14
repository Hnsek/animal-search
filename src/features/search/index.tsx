import { useSearch } from "@tanstack/react-router";
import { SearchHeader } from "./components/header"
import { useAnimals } from "./hooks/use-animals";
import Card from "./components/card"
import { useState } from "react";
import type { Animal } from "@/entities/animal";

import "./style.css"

type Query = {
  q: string
}

export default () => {
    const query : string = useSearch({
        from:"/search",
        select:(search : Query) => search.q
    });

    const { data, loading } = useAnimals()

    const [selected, setSelected] = useState<Animal | undefined>()

    const onSelect = (data: Animal) => {
        setSelected(data)
    }

    return <div className="search-container">
        <SearchHeader query={query}/>
        <div className="content-container">
            <div className="search-card-container">
                <Card.Container >
                    {data.map((animal) => {
                        return <Card key={animal.id}>
                            <Card.Subtitle>{animal.url}</Card.Subtitle>
                            <Card.Title>
                                <button style={{cursor: "pointer"}} onClick={() => onSelect(animal)}>{animal.title}</button>
                            </Card.Title>
                            <Card.Description>{animal.description}</Card.Description>
                        </Card>
                    })}
                </Card.Container>
            </div>
            {
                selected ? 
                    <div className="selected-container">
                        <Card.Bordered>
                            <Card.Image url={selected.image}/>
                            <Card.Subtitle>{selected.url}</Card.Subtitle>
                            <Card.Title>{selected.title}</Card.Title>
                            <Card.Description>{selected.description}</Card.Description>
                        </Card.Bordered>
                    </div>
                    :
                    undefined
            }

        </div>
    </div>
    }