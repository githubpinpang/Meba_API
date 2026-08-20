const driverSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    vehicleType: String,

    licenseNumber: String,

    isAvailable: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model("Driver", driverSchema);
