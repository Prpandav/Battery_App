/**
 * Custom lightweight middleware to prevent NoSQL injection in Express 5.
 * Recursively removes keys starting with '$' or containing '.' from req.body, req.params, and req.query.
 */
const sanitizeObject = (val) => {
  if (val && typeof val === 'object') {
    const clean = Array.isArray(val) ? [] : {};
    for (const key in val) {
      if (key.startsWith('$') || key.includes('.')) {
        // Drop keys starting with $ or containing . (potential NoSQL injection)
        continue;
      }
      clean[key] = sanitizeObject(val[key]);
    }
    return clean;
  }
  return val;
};

const mongoSanitize = (req, res, next) => {
  if (req.body) {
    req.body = sanitizeObject(req.body);
  }
  if (req.params) {
    req.params = sanitizeObject(req.params);
  }
  
  // In Express 5, req.query is an immutable getter.
  // We redefine the property on the request instance to override the getter safely.
  if (req.query) {
    const cleanQuery = sanitizeObject(req.query);
    Object.defineProperty(req, 'query', {
      value: cleanQuery,
      writable: true,
      configurable: true,
      enumerable: true,
    });
  }
  
  next();
};

module.exports = mongoSanitize;
