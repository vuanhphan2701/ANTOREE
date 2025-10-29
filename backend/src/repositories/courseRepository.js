const db = require('../config/database');

const TABLE_NAME = 'courses';

class CourseRepository {

    //get all course with 
    async countAllCourses() {
        const totalResult = await db(TABLE_NAME).count('id as count').first();
        return parseInt(totalResult.count);
    }

    //get all course with pagination
    async findAll(offset, limit) {
        return db(TABLE_NAME).select('*').offset(offset).limit(limit);
    }
    // get course by id
    async findById(id) {
        return await db(TABLE_NAME).where({ id }).first();

    };

    // create new course
    async create(data) {
        const [newCourseId] = await db(TABLE_NAME).insert(data);
        // Then, use the ID to fetch the newly created course object.
        return this.findById(newCourseId);
    };

    // update course by id
    async update(id, data) {
        const updatedCount = await db(TABLE_NAME).where({ id }).update(data);
        // If the update was successful (updatedCount > 0), return the updated course.
        if (updatedCount > 0) {
            return this.findById(id);
        }
        return null; // Or throw an error if the course to update was not found.
    };

    // delete course by id
    async delete(id) {
        return db(TABLE_NAME).where({ id }).del();
    };
};
module.exports = new CourseRepository();

