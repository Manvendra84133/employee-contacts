const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({

  first_name: String,

  last_name: String,

  age: Number,

  email: String,

  phone: String,

  address: String,

  profileImage: String

});

module.exports = mongoose.model("Contact", contactSchema);