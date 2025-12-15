import { Book } from '../models/book.js';

export class BookController {
  static async createBook(req, res) {
    try {
      const userId = req.session.userId;
      const bookData = req.body;
      
      if (!bookData.title || !bookData.author) {
        return res.status(400).json({ error: 'Título y autor son requeridos' });
      }

      const bookId = await Book.create(userId, bookData);
      res.status(201).json({ 
        message: 'Libro creado exitosamente',
        bookId 
      });
    } catch (error) {
      res.status(500).json({ error: 'Error al crear el libro' });
    }
  }

  static async getUserBooks(req, res) {
    try {
      const userId = req.session.userId;
      const books = await Book.findByUser(userId);
      res.json({ books });
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener los libros' });
    }
  }

  static async getBook(req, res) {
    try {
      const userId = req.session.userId;
      const bookId = parseInt(req.params.id);
      
      const book = await Book.findById(bookId, userId);
      if (!book) {
        return res.status(404).json({ error: 'Libro no encontrado' });
      }
      
      res.json({ book });
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener el libro' });
    }
  }

  static async updateBook(req, res) {
    try {
      const userId = req.session.userId;
      const bookId = parseInt(req.params.id);
      const bookData = req.body;
      
      if (!bookData.title || !bookData.author) {
        return res.status(400).json({ error: 'Título y autor son requeridos' });
      }

      const book = await Book.findById(bookId, userId);
      if (!book) {
        return res.status(404).json({ error: 'Libro no encontrado' });
      }

      await Book.update(bookId, userId, bookData);
      res.json({ message: 'Libro actualizado exitosamente' });
    } catch (error) {
      res.status(500).json({ error: 'Error al actualizar el libro' });
    }
  }

  static async deleteBook(req, res) {
    try {
      const userId = req.session.userId;
      const bookId = parseInt(req.params.id);
      
      const book = await Book.findById(bookId, userId);
      if (!book) {
        return res.status(404).json({ error: 'Libro no encontrado' });
      }

      await Book.delete(bookId, userId);
      res.json({ message: 'Libro eliminado exitosamente' });
    } catch (error) {
      res.status(500).json({ error: 'Error al eliminar el libro' });
    }
  }
}