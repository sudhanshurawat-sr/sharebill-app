import { loginUser, logoutUser, registerUser, rotateTokens } from "./auth.service.js";
import ApiResponse from "../../utils/ApiResponse.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000
};

export const handleRegister = async (req, res, next) => {
  try {
    const result = await registerUser(req.body);

    res.cookie("refreshToken", result.refreshToken, cookieOptions);
    res.status(201).json(
      new ApiResponse(
        201,
        {
          user: result.user,
          accessToken: result.accessToken,
        },
        "User registered succesfully",
      ),
    );
  } catch (error) {
    next(error);
  }
};
export const handleLogin = async (req, res, next) => {
  try {
    const result = await loginUser(req.body);
    res.cookie("refreshToken", result.refreshToken, cookieOptions);
    res.status(200).json(
      new ApiResponse(
        200,
        {
          user: result.user,
          accessToken: result.accessToken,
        },
        "logged in successfully",
      ),
    );
  } catch (error) {
    next(error);
  }
};

export const handleRefreshToken = async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken || req.body.refreshToken;
    const result = await rotateTokens(token);

    res.cookie("refreshToken", result.refreshToken, cookieOptions);

    res.status(200).json(
      new ApiResponse(
        200,
        {
          accessToken: result.accessToken,
        },
        "Access token refreshh succesfully",
      ),
    );
  } catch (error) {
    next(error);
  }
};
export const handleLogout = async (req, res, next) => {
  try {
    const token = req.cookies?.refreshToken || req.body.refreshToken;
    if (token) {
      await logoutUser(token);
    }

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: cookieOptions.secure,
      sameSite: cookieOptions.sameSite,
    });
    res.status(200).json(new ApiResponse(200, null, "logged out succesfully"));
  } catch (error) {
    next(error);
  }
};
