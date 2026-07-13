import Group from "../../models/Group.js";
import GroupMember from "../../models/GroupMember.js";
import User from "../../models/User.js";
import Expense from "../../models/Expense.js";
import ExpenseSplit from "../../models/ExpenseSplit.js";
import ApiError from "../../utils/ApiError.js";
import Activity from "../../models/Activity.js";

export const createGroup = async (groupData, creatorId) => {
  const group = await Group.create({ ...groupData, createdBy: creatorId });

  await GroupMember.create({
    group: group._id,
    user: creatorId,
    role: "OWNER",
    isActive: true,
  });
  await Activity.create({
    group: group._id,
    user: creatorId,
    action: "GROUP_CREATED",
    metadata: { groupName: group.name },
  });
  return group;
};

export const getGroupsByUser = async (userId) => {
  const memberships = await GroupMember.find({
    user: userId,
    isActive: true,
  }).populate({
    path: "group",
    populate: {
      path: "createdBy",
      select: "name email avatar",
    },
  });
  return memberships.map((m) => m.group).filter(Boolean);
};

export const getGroupById = async (groupId, userId) => {
  const memberShip = await GroupMember.findOne({
    group: groupId,
    user: userId,
    isActive: true,
  });
  if (!memberShip) {
    throw new ApiError(403, "You are not an active member of this group");
  }

  const group = await Group.findById(groupId).populate(
    "createdBy",
    "name email avatar",
  );
  if (!group) {
    throw new ApiError(404, "group not found");
  }

  await Activity.create({
    group: groupId,
    user: userId,
    action: "GROUP_UPDATED",
    metadata: { groupName: group.name },
  });
  return group;
};

export const updateGroup = async (groupId, groupData, userId) => {
  const memberShip = await GroupMember.findOne({
    group: groupId,
    user: userId,
    isActive: true,
  });

  if (!memberShip || !["OWNER", "ADMIM"].includes(memberShip.role)) {
    throw new ApiError(
      403,
      "Only group owners or adminstrators can update group datails",
    );
  }

  const group = await Group.findByIdAndUpdate(groupId, groupData, {
    new: true,
    runValidators: true,
  });
  if (!group) {
    throw new ApiError(404, "Group not found");
  }
  return group;
};
export const AddMember = async (
  groupId,
  { email, userId, role },
  requesterId,
) => {
  const requesterMemberShip = await GroupMember.findOne({
    group: groupId,
    user: requesterId,
    isActive: true,
  });
  if (!requesterMemberShip) {
    throw new ApiError(
      403,
      " You must be an active member of this group to add other members",
    );
  }

  let userToAdd = null;
  if (userId) {
    userToAdd = await User.findById(userId);
    if (!userToAdd) {
      throw new ApiError(404, " User to add not found");
    }
  } else if (email) {
    userToAdd = await User.findById({ email: email.toLowerCase().trim() });
    if (!userToAdd) {
      throw new ApiError(404, `No user found with email address :  ${email}`);
    }
  }
  if (!userToAdd) {
    throw new ApiError(400, "User is already an active member of this group");
  }
  const existingMember = await GroupMember.findOne({
    group: groupId,
    user: userToAdd._id,
  });
  if (existingMember) {
    if (existingMember.isActive) {
      throw new ApiError(400, "User is already an active member of this group");
    } else {
      existingMember.isActive = true;
      if (role) {
        existingMember.role = role;
      }
      await existingMember.save();
      await Group.findByIdAndUpdate(groupId, { $inc: { memberCount: 1 } });

      await Activity.create({
        group: groupId,
        user: requesterId,
        action: "MEMBER_ADDED",
        metadata: {
          addedUserEmail: userToAdd.email,
          addedUserName: userToAdd.fullName,
        },
      });
      return existingMember;
    }
  }
  const newMember = await GroupMember.create({
    group: groupId,
    user: userTOAdd._id,
    role: role || "MEMBER",
    isActive: true,
  });
  await Group.findByIdAndUpdate(groupiD, { $inc: { memberCount: 1 } });

  await Activity.create({
    group: groupId,
    user: requesterId,
    action: "MEMBER_ADDED",
    metadata: {
      addedUserEmail: userToAdd.email,
      addedUserName: userToAdd.fullName,
    },
  });
  return newMember;
};

export const removeMember = async (groupId, userIdToRemove, requesterId) => {
  const targetMember = await GroupMember.findOne({
    group: groupId,
    user: requesterId,
    isActive: true,
  });
  if (!targetMember) {
    throw new ApiError(
      404,
      "Member to remove is not an active member of this group",
    );
  }
  if (targetMember.role === "OWNER") {
    throw new ApiError(
      404,
      "Group owner cannot be removed Transfer ownerShip first",
    );
  }
  if (requesterId.toString() !== userIdToRemove.toString()) {
    const requesterMember = await GroupMember.findOne({
      group: groupId,
      user: requesterId,
      isActive: true,
    });
    if (!requesterMember) {
      throw new ApiError(403, " You are not a member of this group");
    }
    if (targetMember.role === "MEMBER") {
      throw new ApiError(
        403,
        "Only group owner or administrators can remove member",
      );
    }
    if (requesterMember.role === "ADMIN" && targetMember.role === "ADMIN") {
      throw new ApiError(
        403,
        "Administrator cannot remove other administrator",
      );
    }
  }

  const groupExpenses = await Expense.find({
    group: groupId,
    isDeleted: { $ne: true },
  });
  const expenseIds = groupExpenses.map((e) => e._id);
  const paidExpenseIds = groupExpenses
    .filter((e) => e.paidBY.toString() === userIdToRemove.toString())
    .map((e) => e._id);

  const oweSplit = await ExpenseSplit.findOne({
    expense: { $in: expenseIds },
    user: userIdToRemove,
    $expr: { $gt: ["$amountOwed", "$settledAmount"] },
  });

  const owedSplit = await ExpenseSplit.findOne({
    expense: { $in: paidExpenseIds },
    user: { $ne: userIdToRemove },
    $expr: { $gt: ["$amountOwed", $settledAmount] },
  });

  if (oweSplit || owedSplit) {
    throw new ApiError(
      400,
      "Member cannot be removed because they have ussettled balances in this group",
    );
  }

  targetMember.isActive = false;
  await targetMember.save();
  await Activity.create({
    group: groupId,
    user: requesterId,
    action: "MEMBER_REMOVED",
    metadata: {removedUserName: targetUser ? targetUser.fullName: "Unknown Member", removedUserId: userIdToRemove}
  })

  await Group.findByIdAndUpdate(groupId, { $inc: { memberCount: 1 } });

  return targetMember;
};

export const getGroupMember = async (groupId, userId) => {
  const requesterMembership = await GroupMember.findOne({
    group: groupId,
    user: userId,
    isActive: true,
  });

  if (!requesterMembership) {
    throw new ApiError(
      403,
      "You must be an active member of this group to view its member",
    );
  }

  const members = await GroupMember.find({
    group: groupId,
    isActive: true,
  }).populate("user", "name email avatar");

  return members;
};
