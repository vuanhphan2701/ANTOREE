const noteRepository = require('../repositories/noteRepository');
const courseRepository = require('../repositories/courseRepository'); // Để kiểm tra khóa học có tồn tại không
const Note = require('../models/note');
const crypto = require('crypto'); // Dùng cho việc tạo token chia sẻ

class NoteService {

    async getAllNotesForCourse({ userId, courseId, page = 1, limit = 10, search = '' }) {
        const { data, total } = await noteRepository.findByUserAndCourse({
            userId,
            courseId,
            page: parseInt(page, 10),
            limit: parseInt(limit, 10),
            search,
        });

        const pageCount = Math.ceil(total / limit);

        return {
            data: data.map(row => Note.from(row).toJSON()),
            meta: {
                pagination: {
                    page: parseInt(page, 10),
                    pageSize: parseInt(limit, 10),
                    pageCount,
                    total,
                },
            },
        };
    }

    async getNoteById(noteId, userId) {
        const noteRow = await noteRepository.findByIdAndUser(noteId, userId);
        if (!noteRow) {
            const error = new Error('Note not found or you do not have permission to view it');
            error.status = 404;
            throw error;
        }
        return { data: Note.from(noteRow).toJSON() };
    }

  
    async createNote(data, userId, courseId) {
        // Kiểm tra xem khóa học có tồn tại không
        const courseExists = await courseRepository.findById(courseId);
        if (!courseExists) {
            const error = new Error('Course not found');
            error.status = 404;
            throw error;
        }

        const noteData = {
            ...data,
            user_id: userId,
            course_id: courseId,
        };

        const newNoteRow = await noteRepository.create(noteData);
        return { data: Note.from(newNoteRow).toJSON() };
    }

   
    async updateNote(noteId, userId, data) {
        // findByIdAndUser để kiểm tra quyền sở hữu trước khi cập nhật
        const existingNote = await noteRepository.findByIdAndUser(noteId, userId);
        if (!existingNote) {
            const error = new Error('Note not found or you do not have permission to edit it');
            error.status = 404;
            throw error;
        }
        await noteRepository.update(noteId, userId, data);

        // Lấy lại dữ liệu đã cập nhật để trả về
        const updatedNoteRow = await noteRepository.findById(noteId);
        return { data: Note.from(updatedNoteRow).toJSON() };
    }

  
    async deleteNote(noteId, userId) {
        const deletedCount = await noteRepository.delete(noteId, userId);

        if (deletedCount === 0) {
            const error = new Error('Note not found or you do not have permission to delete it');
            error.status = 404;
            throw error;
        }

        return { message: `Note with id ${noteId} deleted successfully.` };
    }

   
    async shareNote(noteId, userId) {
        const note = await noteRepository.findByIdAndUser(noteId, userId);
        if (!note) {
            const error = new Error('Note not found or you do not have permission to share it');
            error.status = 404;
            throw error;
        }

        let { public_share_token } = note;

        // Nếu chưa có token, tạo mới và lưu lại
        if (!public_share_token) {
            public_share_token = crypto.randomBytes(16).toString('hex');
            await noteRepository.update(noteId, userId, {
                is_public: true,
                public_share_token,
            });
        }

        // Link này nên trỏ đến frontend của bạn. Frontend sẽ nhận token từ URL,
        // sau đó gọi API tới backend để lấy dữ liệu.
        // Ví dụ: const frontendUrl = `http://localhost:3001/public/note/${public_share_token}`;
        // Tạm thời, chúng ta sẽ tạo link API trực tiếp để bạn có thể test.
        const shareLink = `http://localhost:3000/notes/public/${public_share_token}`;

        return { data: { shareLink } };
    }

    
    async getPublicNoteByToken(token) {
        const noteRow = await noteRepository.findByPublicToken(token);
        if (!noteRow) {
            const error = new Error('Public note not found or sharing is disabled');
            error.status = 404;
            throw error;
        }
        // Sử dụng toPublicJSON để không lộ thông tin nhạy cảm
        return { data: Note.from(noteRow).toPublicJSON() };
    }
}

module.exports = new NoteService();
