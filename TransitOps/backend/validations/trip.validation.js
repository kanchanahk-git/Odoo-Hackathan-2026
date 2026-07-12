exports.validateTrip = (data) => ({
  isValid: Boolean(data?.vehicleId && data?.driverId),
  errors: [],
});
