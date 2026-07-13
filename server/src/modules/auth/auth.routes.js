import express from 'express';
import { validateLogin, validateRegister } from './auth.validation.js';
import { handleLogin, handleLogout, handleRefreshToken, handleRegister } from './auth.controller.js';

const router = express.Router();

router.post("/register", validateRegister, handleRegister);
router.post("/login", validateLogin, handleLogin);
router.post("/refresh", handleRefreshToken)
router.post("/logout", handleLogout)


export default router;





