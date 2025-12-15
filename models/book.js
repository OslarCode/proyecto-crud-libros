import { getDatabase } from '../database/database.js';

export class Book {
  static async create(userId, bookData) {
    const db = await getDatabase();
    const { title, author, year, genre, isbn, read_status } = bookData;
    
    const result = await db.run(
      `INSERT INTO books (user_id, title, author, year, genre, isbn, read_status) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [userId, title, author, year, genre, isbn, read_status || 0]
    );
    
    return result.lastID;
  }

  static async findByUser(userId) {
    const db = await getDatabase();
    return await db.all('SELECT * FROM books WHERE user_id = ? ORDER BY created_at DESC', [userId]);
  }

  static async findById(id, userId) {
    const db = await getDatabase();
    return await db.get('SELECT * FROM books WHERE id = ? AND user_id = ?', [id, userId]);
  }

  static async update(id, userId, bookData) {
    const db = await getDatabase();
    const { title, author, year, genre, isbn, read_status } = bookData;
    
    await db.run(
      `UPDATE books SET 
        title = ?, 
        author = ?, 
        year = ?, 
        genre = ?, 
        isbn = ?, 
        read_status = ? 
       WHERE id = ? AND user_id = ?`,
      [title, author, year, genre, isbn, read_status || 0, id, userId]
    );
  }

  static async delete(id, userId) {
    const db = await getDatabase();
    await db.run('DELETE FROM books WHERE id = ? AND user_id = ?', [id, userId]);
  }
}