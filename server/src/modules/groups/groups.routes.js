import express from "express";
import { protect } from "../../middleware/auth.middleware.js";
import {
  validateAddMember,
  validateGroupCreate,
  validateGroupUpdate,
} from "./groups.validation.js";
import {
  handleCreateGroup,
  handleGetGroupById,
  handleGetGroupMembers,
  handleGetGroups,
  handleRemoveMember,
  handleUpdateGroup,
  hanldeAddMember,
} from "./groups.controller.js";

const router = express.Router();

router.post("/", protect, validateGroupCreate, handleCreateGroup);
router.get("/", protect, handleGetGroups);
router.get("/:groupId", protect, handleGetGroupById);
router.put("/:groupId", protect, validateGroupUpdate, handleUpdateGroup);

router.post("/:groupId/members", protect, validateAddMember, hanldeAddMember);
router.get("/:groupId/member", protect, handleGetGroupMembers);
router.delete("/:groupId/members/:userId", protect, handleRemoveMember);

export default router;
