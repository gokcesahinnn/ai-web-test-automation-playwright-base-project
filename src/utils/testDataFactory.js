const { faker } = require('@faker-js/faker')

class TestDataFactory {
    static user() {
        return {
            username: faker.internet.userName(),
            password: faker.internet.password()
        }
    }
}

module.exports = TestDataFactory