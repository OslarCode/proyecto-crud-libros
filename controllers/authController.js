import { User } from '../models/user.js';

export class AuthController {
  static async register(req, res) {
    try {
      const { email, password, name } = req.body;
      
      if (!email || !password || !name) {
        return res.status(400).json({ error: 'Todos los campos son requeridos' });
      }

      const existingUser = await User.findByEmail(email);
      if (existingUser) {
        return res.status(400).json({ error: 'El email ya está registrado' });
      }

      const userId = await User.create(email, password, name);
      
      req.session.userId = userId;
      req.session.userEmail = email;
      
      res.status(201).json({ 
        message: 'Usuario registrado exitosamente',
        user: { id: userId, email, name }
      });
    } catch (error) {
      res.status(500).json({ error: 'Error en el servidor' });
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ error: 'Email y contraseña son requeridos' });
      }

      const user = await User.findByEmail(email);
      if (!user) {
        return res.status(401).json({ error: 'Credenciales inválidas' });
      }

      const isValidPassword = await User.verifyPassword(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Credenciales inválidas' });
      }

      req.session.userId = user.id;
      req.session.userEmail = user.email;
      
      res.json({ 
        message: 'Login exitoso',
        user: { id: user.id, email: user.email, name: user.name }
      });
    } catch (error) {
      res.status(500).json({ error: 'Error en el servidor' });
    }
  }

  static async logout(req, res) {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: 'Error al cerrar sesión' });
      }
      res.clearCookie('connect.sid');
      res.json({ message: 'Sesión cerrada exitosamente' });
    });
  }

  static async getCurrentUser(req, res) {
    if (!req.session.userId) {
      return res.status(401).json({ error: 'No autenticado' });
    }
    
    const user = await User.findById(req.session.userId);
    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    
    res.json({ user });
  }
}