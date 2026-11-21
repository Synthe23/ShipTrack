import {
  createUserProfile,
  getUserProfile,
  updateUserProfile,
  deleteUserProfile,
  getProfiles,
} from "../services/user.service.js";

// CREATE USER PROFILE
export const createUserProfileController = async (req, res) => {
  try {
    const authUserId = req.user.id;
    const profile = await createUserProfile(authUserId, req.body);

    return res.status(201).json({
      success: true,
      message: "User profile created succesfully!",
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

// GET USER PROFILE
export const getProfileController = async (req, res) => {
  try {
    const authUserId = req.user.id;
    const profile = await getUserProfile(authUserId);

    return res.status(200).json({
      success: true,
      message: "User profile fetched succesfully!",
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE USER PROFILE
export async function updateUserProfileController(req, res) {
  try {
    const authUserId = req.user.id;

    const updatedProfile = await updateUserProfile(authUserId, req.body);

    return res.status(201).json({
      success: true,
      message: "User profile updated succesfully!",
      data: updatedProfile,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      status: error.statusCode || 500,
      message: error.message,
    });
  }
}

// DELETE USER PROFILE
export const deleteUserProfileController = async (req, res) => {
  try {
    const authUserId = req.user.id;
    const deletedProfile = await deleteUserProfile(authUserId);

    return res.status(200).json({
      success: true,
      message: "User profile deleted succesfully!",
      data: deletedProfile,
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL THE PROFILES
export const getAllProfilesController = async (req, res) => {
  try {
    const result = await getProfiles();

    return res.status(200).json({
      success: true,
      message: "All profiles received",
      profileLength: result.length,
      data: result,
    });
  } catch (error) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }
};
