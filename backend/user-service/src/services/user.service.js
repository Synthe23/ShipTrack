import {
  createProfile,
  findProfileByAuthUserId,
  updateUserProfile,
  deleteUserProfile,
} from "../repositories/user.repository.js";

// CREATE THE USER PROFILE
export const createUserProfile = async (authUserId, profileData) => {
  const existingProfile = await findProfileByAuthUserId(authUserId);

  if (existingProfile) {
    const error = new Error("User already present!");
    error.statusCode = 409;
    throw error;
  }

  try {
    return await createProfile(authUserId, profileData);
  } catch (error) {
    if ((error.statusCode = "23505")) {
      const duplicateError = new Error("User profile already present!");
      duplicateError.statusCode = 409;
      throw duplicateError;
    }
    throw error;
  }
};

// GET USER PROFILE
export const getUserProfile = async (authUserId) => {
  const profile = await findProfileByAuthUserId(authUserId);

  if (!profile) {
    const error = new Error("User with the profile information not found!");
    error.statusCode = 404;
    throw error;
  }
  return profile;
};

// UPDATE THE USER PROFILE INFORMATION
export const updateUserProfile = async (authUserId, profileData) => {
  const existingProfile = await findProfileByAuthUserId(authUserId);

  if (!existingProfile) {
    const error = new Error("User with the profile not found!");
    error.statusCode = 404;
    throw error;
  }

  const updatedProfile = await updateUserProfile(authUserId, profileData);

  return updatedProfile;
};

// DELETE THE USER PROFILE BY userId
export const deleteUserProfile = async (authUserId) => {
  const deletedProfile = await deleteUserProfile(authUserId);

  if (!deletedProfile) {
    const error = new Error("User profile not found!");
    error.statusCode = 404;
    throw error;
  }
  return deletedProfile;
};
