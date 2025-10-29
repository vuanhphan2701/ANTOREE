const service = require('../services/courseService');


class CourseController {

  // get all Course with pagination
  async getAllCourse(req, res, next) {
    try {
      const { page, limit } = req.query;
      const Course = await service.getAllCourses({ page, limit });
      res.json(Course);
    } catch (err) {
      next(err);
    }
  }

  // get Course by id
  async getCourseById(req, res, next) {
    try {
      const Course = await service.getCourseById(req.params.id);
      res.json(Course);
    } catch (err) {
      next(err);
    }
  }

  // create Course
  async create(req, res, next) {
    try {
      const Course = await service.createCourse(req.body);
      res.status(201).json(Course);
    } catch (err) {
      next(err);
    }
  }

  // update Course 
  async update(req, res, next) {
    try {
      const Course = await service.updateCourse(req.params.id, req.body);
      res.json(Course);
    } catch (err) {
      next(err);
    }
  }

  // delete Course
  async delete(req, res, next) {
    try {
      await service.deleteCourse(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }


};

module.exports = new CourseController();