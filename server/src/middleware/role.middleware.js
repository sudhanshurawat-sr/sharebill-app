export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res
        .status(400)
        .json({ success: false, message: "Unauthorized access" });
    }
    if (!roles.includes(req.user.role || "Member")) {
      return res.status(403).json({
        success: false,
        message: " Forbidden: Insufficient privileges",
      });
    }
    next();
  };
};
