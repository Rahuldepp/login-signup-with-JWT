const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {
    const authHeader = req.header("Authorization") || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
    if (!token)
      return res.status(401).json({ error: "No token, authorization denied" });

    const secret = process.env.JWT_SECRET;
    const payload = jwt.verify(token, secret);
    req.user = { id: payload.id, email: payload.email }; // attach user info to req
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token is not valid" });
  }
};

module.exports = auth;
