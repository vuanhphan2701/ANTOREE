const jwt = require('jsonwebtoken');
const authenticateservice = require('../services/authenticateService');

class authenticateController {

   async register(req, res, next) {
    try {
        const result = await authenticateservice.register(req.body); 
console.log('Giá trị result từ Service:', result);        // SỬA TẠI ĐÂY: Truy cập trực tiếp result.newUser, KHÔNG CÓ .data
        const user = result.newUser; 
        console.log('Giá trị biến user:', user);
        // ... (phần còn lại giữ nguyên)

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );
        res.status(201).json({ token, user });
    } catch (error) {
        next(error);
    }
}

    async login(req, res) {
        const { email, password } = req.body;
        try {
            const response = await authenticateservice.login(email, password);
            const { user } = response;

            const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1d' });
            res.json({ token, user });
        } catch (err) {
            const status = err.status || err.response?.status || 500;
            const message = err.message || 'Login failed! Please try again later.';
            res.status(status).json({ message });
        }
    }

};


module.exports = new authenticateController();