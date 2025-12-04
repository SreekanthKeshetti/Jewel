// // backend/seeder.js
// const mongoose = require("mongoose");
// const dotenv = require("dotenv");
// const users = require("./data/users"); // We will create this next
// const products = require("./data/products");
// const User = require("./models/userModel");
// const Product = require("./models/productModel");
// const connectDB = require("./config/db");

// dotenv.config();
// connectDB();

// const importData = async () => {
//   try {
//     // 1. Clear existing data
//     await Product.deleteMany();
//     await User.deleteMany();

//     // 2. Insert Users
//     const createdUsers = await User.insertMany(users);

//     // 3. Get the Admin User ID (The first user in our list)
//     const adminUser = createdUsers[0]._id;

//     // 4. Add the Admin ID to every product (Owner)
//     const sampleProducts = products.map((product) => {
//       return { ...product, user: adminUser };
//     });

//     // 5. Insert Products
//     await Product.insertMany(sampleProducts);

//     console.log("Data Imported Successfully!");
//     process.exit();
//   } catch (error) {
//     console.error(`${error}`);
//     process.exit(1);
//   }
// };

// const destroyData = async () => {
//   try {
//     await Product.deleteMany();
//     await User.deleteMany();

//     console.log("Data Destroyed!");
//     process.exit();
//   } catch (error) {
//     console.error(`${error}`);
//     process.exit(1);
//   }
// };

// // Check command line argument to see if we import or destroy
// if (process.argv[2] === "-d") {
//   destroyData();
// } else {
//   importData();
// }
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const users = require("./data/users");
const products = require("./data/products");
const User = require("./models/userModel");
const Product = require("./models/productModel");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const importData = async () => {
  try {
    // 1. Clear existing data
    await Product.deleteMany();
    await User.deleteMany();

    // 2. Insert Users Correctly (Loop to trigger Encryption Middleware)
    const createdUsers = [];
    for (const user of users) {
      const newUser = await User.create(user);
      createdUsers.push(newUser);
    }

    // 3. Get the Admin User ID (The first user in our list)
    const adminUser = createdUsers[0]._id;

    // 4. Add the Admin ID to every product (Owner)
    const sampleProducts = products.map((product) => {
      return { ...product, user: adminUser };
    });

    // 5. Insert Products
    await Product.insertMany(sampleProducts);

    console.log("Data Imported Successfully with Hashed Passwords!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Product.deleteMany();
    await User.deleteMany();

    console.log("Data Destroyed!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
