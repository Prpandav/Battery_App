"use strict";

/**
 * Zod request validation middleware.
 * Validates body, query, or params and writes back parsed/sanitized values.
 */
const validate = (schema, source = "body") => {
  return (req, res, next) => {
    const result = schema.safeParse(req[source] ?? {});
    if (!result.success) {
      const issues = result.error.issues || [];
      const message = issues
        .map((issue) => {
          const path = issue.path && issue.path.length ? `${issue.path.join(".")}: ` : "";
          return `${path}${issue.message}`;
        })
        .join(", ");

      return res.status(400).json({
        success: false,
        message: message || "Invalid request payload",
      });
    }

    if (source === "query") {
      // Express 5 defines req.query as a getter; override safely on the instance.
      Object.defineProperty(req, "query", {
        value: result.data,
        writable: true,
        configurable: true,
        enumerable: true,
      });
    } else {
      req[source] = result.data;
    }

    next();
  };
};

module.exports = validate;
