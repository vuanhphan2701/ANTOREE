class User {
    constructor(id, username, email, password) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.password = password; // Đây là mật khẩu đã được mã hóa
    }

    /**
     * Chuyển đổi một hàng dữ liệu từ database thành đối tượng User.
     * @param {object} row - Hàng dữ liệu từ database.
     * @returns {User|null}
     */
    static from(row) {
        if (!row) return null;
        return new User(row.id, row.username, row.email, row.password);
    }

    /**
     * Chuyển đổi đối tượng User thành một đối tượng JSON để trả về API.
     * Loại bỏ mật khẩu để bảo mật.
     * @returns {object}
     */
    toJSON() {
        return {
            id: this.id,
            username: this.username,
            email: this.email,
        };
    }
}

module.exports = new User();
