import { useSearch } from "@tanstack/react-router";
import { SearchHeader } from "./components/header"
import { useAnimals } from "./hooks/use-animals";
import Card from "./components/card"
import { useState } from "react";
import type { Animal } from "@/entities/animal";
import EmptyAlert from "./components/empty-alert"
import AnimalList from "./components/animal-list";

import "./style.css"

type Query = {
  q: string
}

export default () => {
    const query : string = useSearch({
        from:"/search",
        select:(search : Query) => search.q
    });

    const { data } = useAnimals(query)

    const [selected, setSelected] = useState<Animal | undefined>()

    const onSelect = (data: Animal) => {
        setSelected(data)
    }
    
    return <div className="search-container">
        <SearchHeader query={query}/>
        <div className="content-container">
            <div className="search-card-container">
                {!data || !query ? <EmptyAlert>
                    <EmptyAlert.Message>No results found for: <span style={{fontWeight: 500}}>{query}</span></EmptyAlert.Message>
                    <EmptyAlert.Message>Try looking for: <span style={{fontWeight: 500}}>insect, fish, horse, crocodilla, bear, cetacean, cow, lion, rabbit, cat, snake, dog, bird</span></EmptyAlert.Message>
                </EmptyAlert> :<AnimalList key={query} data={data} onSelect={onSelect}/>
                }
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