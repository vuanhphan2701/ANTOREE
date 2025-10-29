const courseRepository = require('../repositories/courseRepository'); 
const Course = require('../models/course');
class CourseService {
    
    async getAllCourses(pagination = {}) {
        const page = parseInt(pagination.page, 10) || 1;
        const limit = parseInt(pagination.limit, 10) || 25;
        const offset = (page - 1) * limit;
        const totalCourses = await courseRepository.countAllCourses();
        const courses = await courseRepository.findAll(offset, limit);
        const pageCount = Math.ceil(totalCourses / limit);

        return {
            data: courses.map(row => Course.from(row).toJSON()),
            meta: {
                pagination: {
                    page,
                    pageSize: limit,
                    pageCount,
                    total: totalCourses,
                },
            }
        };
    }

    async getCourseById(id) {
        const courseRow = await courseRepository.findById(id);

        if (!courseRow) {
            const error = new Error('Course not found');
            error.status = 404;
            throw error;
        }

        return { data: Course.from(courseRow).toJSON() };
    }

    async createCourse(data) {
        const newCourseRow = await courseRepository.create(data);
        return { data: Course.from(newCourseRow).toJSON() };
    }

    
    async updateCourse(id, data) {
        const updatedCount = await courseRepository.update(id, data);

        if (updatedCount === 0) {
            const error = new Error('Course not found or no changes made');
            error.status = 404;
            throw error;
        }

        // Lấy lại dữ liệu đã cập nhật để trả về
        const updatedCourseRow = await courseRepository.findById(id);
        return { data: Course.from(updatedCourseRow).toJSON() };
    }

    async deleteCourse(id) {
        const deletedCount = await courseRepository.delete(id);

        if (deletedCount === 0) {
            const error = new Error('Course not found for deletion');
            error.status = 404;
            throw error;
        }

        return { message: `Course with id ${id} deleted successfully.` };
    }
}
module.exports = new CourseService();