const { Schema, model } = require("mongoose");
const bcrypt = require("bcrypt");

const UserSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    minlength: 3,
    maxlength: 50,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
});

UserSchema.pre("save", (next) => {
  if (!this.isModified("password")) {
    return next();
  }
  this.password = bcrypt.hashSync(this.password, 10); // replaces the password user input -> into a hashed string
  next();
});

UserSchema.methods.comparePassword = (password) => {
  return bcrypt.compareSync(password, this.password);
};

const User = model("User", UserSchema);
module.exports = User;
