import { faker } from "@faker-js/faker"
import { generateRandomEmail } from '../helpers.js'


export async function generateCreateUserRequestBody(status) {
    let generatedEmail = await generateRandomEmail();
    return {
        email: generatedEmail,
        name: faker.person.firstName(),
        surname: faker.person.lastName(),
        password: faker.internet.password()
    }
}

export async function generateRestaurantBody() {
    return {
        name: faker.company.name(),
        description: "Newest and greatest!"
    }
}

export async function generateMealBody() {
    return {
        name: faker.food.dish(),
        description: faker.food.description(),
        amount: faker.number.int(10)
    }
}