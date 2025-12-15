
const jwt = require('jsonwebtoken');
const { generateAccessToken } = require('./token.helper');

const authenticate =  async (req, res, next) => {
 const accessToken = req.cookies.accessToken;
 console.log(accessToken);
 const refreshToken = req.cookies.refreshToken;
 console.log("kkkkkk", refreshToken);

 if (!refreshToken) {
    return res.status(401).json({ message: "Token not found" });
  }

 if (accessToken) {
    try {
      console.log("Verifying access token", accessToken);
      const decoded = jwt.verify(accessToken, "Test123");
      req.user = decoded;
      return next();
    } catch (err) {
      console.log("Access token expired or invalid → Checking refresh token");
    }
  }
  try {
       const decodedRefresh = jwt.verify(refreshToken, "Test123");
       const userId= decodedRefresh?.userId;
       const userName = decodedRefresh.userName;
       const user= {userId, userName};

       const newAccessToken =  await generateAccessToken(user);
        res.cookie("accessToken", newAccessToken, {
     httpOnly: true,
     secure: false, 
     sameSite: "strict",
     maxAge: 10 * 1000   // 10,000 ms
    //  maxAge: 1 * 60 * 60 * 10,
   });
   req.user = user;
    return next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};


module.exports = {authenticate };