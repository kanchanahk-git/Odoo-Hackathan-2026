exports.validateLogin = (data) => ({
  isValid: Boolean(data?.email && data?.password),
  errors: [],
});
