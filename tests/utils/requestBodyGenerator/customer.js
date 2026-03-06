import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import path from 'path'
import { config } from '../../../config.js'
import { generateRandomEmail } from '../helpers.js'
import { faker } from '@faker-js/faker'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const accountRequestBody = JSON.parse(readFileSync(path.resolve(__dirname, '../../data/user/create_account.json'), 'utf8'))

export async function getCreateUserRequestBody() {
    accountRequestBody.name = faker.person.firstName()
    accountRequestBody.surname = faker.person.lastName()
    accountRequestBody.email = await generateRandomEmail()
    accountRequestBody.password = faker.internet.password()
    
    return accountRequestBody
}

export async function getUpdateUserRequestBody() {
    accountRequestBody.name = `${config[global.env].username}Updated`
    accountRequestBody.status = config[global.env].status
    accountRequestBody.gender = config[global.env].gender
    accountRequestBody.email = await generateRandomEmail()
    
    return accountRequestBody
}