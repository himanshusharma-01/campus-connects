import jwt from 'jsonwebtoken';
import ApiError from '../utils/ApiError.js';

export const protect = (req, res, next) => {
  let token;

  // 1️⃣ Read token from header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    throw new ApiError(401, 'Not authorized, token missing');
  }

  try {
    // 2️⃣ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3️⃣ Attach user info to request
    req.user = {
      id: decoded.id,
      role: decoded.role
    };

    next();
  } catch (error) {
    throw new ApiError(401, 'Not authorized, token invalid');
  }
};


export const authorize = (...roles) => {
    return (req, res, next) => {
      if (!roles.includes(req.user.role)) {
        throw new ApiError(403, 'Access denied');
      }
      next();
    };
  };
  