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
    const result = await refreshAccessToken(refreshToken);
    return res.status(res.statusCode || 200).json({
      success: true,
      message: "Refresh token generated!",
      data: result,
    });
  } catch (error) {
    console.error("REFRESH TOKEN ERROR:", error);
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : "Internal server issue!",
    });
  }
};

// LOGOUT USER CONTROLLER
export const logoutUserController = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const userId = req.user.id;

    await logoutUser(userId, refreshToken);
    return res.status(200).json({
      success: true,
      message: "User logged out succesfully!",
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : "Internal server issue!",
    });
  }
};

// LOGOUT ALL CONTROLLER
export const logoutAllController = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await logoutAllUserSessions(userId);

    return res.status(200).json({
      success: true,
      message: "Logged out from all devices succesfully",
      data: result,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : "Internal server issue!",
    });
  }
};

// VERIFY THE TOKEN CONTROLLER
export const verifyTokenController = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Access token is valid!",
    data: {
      user: req.user,
    },
  });
};
