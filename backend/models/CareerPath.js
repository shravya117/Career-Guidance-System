// models/CareerPath.js
const mongoose = require('mongoose');

const CareerPathSchema = new mongoose.Schema({
  name: String,
  description: String
});

const CareerPath = mongoose.model('CareerPath', CareerPathSchema);
module.exports = CareerPath;
