import { getDatabase } from '../database/database.js';
import bcrypt from 'bcryptjs';

export class User {
  static async create(email, password, name) {
    const db = await getDatabase();
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const result = await db.run(
      'INSERT INTO users (email, password, name) VALUES (?, ?, ?)',
      [email, hashedPassword, name]
    );
    
    return result.lastID;
  }

  static async findByEmail(email) {
    const db = await getDatabase();
    return await db.get('SELECT * FROM users WHERE email = ?', [email]);
  }

  static async findById(id) {
    const db = await getDatabase();
    return await db.get('SELECT id, email, name, created_at FROM users WHERE id = ?', [id]);
  }

  static async verifyPassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }
}