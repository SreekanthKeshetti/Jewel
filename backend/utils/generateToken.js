const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  // Create a token that contains the User's ID
  // It expires in 30 days
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

module.exports = generateToken;
