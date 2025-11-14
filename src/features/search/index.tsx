import { useSearch } from "@tanstack/react-router";
import { SearchHeader } from "./components/header"
import { useAnimals } from "./hooks/use-animals";
import Card from "./components/card"

type Query = {
  q: string
}

export default () => {
    const query : string = useSearch({
        from:"/search",
        select:(search : Query) => search.q
    });

    const { data, loading } = useAnimals()

    return <div style={{ width: "100vw", height: "100vh", overflow:"hidden"}}>
        <SearchHeader query={query}/>
        <div style={{ width: "100%", height: "100%", overflowX:"hidden", padding:"2em"}}>
            <Card.Container classname="">
                {data.map((animal) => {
                    return <Card>
                        <Card.Subtitle>{animal.url}</Card.Subtitle>
                        <Card.Title>{animal.title}</Card.Title>
                        <Card.Description>{animal.description}</Card.Description>
                    </Card>
                })}
            </Card.Container>
        </div>
    </div>
    }