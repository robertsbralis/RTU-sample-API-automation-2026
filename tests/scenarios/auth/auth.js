import { login } from '../../steps/authentication/authentication.js'
import { createUser, deleteUser } from '../../steps/user/user.js'
import { generateTestData } from '../../utils/helpers.js'


describe('Authorise into system', () => {
    beforeEach(async () => {
        await generateTestData()
    })


    describe(`Login`, () => {
        createUser()
        login()
    })
})
