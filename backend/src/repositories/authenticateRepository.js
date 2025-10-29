const db = require('../config/database');

const USERS_TABLE = 'users';

class authenticateRepository {

    async register(data) {
        const [newUserId] = await db(USERS_TABLE).insert(data);

        // Query lại user vừa tạo
        const user = await db(USERS_TABLE)
            .select('id', 'username', 'email', 'created_at', 'updated_at')
            .where({ id: newUserId })
            .first();

        return user;
    };

    async login(email, password) {
        const user = await db(USERS_TABLE).where({ email }).first();
        return user || null;

    }
}
module.exports = new authenticateRepository();