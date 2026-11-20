import { get } from "node:http";
import {
  createUserProfile,
  getUserProfile,
  updateUserProfile,
  deleteUserProfile,
} from "../services/user.service.js";

// CREATE USER PROFILE 
export const createUserProfile = async (req, res) => {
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
export const getProfileController = async(req, res) => {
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
