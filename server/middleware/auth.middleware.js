import jwt from 'jsonwebtoken';

const getBearerToken = (req) => {
  const authHeader = req.headers.authorization || '';

  if (!authHeader.startsWith('Bearer ')) {
    return null;
  }

  return authHeader.slice(7);
};

const verifyToken = (req, res, next, expectedRole) => {
  const token = getBearerToken(req);

  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    if (expectedRole && payload.role !== expectedRole) {
      return res.status(403).json({ error: 'Access denied' });
    }

    req.auth = payload;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

export const authenticateAdmin = (req, res, next) => {
  verifyToken(req, res, next, 'admin');
};

export const authenticateStudent = (req, res, next) => {
  verifyToken(req, res, next, 'student');
};

export const ensureStudentOwnsResource = (req, res, next) => {
  if (!req.auth || req.auth.id !== req.params.studentId) {
    return res.status(403).json({ error: 'You can only access your own records' });
  }

  next();
};
