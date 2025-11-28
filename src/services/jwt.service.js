const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET;

function sign(payload, expires = process.env.JWT_EXPIRES_IN) {
  return jwt.sign(payload, SECRET, { expiresIn: expires });
}

function verify(token) {
  return jwt.verify(token, SECRET);
}

module.exports = { sign, verify };
