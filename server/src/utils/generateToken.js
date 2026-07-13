import { signAccessToken, signRefreshToken } from "../services/jwt.service.js";
import RefreshToken from "../models/RefreshToken.js";

export const genrateAccessAndRefreshToken = async (userId) => {
  try {
    const accessToken = signAccessToken(userId);
    const refreshToken = signRefreshToken(userId);

    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 7);

    await RefreshToken.create({
      user: userId,
      token: refreshToken,
      expiresAt: expiryDate,
    });
    return { accessToken, refreshToken };
  } catch (error) {
    console.error("Token generation error details:", error);
    throw new Error("falied to generate authentication tokens");
  }
};
