
const jwt = require("jsonwebtoken")

const generateAccessToken = async (user) => {
  const token = jwt.sign({ userId: user._id, userName: user.email }, 'Test123', {
    expiresIn: '1h',
  });
  return token;
};

const generateRefreshToken = async (user)=>{
const refreshToken = jwt.sign({userId: user._id, userName: user.email }, "Test123", {
    expiresIn:'7h'
})
return refreshToken;
}

const getAccessTokenFromCookies = (req) => {
  return req.cookies.accessToken; // cookie name must match your set-cookie
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  getAccessTokenFromCookies,
};