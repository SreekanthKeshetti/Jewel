const bcrypt = require("bcryptjs");

const users = [
  {
    name: "Admin User",
    email: "admin@example.com",
    password: "123456", // We will hash this automatically in the model
    isAdmin: true,
  },
  {
    name: "John Doe",
    email: "user@example.com",
    password: "123456",
    isAdmin: false,
  },
];

module.exports = users;
