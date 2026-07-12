exports.validateVehicle = (data) => ({
  isValid: Boolean(data?.plateNumber),
  errors: [],
});
