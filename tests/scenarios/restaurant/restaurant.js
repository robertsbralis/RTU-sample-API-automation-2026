import { createRestaurant } from '../../steps/restaurant/restaurant.js'
import { login } from '../../steps/authentication/authentication.js'
import { createUser } from '../../steps/user/user.js'
import { generateTestData } from '../../utils/helpers.js'


describe('Restaurant', () => {
    beforeEach(async () => {
        await generateTestData()
    })


    describe(`Create a restaurant`, () => {
        createUser()
        login()
        createRestaurant()
    })
})
