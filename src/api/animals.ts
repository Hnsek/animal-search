import { faker } from "@faker-js/faker"

import type { Animal } from "@/entities/animal"

export const findAll = () => {

    return [...new Array(100)]
        .map((_, index) : Animal => {

            return {
                id: index + 1,
                title: faker.animal.petName(),
                type: faker.animal.type(),
                url: faker.internet.url(),
                description: faker.lorem.text(),
                image: faker.image.urlLoremFlickr({category:"animals"})
            }

        })
}