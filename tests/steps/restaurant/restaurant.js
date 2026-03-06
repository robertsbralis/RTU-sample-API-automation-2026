import { request } from '../../utils/requests.js'
import { generateRestaurantBody } from '../../utils/requestBodyGenerator/user.js'

export async function createRestaurant() {
    it('Create restaurant', async function () {
        const requestBody = await generateRestaurantBody()

        await request(this, 'POST', '/restaurants', requestBody, true, 
            {
                statusCode : 201,
                executionVariables: [
                                        {path: 'name', name: 'restaurantName'},
                                        {path: 'description', name: 'restaurantDescription'},
                                        {path: '_id', name: 'restaurantId'},
                                    ],  
            }
        )
    })
}