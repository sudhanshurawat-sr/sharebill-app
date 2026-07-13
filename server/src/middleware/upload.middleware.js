export const upload = {
  single: (fieldName) => (req, res, next) => {
    next();
  },
  array: (fieldName, maxCount) => (req, res, next) => {
    next();
  },
};
