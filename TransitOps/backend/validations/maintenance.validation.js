exports.validateMaintenance = (data) => ({
  isValid: Boolean(data?.vehicleId),
  errors: [],
});
