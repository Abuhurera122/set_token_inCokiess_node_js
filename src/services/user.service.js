const userRepo = require("../repositories/user.repository");
const middleware = require("../middlewares/token.helper")

class UserService {
  createUser(data) {
    return userRepo.createUser(data);
  }

 async login(request) {
    const user= await userRepo.login(request);
    const accessToken = await middleware.generateAccessToken(user);
    console.log("accessToken",accessToken);
    const refreshToken = await middleware.generateRefreshToken(user);
    console.log("refreshToken",refreshToken);
    
    return {user, accessToken, refreshToken};
  }

  getUsers() {
    return userRepo.getAllUsers();
  }

  getUser(id) {
    return userRepo.getUserById(id);
  }

  updateUser(id, data) {
    return userRepo.updateUser(id, data);
  }

  deleteUser(id) {
    return userRepo.deleteUser(id);
  }
}

module.exports = new UserService();
