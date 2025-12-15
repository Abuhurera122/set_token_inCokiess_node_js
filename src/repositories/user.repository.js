const User = require("../models/user.model");

class UserRepository {
  async createUser(data) {
    console.log("daaaaaaaa", data);
    return await User.create(data);
  }

  async login(request) {
  const { email, password } = request;
  console.log("email", email, password);
  const user = await User.findOne({ email });
  console.log("user", user);
  if (!user) return null;
  if (user.password === password) return user;
  return null;
}


  async getAllUsers() {
    return await User.find();
  }

  async getUserById(id) {
    return await User.findById(id);
  }

  async updateUser(id, data) {
    return await User.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteUser(id) {
    return await User.findByIdAndDelete(id);
  }
}

module.exports = new UserRepository();
