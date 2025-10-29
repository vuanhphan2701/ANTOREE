const noteService = require('../services/noteService');

class NoteController {
  async getAllNotes(req, res, next) {
    try {
      const { id: userId } = req.user;
      const { courseId, page, limit, search } = req.query;

      const result = await noteService.getAllNotesForCourse({
        userId,
        courseId,
        page,
        limit,
        search,
      });

      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async createNote(req, res, next) {
    try {
      const { id: userId } = req.user;
      const { course_id, title, content, image_url } = req.body;
      const result = await noteService.createNote(
        { title, content, image_url },
        userId,
        course_id
      );
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  async getNoteById(req, res, next) {
    try {
      const { id: noteId } = req.params;
      const { id: userId } = req.user;
      const result = await noteService.getNoteById(noteId, userId);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async updateNote(req, res, next) {
    try {
      const { id: noteId } = req.params;
      const { id: userId } = req.user;
      const { title, content, image_url } = req.body;
      const result = await noteService.updateNote(noteId, userId, { title, content, image_url });
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async deleteNote(req, res, next) {
    try {
      const { id: noteId } = req.params;
      const { id: userId } = req.user;
      const result = await noteService.deleteNote(noteId, userId);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async shareNote(req, res, next) {
    try {
      const { id: noteId } = req.params;
      const { id: userId } = req.user;
      const result = await noteService.shareNote(noteId, userId);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getPublicNoteByToken(req, res, next) {
    try {
      const { token } = req.params;
      const result = await noteService.getPublicNoteByToken(token);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new NoteController();
