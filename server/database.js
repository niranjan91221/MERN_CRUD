const mongoose = require("mongoose");

const databaseConnection = () => {
  mongoose
    .connect("mongodb://localhost:27017/bookstore")
    .then(() => {
      console.log("Database Connected Successfully");
    })
    .catch((err) => {
      console.log("Database Connection Failed", err);
    });
};

module.exports = databaseConnection;