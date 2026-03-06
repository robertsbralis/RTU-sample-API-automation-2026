import { request } from '../../utils/requests.js'
import { getCreateUserRequestBody } from '../../utils/requestBodyGenerator/customer.js'

export async function login() {
    it('Create user account', async function () {
        const requestBody = {
            email: global.executionVariables['userEmail'],
            password: global.executionVariables['userPassword'],
        }

        await request(this, 'POST', '/login', requestBody, false, 
            {
                statusCode : 200,
                executionVariables: [
                                        {path: 'token', name: 'userToken'}
                                    ],  
            }
        )
    })
}

