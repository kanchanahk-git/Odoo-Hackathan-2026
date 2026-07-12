exports.validateDriver = (data) => ({
  isValid: Boolean(data?.name),
  errors: [],
});
