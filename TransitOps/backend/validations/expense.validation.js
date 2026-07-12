exports.validateExpense = (data) => ({
  isValid: Boolean(data?.description && data?.amount),
  errors: [],
});
