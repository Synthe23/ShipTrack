import { registerUser, loginUser } from "../services/auth.service.js";


// REGISTER USER CONTROLLER 
export const registerUserController = async (req, res) => {
  const result = await registerUser(req.body);

  try {
    return res.status(201).json({
      success: true,
      message: "User regsitered succesfully!",
      data: result,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode ? error.message : "Internal server error",
    });
  }
};
