const db = require('../config/database');

const TABLE_NAME = 'notes';

class NoteRepository {
    // Tìm tất cả ghi chú của một user cho một khóa học (có phân trang và tìm kiếm)
    async findByUserAndCourse({ userId, courseId, page, limit, search }) {
        const offset = (page - 1) * limit;

        let query = db(TABLE_NAME)
            .where({ user_id: userId, course_id: courseId });

        if (search) {
            query = query.andWhere('title', 'like', `%${search}%`);
        }

        const totalResult = await query.clone().count('id as count').first();
        const total = parseInt(totalResult.count, 10);

        const data = await query.offset(offset).limit(limit).select('*');
        
        return { data, total };
    }

    // Tìm ghi chú bằng ID và User ID (để đảm bảo bảo mật)
    async findByIdAndUser(id, userId) {
        return db(TABLE_NAME).where({ id, user_id: userId }).first();
    }

    // Tạo ghi chú mới
    async create(data) {
        const [newNoteId] = await db(TABLE_NAME).insert(data);
        return this.findById(newNoteId); // findById chung, không cần userId
    }
    
    // Tìm ghi chú bằng ID (dùng nội bộ)
    async findById(id) {
        return db(TABLE_NAME).where({ id }).first();
    }

    // Cập nhật ghi chú
    async update(id, userId, data) {
        return db(TABLE_NAME).where({ id, user_id: userId }).update(data);
    }

    // Xóa ghi chú
    async delete(id, userId) {
        return db(TABLE_NAME).where({ id, user_id: userId }).del();
    }
    
    // (Tùy chọn) Các hàm cho chia sẻ công khai
    async findByPublicToken(token) {
        return db(TABLE_NAME).where({ public_share_token: token, is_public: true }).first();
    }
}

module.exports = new NoteRepository();
