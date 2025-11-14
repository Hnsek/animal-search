import type { Animal } from "@/entities/animal"
import Card from "../card"

type AnimalListProps = {
    data: Animal[],
    onSelect: (data: Animal) => void
}

export const AnimalList = (props : AnimalListProps) => {
    if(!props.data.length){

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