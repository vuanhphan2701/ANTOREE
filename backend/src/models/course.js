class Course {
  constructor(row) {
    this.id = row.id;
    this.title = row.title;
    this.description = row.description;
    this.price = row.price;
    this.createdAt = new Date(row.created_at || Date.now());
    this.updatedAt = new Date(row.updated_at || Date.now());
  }

  // Factory method để tạo instance từ một dòng dữ liệu DB
  static from(row) {
    return row ? new Course(row) : null;
  }

  // Khi gọi res.json(course) → tự format camelCase
  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      price: this.price,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
    };
  }
}

module.exports = Course;
