import { findAll } from "@/api/animals"
import type { Animal } from "@/entities/animal"
import { useEffect, useState } from "react"

type Result = {
    data: Animal[],
    loading: boolean
}

export const useAnimals = (text: string) => {
    const [result, setResult] = useState<Result>({
        data: [],
        loading: true
    })
    

    useEffect(() => {

        setResult({
            data:[],
            loading: true
        })

        const data = findAll()

        setTimeout(() => {
            setResult({
                data,
                loading: false
            })
        }, 2000)


    }, [text])

    return result
}