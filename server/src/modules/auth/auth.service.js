import User from "../../models/User.js";
import RefreshToken from "../../models/RefreshToken.js";
import ApiError from "../../utils/ApiError.js";
import { genrateAccessAndRefreshToken } from "../../utils/generateToken.js";
import { verifyRefreshToken } from "../../services/jwt.service.js";


export const registerUser = async (userData) => {
  const { email, username, fullName, password, phoneNumber } = userData;

  const existingUser = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (existingUser) {
    if (existingUser.email === email) {
      throw new ApiError(400, "A user with this email address already exists");
    }
    throw new ApiError(400, "A user with this username already exists");
  }

  const user = await User.create({
    fullName,
    username,
    email,
    password,
    phoneNumber,
  });

  const userResponse = user.toObject();
  delete userResponse.password;

  const tokens = await genrateAccessAndRefreshToken(user.id);
  return { user: userResponse, ...tokens };
};

export const loginUser = async (loginData) => {
  const { email, password } = loginData;

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new ApiError(401, "invalid email or password");
  }

  if (user.status === "SUSPENDED") {
    throw new ApiError(
      403,
      "Your account has been suspende. please contact support",
    );
  }
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, "invalid email or password");
  }

  user.lastLoginAt = new Date();
  await user.save();

  const userResponse = user.toObject();
  delete userResponse.password;
  const tokens = await genrateAccessAndRefreshToken(user._id);
  return { user: userResponse, ...tokens };
};

export const rotateTokens = async (tokenString) => {
  if (!tokenString) {
    throw new ApiError(400, "Refresh token is required");
  }
  let decoded;
  try {
    decoded = verifyRefreshToken(tokenString);
  } catch (error) {
    throw new ApiError(401, "Invalid or expired refreshh token");
  }

  const dbToken = await RefreshToken.findOne({ token: tokenString });
  if (!dbToken || dbToken.isRevoked || dbToken.expiresAt < new Date()) {
    throw new ApiError(
      401,
      "Refresh token is invalid expired, or has been revoked",
    );
  }
  dbToken.isRevoked = true;
  dbToken.revokedAt = new Date();
  await dbToken.save();

  const tokens = await genrateAccessAndRefreshToken(decoded.id);
  return tokens;
};

export const logoutUser = async (tokenString) => {
  if (!tokenString) {
    throw new ApiError(400, " Refresh token is required");
  }

  const dbToken = await RefreshToken.findOne({ token: tokenString });
  if (dbToken) {
    dbToken.isRevoked = true;
    dbToken.revokedAt = new Date();
    await dbToken.save();
  }
  return { success: true, message: "logged out succesfully" };
}
