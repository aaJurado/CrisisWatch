
const express = require('express');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// ======================================
// SUPABASE CONNECTION
// ======================================

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;

const supabase = supabaseUrl && supabaseKey
    ? createClient(supabaseUrl, supabaseKey, {
        auth: {
            persistSession: false,
            autoRefreshToken: false
        }
    })
    : null;

// ======================================
// SUPPORTED CITIES
// ======================================

const allowedCities = {
    "Washington DC": [38.9072, -77.0369],
    "Baltimore": [39.2904, -76.6122],
    "New York": [40.7128, -74.0060],
    "Los Angeles": [34.0522, -118.2437],
    "Miami": [25.7617, -80.1918],
    "Houston": [29.7604, -95.3698],
    "Seattle": [47.6062, -122.3321],
    "San Francisco": [37.7749, -122.4194],
    "Chicago": [41.8781, -87.6298]
};

// ======================================
// MIDDLEWARE AND SECURITY
// ======================================

app.disable('x-powered-by');

app.use((req, res, next) => {

    res.setHeader(
        'X-Content-Type-Options',
        'nosniff'
    );

    res.setHeader(
        'X-Frame-Options',
        'DENY'
    );

    res.setHeader(
        'Referrer-Policy',
        'strict-origin-when-cross-origin'
    );

    next();

});

app.use(express.json({ limit: '10kb' }));

app.use(express.static(path.join(__dirname, 'public')));

// ======================================
// HOMEPAGE
// ======================================

app.get('/', (req, res) => {

    res.sendFile(
        path.join(__dirname, 'public', 'homepage.html')
    );

});

// ======================================
// SERVER HEALTH
// ======================================

app.get('/api/health', (req, res) => {

    res.json({
        application: 'CrisisWatch',
        status: 'Server is running'
    });

});

// ======================================
// USGS EARTHQUAKE API
// ======================================

app.get('/api/earthquakes', async (req, res) => {

    try {

        const response = await fetch(
            'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson',
            {
                signal: AbortSignal.timeout(20000)
            }
        );

        if (!response.ok) {
            throw new Error('USGS API request failed');
        }

        const data = await response.json();

        res.json(data);

    } catch (error) {

        console.error('Earthquake API Error:', error.message);

        res.status(502).json({
            error: 'Unable to retrieve earthquake data'
        });

    }

});

// ======================================
// NATIONAL WEATHER SERVICE API
// ======================================

app.get('/api/weather-alerts', async (req, res) => {

    try {

        const response = await fetch(
            'https://api.weather.gov/alerts/active',
            {
                headers: {
                    'User-Agent': 'CrisisWatch-StudentProject',
                    'Accept': 'application/geo+json'
                },
                signal: AbortSignal.timeout(20000)
            }
        );

        if (!response.ok) {
            throw new Error('Weather API request failed');
        }

        const data = await response.json();

        res.json(data);

    } catch (error) {

        console.error('Weather API Error:', error.message);

        res.status(502).json({
            error: 'Unable to retrieve weather alerts'
        });

    }

});

// ======================================
// NASA EONET API
// ======================================

app.get('/api/natural-events', async (req, res) => {

    try {

        const response = await fetch(
            'https://eonet.gsfc.nasa.gov/api/v3/events?status=open',
            {
                signal: AbortSignal.timeout(20000)
            }
        );

        if (!response.ok) {
            throw new Error('NASA API request failed');
        }

        const data = await response.json();

        res.json(data);

    } catch (error) {

        console.error('NASA API Error:', error.message);

        res.status(502).json({
            error: 'Unable to retrieve natural events'
        });

    }

});

// ======================================
// GET - RETRIEVE SAVED LOCATIONS
// ======================================

app.get('/api/saved-locations', async (req, res) => {

    if (!supabase) {

        return res.status(503).json({
            error: 'Database credentials are missing'
        });

    }

    try {

        const { data, error } = await supabase
            .from('saved_locations')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(100);

        if (error) {
            throw error;
        }

        res.json(data);

    } catch (error) {

        console.error('Database GET Error:', error.message);

        res.status(500).json({
            error: 'Unable to retrieve saved locations'
        });

    }

});

// ======================================
// POST - SAVE A LOCATION
// ======================================

app.post('/api/saved-locations', async (req, res) => {

    if (!supabase) {

        return res.status(503).json({
            error: 'Database credentials are missing'
        });

    }

    const {
        location_name,
        latitude,
        longitude
    } = req.body || {};

    // Validate the location name

    if (typeof location_name !== 'string') {

        return res.status(400).json({
            error: 'A valid location name is required'
        });

    }

    const city = location_name.trim();

    // Only allow supported cities

    if (!Object.hasOwn(allowedCities, city)) {

        return res.status(400).json({
            error: 'This city is not supported by CrisisWatch'
        });

    }

    const coordinates = allowedCities[city];

    // Validate coordinates against the approved city

    if (
        typeof latitude !== 'number' ||
        typeof longitude !== 'number' ||
        latitude !== coordinates[0] ||
        longitude !== coordinates[1]
    ) {

        return res.status(400).json({
            error: 'Invalid coordinates for the selected city'
        });

    }

    try {

        const { data, error } = await supabase
            .from('saved_locations')
            .insert([
                {
                    location_name: city,
                    latitude: coordinates[0],
                    longitude: coordinates[1]
                }
            ])
            .select()
            .single();

        if (error) {

            // PostgreSQL duplicate constraint error

            if (error.code === '23505') {

                return res.status(409).json({
                    error: city + ' is already saved'
                });

            }

            throw error;

        }

        res.status(201).json({
            message: 'Location saved successfully',
            location: data
        });

    } catch (error) {

        console.error('Database POST Error:', error.message);

        res.status(500).json({
            error: 'Unable to save location'
        });

    }

});

// ======================================
// UNKNOWN API ROUTES
// ======================================

app.use('/api', (req, res) => {

    res.status(404).json({
        error: 'API endpoint not found'
    });

});

// ======================================
// ERROR HANDLING
// ======================================

app.use((error, req, res, next) => {

    if (error.type === 'entity.parse.failed') {

        return res.status(400).json({
            error: 'Invalid JSON request'
        });

    }

    if (error.type === 'entity.too.large') {

        return res.status(413).json({
            error: 'Request body is too large'
        });

    }

    console.error('Server Error:', error.message);

    res.status(500).json({
        error: 'An unexpected server error occurred'
    });

});

// ======================================
// START SERVER
// ======================================

if (require.main === module) {

    app.listen(port, () => {

        console.log('================================');
        console.log('CrisisWatch Server Started');
        console.log(`http://localhost:${port}`);

        console.log(
            supabase
                ? 'Supabase client configured'
                : 'Supabase credentials missing'
        );

        console.log('================================');

    });

}

module.exports = app;
