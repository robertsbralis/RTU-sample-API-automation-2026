import { createRestaurant } from '../../steps/restaurant/restaurant.js'
import { login } from '../../steps/authentication/authentication.js'
import { createUser } from '../../steps/user/user.js'
import { createMeal } from '../../steps/meals/meal.js'
import { generateTestData } from '../../utils/helpers.js'


describe('Meals', () => {
    beforeEach(async () => {
        await generateTestData()
    })


    describe(`Create a meal`, () => {
        createUser()
        login()
        createRestaurant()
        createMeal()
    })
})
