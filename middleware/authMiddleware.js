export function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'No autorizado' });
  }
  next();
}

export function redirectIfAuthenticated(req, res, next) {
  if (req.session.userId) {
    return res.redirect('/dashboard');
  }
  next();
}