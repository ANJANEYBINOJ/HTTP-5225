const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    message: { type: String, required: true, trim: true, minlength: 2 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Contact', ContactSchema);
