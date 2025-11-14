import type { Animal } from "@/entities/animal"
import Card from "../card"

type AnimalListProps = {
    data: Animal[],
    onSelect: (data: Animal) => void
}

export const AnimalList = (props : AnimalListProps) => {
    
    
    if(!props.data.length){
        return [...new Array(10)]
            .map((_, index) => {
                return <Card key={index} style={{marginBottom: "2em"}}>
                    <Card.Loading style={{width:"30%"}}/>
                    <Card.Loading style={{width:"20%"}}/>
                    <Card.Loading/>
                </Card>
            })
    }

    return <Card.Container>
            {props.data.map((animal) => {
                return <Card key={animal.id}>
                    <Card.Subtitle>{animal.url}</Card.Subtitle>
                    <Card.Title>
                        <button style={{cursor: "pointer"}} onClick={() => props.onSelect(animal)}>{animal.title}</button>
                    </Card.Title>
                    <Card.Description>{animal.description}</Card.Description>
                </Card>
            })}
        </Card.Container>
}