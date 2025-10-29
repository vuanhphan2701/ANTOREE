const authenticateRepository = require('../repositories/authenticateRepository');
const userRepository = require('../repositories/userRepository');
const bcrypt = require('bcryptjs');

const authenticateService = {
    async register(data) {
        const { username, email, password } = data;

        // 1. Kiểm tra email hoặc username đã tồn tại chưa
        const existingUserByEmail = await userRepository.findByEmail(email);
        if (existingUserByEmail) {
            const error = new Error('Email already in use');
            error.status = 409; // 409 Conflict
            throw error;
        }



        // 2. Mã hóa mật khẩu
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Tạo người dùng mới trong database
        const newUser = await authenticateRepository.register({
            username,
            email,
            password: hashedPassword,
        });

        // 4. Trả về dữ liệu người dùng (không bao gồm mật khẩu)
        return { newUser };
    },

    async login(email, password) {
        const user = await authenticateRepository.login(email, password);
        // console.log(user);
        if (!user) {
            const error = new Error('Invalid identifier or password');
            error.status = 404;
            throw error;
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            const error = new Error('Invalid password');
            error.status = 400;
            throw error;
        }

        delete user.password;

        return { user }
    }
}
module.exports = authenticateService;
