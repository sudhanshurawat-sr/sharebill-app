import {
  AddMember,
  createGroup,
  getGroupById,
  getGroupMember,
  getGroupsByUser,
  removeMember,
  updateGroup,
} from "./groups.service.js";
import ApiResponse from "../../utils/ApiResponse.js";

export const handleCreateGroup = async (req, res, next) => {
  try {
    const result = await createGroup(req.body, req.user.id);
    res
      .status(201)
      .json(new ApiResponse(201, result, "Group created successfully"));
  } catch (error) {
    next(error);
  }
};

export const handleGetGroups = async (req, res, next) => {
  try {
    const result = await getGroupsByUser(req.user.id);
    res
      .status(201)
      .json(new ApiResponse(200, result, "Group retrieved succesfully"));
  } catch (error) {
    next(error);
  }
};

export const handleGetGroupById = async (req, res, next) => {
  try {
    const result = await getGroupById(req.params.groupId, req.user.id);
    res
      .status(200)
      .json(new ApiResponse(200, result, "Group retrieved successfully"));
  } catch (error) {
    next(error);
  }
};

export const handleUpdateGroup = async (req, res, next) => {
  try {
    const result = await updateGroup(req.params.groupId, req.body, req.user.id);
    res
      .status(201)
      .json(new ApiResponse(200, result, " Group updated succesfully"));
  } catch (error) {
    next(error);
  }
};

export const hanldeAddMember = async (req, res, next) => {
  try {
    const result = await AddMember(req.params.groupId, req.body, req.user.id);
    res
      .status(200)
      .json(new ApiResponse(201, result, "Member added successfully"));
  } catch (error) {
    next(error);
  }
};

export const handleRemoveMember = async (req, res, next) => {
  try {
    await removeMember(req.params.groupId, req.params.userId, req.user.id);
    res
      .status(200)
      .json(new ApiResponse(200, null, "Member removed successfully"));
  } catch (error) {
    next(error);
  }
};

export const handleGetGroupMembers = async (req, res, next) => {
  try {
    const result = await getGroupMember(req.params.groupId, req.user.id);
    res
      .status(200)
      .json(
        new ApiResponse(200, result, "Group member retrieved successfully"),
      );
  } catch (error) {
    next(error);
  }
};
