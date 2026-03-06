import { request } from '../../utils/requests.js'
import { generateMealBody } from '../../utils/requestBodyGenerator/user.js'

export async function createMeal() {
    it('Create restaurant', async function () {
        const requestBody = await generateMealBody()
        const restaurantId = global.executionVariables['restaurantId'];

        await request(this, 'POST', `/restaurants/${restaurantId}/meals`, requestBody, true, 
            {
                statusCode : 201,
                executionVariables: [
                                        {path: 'name', name: 'mealName'},
                                        {path: 'description', name: 'mealDescription'},
                                        {path: 'amount', name: 'mealAmount'},
                                        {path: '_id', name: 'mealId'},
                                    ],  
            }
        )
    })
}