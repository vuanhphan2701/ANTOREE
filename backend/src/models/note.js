class Note {
  constructor(row) {
    this.id = row.id;
    this.title = row.title;
    this.content = row.content;
    this.imageUrl = row.image_url; // (Tùy chọn) Cho ảnh minh họa
    this.courseId = row.course_id;
    this.userId = row.user_id;
    this.createdAt = new Date(row.created_at || Date.now());
    this.updatedAt = new Date(row.updated_at || Date.now());
    // (Tùy chọn) Cho link chia sẻ công khai
    this.isPublic = !!row.is_public; 
    this.publicShareToken = row.public_share_token;
  }

  static from(row) {
    return row ? new Note(row) : null;
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      content: this.content,
      imageUrl: this.imageUrl,
      courseId: this.courseId,
      userId: this.userId,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
    };
  }

  toPublicJSON() {
    return {
      title: this.title,
      content: this.content,
      imageUrl: this.imageUrl,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
    }
  }
}

module.exports = Note;
