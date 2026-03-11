const express = require('express');
const router = express.Router();
const Stop = require('../models/Stop');

// This is your Benchmarking Route
router.get('/nearby', async (req, res) => {
    // These coordinates match your "Central Audit Plaza" document exactly
    const lng = 3.3792; 
    const lat = 6.5244;
    const startTime = Date.now();

    try {
        console.log(`Searching near: ${lng}, ${lat}...`);

        const stops = await Stop.find({
            location: {
                $near: {
                    $geometry: { 
                        type: "Point", 
                        coordinates: [lng, lat] 
                    },
                    $maxDistance: 10000 // 10km radius
                }
            }
        });

        const executionTime = Date.now() - startTime;
        console.log(`Found ${stops.length} nodes in ${executionTime}ms`);

        res.json({ 
            performance: `${executionTime}ms`, 
            count: stops.length, 
            data: stops 
        });
    } catch (err) {
        console.error("Benchmark Error:", err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;