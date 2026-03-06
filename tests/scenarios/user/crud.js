import { createUser, deleteUser } from '../../steps/user/user.js'
import { generateTestData } from '../../utils/helpers.js'


describe('CRUD User', () => {
    beforeEach(async () => {
        await generateTestData()
    })


    describe(`CRUD User - Create user`, () => {
        createUser()
    })
})
