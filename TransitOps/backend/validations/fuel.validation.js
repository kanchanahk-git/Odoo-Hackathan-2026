exports.validateFuel = (data) => ({
  isValid: Boolean(data?.vehicleId && data?.amount),
  errors: [],
});
