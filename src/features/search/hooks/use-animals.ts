import { findAll } from "@/api/animals"
import type { Animal } from "@/entities/animal"
import { useEffect, useState } from "react"

type Result = {
    data: Animal[],
    loading: boolean
}

export const useAnimals = () => {
    const [result, setResult] = useState<Result>({
        data: [],
        loading: true
    })


    useEffect(() => {

        const data = findAll()

        setResult({
            data,
            loading: false
        })

    }, [])

    return result
}