import {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
  logoutAllUserSessions,
} from "../services/auth.service.js";

// REGISTER USER CONTROLLER
export const registerUserController = async (req, res) => {
  const result = await registerUser(req.body);

  try {
    return res.status(201).json({
      success: true,
      message: "User registered succesfully!",
      data: result,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : "Internal server error",
    });
  }
};

// LOGIN USER CONTROLLER
export const loginUserController = async (req, res) => {
  try {
    const result = await loginUser(req.body);
    return res.status(200).json({
      message: "User logged in succesfully!",
      success: true,
      data: result,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : "Internal server error",
    });
  }
};

// REFRESH TOKEN CONTROLLER
export const refreshTokenController = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const result = refreshAccessToken(refreshToken);
    return res.status(res.statusCode || 200).json({
      success: true,
      message: "Refresh token generated!",
      data: result,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : "Internal server issue!",
    });
  }
};
