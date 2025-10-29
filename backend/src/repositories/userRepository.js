const db = require('../config/database');

class UserRepository {
   
    async findByEmail(email) {
        return db('users').where({ email }).first();
    }

    async findByUsername(username) {
        return db('users').where({ username }).first();
    }

}

module.exports = new UserRepository();