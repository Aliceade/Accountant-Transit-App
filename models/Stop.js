const mongoose = require('mongoose');

const StopSchema = new mongoose.Schema({
    stop_id: String,
    stop_name: String,
    // The location field must exactly match your MongoDB document structure
    location: {
        type: {
            type: String,
            enum: ['Point'],
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    },
    zone_id: String,
    avg_arrival_delay: Number
}, { 
    // We are forcing the collection name to 'stops' to match your Atlas setup
    collection: 'stops' 
});

// This tells Mongoose to respect the spatial index you created in Atlas
StopSchema.index({ location: "2dsphere" });

module.exports = mongoose.model('Stop', StopSchema);