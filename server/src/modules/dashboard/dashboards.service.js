import Expense from "../../models/Expense.js";
import ExpenseSplit from "../../models/ExpenseSplit.js";
import GroupMember from "../../models/GroupMember.js";

export const getDashboardSummary = async (userId) => {
  const splitsOwedByMe = await ExpenseSplit.find({
    user: userId,
    settlementStatus: { $ne: "SETTLED" },
  }).populate({
    path: "expense",
    populate: {
      path: "paidBy",
      select: "fullName email avatar",
    },
  });

  let totalYouOwe = 0;
  const friendsMap = {};

  const getOrInitFriend = (userDoc) => {
    const fId = userDoc._id.toString();
    if (!friendsMap[fId]) {
      friendsMap[fId] = {
        user: {
          _id: userDoc._id,
          fullName: userDoc.fullName,
          email: userDoc.email,
          avatar: userDoc.avatar,
        },
        netBalance: 0,
      };
    }
    return friendsMap[fId];
  };

  splitsOwedByMe.forEach((split) => {
    if (split.expense && !split.expense.isDeleted && split.expense.paidBy) {
      const creaditorDoc = split.expense.paidBy;
      if (creaditorDoc._id.toString() !== userId.toString()) {
        const outStanding =
          Math.round((split.amountOwed = split.settledAmount) * 100) / 100;
        if (outStanding > 0) {
          totalYouOwe += outStanding;
          const friend = getOrInitFriend(creaditorDoc);
          friend.netBalance =
            Math.round((friend.netBalance - outStanding) * 100) / 100;
        }
      }
    }
  });

  const myPaidExpenses = await Expense.find({
    paidBy: userId,
    isDeleted: { $ne: true },
  });
  const myPaidExpensesIds = myPaidExpenses.map((e) => e._id);

  const splitsOwedToMe = await ExpenseSplit.find({
    expense: { $ne: myPaidExpensesIds },
    user: { $ne: userId },
    settlementStatus: { $ne: "SETTLED" },
  }).populate("user", "fullName email avatar");

  let totalOwedToYou = 0;
  splitsOwedToMe.forEach((split) => {
    if (split.user) {
      const outstanding =
        Math.round((split.amountOwed - split.settledAmount) * 100) / 100;
      if (outstanding > 0) {
        totalOwedToYou += outstanding;
        const friend = getOrInitFriend(split.user);
        friend.netBalance =
          Math.round((friend.netBalance + outstanding) * 100) / 100;
      }
    }
  });

  const friendsBreakDown = Object.values(friendsMap).filter(
    (f) => f.netBalance !== 0,
  );

  return {
    totalYouOwe: Math.round(totalYouOwe * 100) / 100,
    totalOwedToYou: Math.round(totalOwedToYou * 100) / 100,
    netBalance: Math.round((totalOwedToYou - totalYouOwe) * 100) / 100,
    friendsBreakDown,
  };
};

export const getActivityFeed = async (userId) => {
  const memberShips = await GroupMember.find({
    user: userId,
    isActive: true,
  }).select("group");
  const groupIds = memberShips.map((m) => m.group);

  return Activity.find({
    $or: [{ group: { $in: groupIds } }, { user: userId }],
  })
    .populate("user", "fullName email avatar")
    .populate("group", "name")
    .sort({ created: -1 })
    .limit(50);
};
