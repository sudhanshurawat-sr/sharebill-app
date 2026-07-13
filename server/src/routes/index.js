import express from "express";
import authRoutes from "../modules/auth/auth.routes.js";
import usersRoutes from "../modules/users/users.routes.js";
import groupRoutes from "../modules/groups/groups.routes.js";
import expenseRoutes from "../modules/expenses/expenses.routes.js";
import settlementRoutes from "../modules/settlements/settlements.routes.js";
import notificationRoutes from "../modules/notifications/notifications.routes.js";
import dashboardRoutes from "../modules/dashboard/dashboards.routes.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/users", usersRoutes);
router.use("/groups", groupRoutes);
router.use("/expense", expenseRoutes);
router.use("/settlements", settlementRoutes);
router.use("/notifications", notificationRoutes);
router.use("/dashboard", dashboardRoutes);

export default router;
