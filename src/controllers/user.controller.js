const userService = require("../services/user.service");

class UserController {
  async create(req, res) {
    const user = await userService.createUser(req.body);
    return res.status(201).json(user);
  }

  async login(req, res) {
    const result = await userService.login(req.body);
    // console.log("iiiiii",result);
    const { user, accessToken, refreshToken } = result;
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      // maxAge: 10 * 1000, // 10,000 ms
      maxAge: 1 * 60 * 60 * 10, // 1hr
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.json({ user, accessToken, refreshToken });
  }

  async getAll(req, res) {
    const users = await userService.getUsers();
    return res.json(users);
  }

  async getById(req, res) {
    const userId = req.user.userId;
    const user = await userService.getUser(userId);
    return res.json(user);
  }

  async update(req, res) {
    const user = await userService.updateUser(req.params.id, req.body);
    return res.json(user);
  }

  async delete(req, res) {
    await userService.deleteUser(req.params.id);
    return res.json({ message: "User deleted" });
  }
}

module.exports = new UserController();
