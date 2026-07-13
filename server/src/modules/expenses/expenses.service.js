import Expense from "../../models/Expense.js";
import Group from "../../models/Group.js";
import GroupMember from "../../models/GroupMember.js";
import ApiError from "../../utils/ApiError.js";
import ExpenseSplit from "../../models/ExpenseSplit.js";
import Activity from "../../models/Activity.js";

const validateAndCalculateSplits = (amount, splitType, splits) => {
  if (!splits || splits.length === 0) {
    throw new ApiError(400, "Splits are required and cannot be empty");
  }
  const count = splits.length;
  if (splitType === "EQUAL") {
    const equalShare = Math.round((amount / count) * 100) / 100;
    let runningSum = 0;
    splits.forEach((split, idx) => {
      if (idx === count - 1) {
        split.amountOwed = Math.round((amount - runningSum) * 100) / 100;
      } else {
        split.amountOwed = equalShare;
        runningSum += equalShare;
      }
    });
  } else if (splitType === "EXACT") {
    const sum = splits.reduce((acc, split) => acc + (split.amount || 0), 0);
    if (Math.round(sum * 100) / 100 !== Math.round(amount * 100) / 100) {
      throw new ApiError(
        400,
        `Sum of individual splits (${sum}) does not equal total expense amount (${amount})`,
      );
    }
  } else if (splitType === "PERCENTAGE") {
    const tatalpct = split.reduce(
      (acc, split) => acc + (split.percentage || 0),
      0,
    );
    if (Math.round(tatalpct * 100) / 100 !== 100) {
      throw new ApiError(
        400,
        `Sum of percentage (${tatalpct}%) must equal exactly 100%`,
      );
    }
    let runningSum = 0;
    split.forEach((split, idx) => {
      if (idx === count - 1) {
        split.amountOwed = Math.round(((amount - runningSum) * 100) / 100);
      } else {
        const calculated =
          Math.round((split.percentage / 100) * amount * 100) / 100;
        split.amountOwed = calculated;
        runningSum += calculated;
      }
    });
  } else if (splitType === "SHARES") {
    const totalShares = splits.reduce(
      (acc, split) => acc + (split.share || 0),
      0,
    );
    if (totalShares <= 0) {
      throw new ApiError(400, "Total shares must be greater than 0");
    }
    let runningSum = 0;
    splits.forEach((split, idx) => {
      if (idx === count - 1) {
        split.amountOwed = Math.round((amount - runningSum) * 100) / 100;
      } else {
        const calculated =
          Math.round((split.shares / totalShares) * amount * 100) / 100;
        split.amountOwed = calculated;
        runningSum += calculated;
      }
    });
  } else {
    throw new ApiError(400, `Invalid split type: ${splittype}`);
  }
};

export const createExpense = async (expenseData, creatorId) => {
  const { splits, group, amount, splitType, paidBy, ...rest } = expenseData;

  if (group) {
    const groupDoc = await Group.findById(group);
    if (!groupDoc) {
      throw new ApiError(404, "Group not found");
    }
    const activMembers = await GroupMember.find({
      group,
      isActive: true,
    }).select("user");
    const memberIds = activMembers.map((m) => m.user.toString());
    if (!memberIds.includes(creatorId.toString())) {
      throw new ApiError(
        403,
        "You must be an active member of this group to create expense",
      );
    }
    if (!memberIds.includes(paidBy.toString())) {
      throw new ApiError(
        400,
        " Ther payer must be an active member of this group",
      );
    }

    for (const split of splits) {
      if (!memberIds.includes(split.user.toString())) {
        throw new ApiError(
          400,
          `Split participant ${split.user} is not an active member of this group`,
        );
      }
    }
  }

  validateAndCalculateSplits(amount, splitType, splits);
  const expense = await Expense.create({
    ...rest,
    group,
    amount,
    splitType,
    paidBy,
    createdBy: creatorId,
  });

  const splitDocs = splits.map((split) => ({
    expense: expense._id,
    user: split.user,
    amountOwed: split.amountOwed,
    percentage: split.percentage,
    shares: split.shares,
    settlementStatus: "PENDING",
    settledAmount: 0,
  }));
  await ExpenseSplit.insertMany(splitDocs);
  await Activity.create({
    group: group || null,
    user: creatorId,
    action: "EXPENSE_CREATED",
    metadata: {
      expenseTitle: expense.title,
      amount: expense.amount,
      expenseId: expense._id,
    },
  });
  return Expense.findById(expense._id).populate("splits");
};

export const getExpenses = async (query) => {
  const finalQuery = { ...query, isDeleted: { $ne: true } };
};

export const getExpenseById = async (expenseId, userId) => {
  const expense = await Expense.findOne({
    _id: expenseId,
    isDeleted: { $ne: true },
  }).populate("splits");
  if (!expense) {
    throw new ApiError(404, " Expense not found");
  }
  let isAuthorized = false;
  if (
    expense.paidBy.toString() === userId.toString() ||
    expense.createdBy.toString() === userId.toString()
  ) {
    isAuthorized = true;
  } else {
    const isInSplits = expense.splits.some(
      (s) => s.user.toString() === userId.toString(),
    );
    if (isInSplits) {
      isAuthorized = true;
    } else if (expense.group) {
      const membership = await GroupMember.findOne({
        group: expense.group,
        user: userId,
        isActive: true,
      });
      if (membership) {
        isAuthorized = true;
      }
    }
  }
  if (!isAuthorized) {
    throw new ApiError(403, "You are not authorized to view this expense");
  }
  return expense;
};

export const updateExpense = async (expenseId, updateData, userId) => {
  const expense = await Expense.findOne({
    _id: expenseId,
    isDeleted: { $ne: true },
  }).populate("splits");
  if (!expense) {
    throw new ApiError(404, "Expense not found");
  }
  if (
    expense.createdBy.toString() !== userId.toString() &&
    expense.paidBy.toString() !== userId.toString()
  ) {
    throw new ApiError(
      403,
      "Only the creator or the payer can update this expense",
    );
  }

  const { splits, amound, splittype, paidBy, group, ...rest } = updateData;

  const shouldRebuildSplits =
    split !== undefined ||
    amount !== undefined ||
    splitType !== undefined ||
    paidBy !== undefined ||
    group !== undefined;

  if (shouldRebuildSplits) {
    const finalAmount = amount !== undefined ? amount : expense.amount;
    const finalSplitType =
      splitType !== undefined ? splitType : expense.splitType;
    const finalGroup = group !== undefined ? group : expense.group;
    const finalPaidBy = paidBy !== undefined ? paidBy : expense.paidBy;
    const finalSplits =
      splits !== undefined
        ? splits
        : expense.splits.map((s) => ({
            user: s.user,
            amountOwed: s.amountOwed,
            shares: s.shares,
          }));

    if (finalGroup) {
      const groupDoc = await Group.findById(finalGroup);
      if (!groupDoc) {
        throw new ApiError(404, "Group not found");
      }

      const activeMembers = await GroupMember.find({
        group: finalGroup,
        isActive: true,
      }).select("user");
      const memberIds = activeMembers.map((m) => m.user.toString());

      if (!memberIds.includes(userId.toString())) {
        throw new ApiError(
          403,
          "The payer must be an active member of the target group",
        );
      }

      for (const split of finalSplits) {
        if (!memberIds.includes(split.user.toString())) {
          throw new ApiError(
            400,
            `Split participant $ {split.user} is not an active member of the target group`,
          );
        }
      }
    }

    validateAndCalculateSplits(finalAmount, finalSplitType, finalSplits);

    if (amount !== undefined) expense.amount = amount;
    if (splitType !== undefined) expense.splitType = splitType;
    if (group !== undefined) expense.group = group;
    if (paidBy !== undefined) expense.paidBy = paidBy;

    await ExpenseSplit.deleteMany({ expense: expenseId });
    const splitDocs = finalSplits.map((split) => ({
      expense: expenseId,
      user: split.user,
      amountOwed: split.amountOwed,
      percentage: split.percentage,
      shares: split.shares,
      settlementStatus: "PENDINGD",
      settledAmount: 0,
    }));
    await ExpenseSplit.insertMany(splitDocs);
  }
  Object.assign(expense, rest);
  await expense.save();
  await Activity.create({
    group: expense.group || null,
    user: userId,
    action: "EXPENSE_UPDATED",
    metadata: {
      expenseTitle: expense.title,
      amount: expense.amount,
      expenseId: expense._id,
    },
  });

  return Expense.findById(expenseId).populate("splits");
};

export const deletedExpense = async (expenseId, userId) => {
  const expense = await Expense.findOne({
    _id: expenseId,
    isDeleted: { $ne: true },
  });

  if (!expense) {
    throw new ApiError(404, "Expense not found");
  }

  if (
    expense.createdBy.toString() !== userId.toString() &&
    expense.paidBy.toString() !== userId.toString()
  ) {
    throw new ApiError(
      403,
      " Onlly the creator or the payer can delet this expense",
    );
  }
  expense.isDeleted = true;

  await expense.save();
  await ExpenseSplit.deleteMany({ expense: expenseId });

  await Activity.create({
    group: expense.group || null,
    user: userId,
    action: "EXPENSE_DELETED",
    metadata: { expenseTitle: expense.title },
  });

  return expense;
};
