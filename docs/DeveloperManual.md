
# CrisisWatch Developer Manual

## Project Information

- Project Name: CrisisWatch
- Developer: Axel Jurado
- Course: INST 377
- Semester: Fall 2026
- Application Type: Full-Stack Web Application

## 1. Introduction

This developer manual provides technical instructions for future
developers who want to install, maintain, modify, or extend
the CrisisWatch application.

CrisisWatch integrates natural disaster information from multiple
external APIs and presents the information through an interactive
dashboard. The application also uses a Supabase database to
store and retrieve saved city locations.

## 2. System Architecture

CrisisWatch follows a client-server architecture consisting of
three primary components.

### Frontend

The frontend is responsible for:

- Displaying website content.
- Handling navigation and user interactions.
- Sending Fetch API requests to the backend.
- Displaying interactive geographic maps.
- Visualizing disaster statistics.
- Searching and filtering disaster records.
- Saving and retrieving city locations.

### Backend

The backend uses Node.js and Express.js.

It is responsible for:

- Hosting frontend application files.
- Processing incoming HTTP requests.
- Retrieving information from external APIs.
- Communicating with the Supabase database.
- Validating user input.
- Handling application errors.

### Database

Supabase provides a hosted PostgreSQL database.

The database stores saved city locations and allows the
application to retrieve those locations during future visits.

### Architecture Diagram

    User Browser
         |
         | Fetch API Requests
         |
    Node.js / Express Server
         |
         |------ USGS Earthquake API
         |
         |------ National Weather Service API
         |
         |------ NASA EONET API
         |
         |------ Supabase PostgreSQL Database

Database credentials are maintained on the backend and
are not included in frontend JavaScript files.

## 3. Installation Requirements

The following software and services are required:

- Node.js
- npm
- Git
- Visual Studio Code or another code editor
- Supabase account
- Modern web browser
- Internet connection

The application was developed locally using Node.js v26.15.0.

For production deployment, use a Node.js version supported
by Vercel and compatible with the project dependencies.

## 4. Installing Dependencies

Clone or download the CrisisWatch GitHub repository.

Open the main CrisisWatch project directory in Visual Studio Code.

Open a terminal and run:

```bash
npm install
```

This installs the dependencies defined in package.json.

### Backend Dependencies

| Dependency | Purpose |
| --- | --- |
| express | Backend web server and REST API routes |
| @supabase/supabase-js | Communication with Supabase |
| dotenv | Loading environment variables |

### Frontend Libraries

| Library | Purpose |
| --- | --- |
| Leaflet.js 1.9.4 | Interactive geographic maps |
| Chart.js 4.4.7 | Statistical data visualization |

The frontend libraries are loaded through CDN links
included in dashboard.html.

## 5. Environment Configuration

Create a file named .env in the main project directory.

Add the following environment variables:

```env
SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
SUPABASE_SECRET_KEY=YOUR_SUPABASE_SECRET_KEY
```

Replace the placeholder values with the credentials
from your Supabase project.

The secret key must only be used on the backend.

Never place the secret key inside the public directory
or upload the .env file to GitHub.

The .gitignore file should include:

```text
node_modules/
.env
.env.*
!.env.example
.vercel/
```

## 6. Supabase Database Setup

Create a new Supabase project and enable the Data API.

Open the Supabase SQL Editor.

Run the following SQL statements:

```sql
CREATE TABLE IF NOT EXISTS public.saved_locations (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    location_name TEXT NOT NULL
        CHECK (char_length(location_name) BETWEEN 1 AND 150),

    latitude DOUBLE PRECISION NOT NULL
        CHECK (latitude BETWEEN -90 AND 90),

    longitude DOUBLE PRECISION NOT NULL
        CHECK (longitude BETWEEN -180 AND 180),

    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.saved_locations
ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.saved_locations
FROM anon, authenticated;

GRANT SELECT, INSERT ON public.saved_locations
TO service_role;

GRANT USAGE, SELECT
ON SEQUENCE public.saved_locations_id_seq
TO service_role;
```

This creates the database table and configures access
for the server-side database connection.

### Database Schema

| Column | Data Type | Description |
| --- | --- | --- |
| id | BIGINT | Primary key |
| location_name | TEXT | Saved city name |
| latitude | DOUBLE PRECISION | Geographic latitude |
| longitude | DOUBLE PRECISION | Geographic longitude |
| created_at | TIMESTAMPTZ | Date and time the record was created |

Row Level Security is enabled.

The backend uses a privileged Supabase secret key.
This key bypasses Row Level Security and must remain private.

Saved locations are shared between application visitors.
Individual user accounts have not been implemented.

## 7. Running the Application

Open a terminal in the main CrisisWatch directory.

Start the application:

```bash
npm start
```

The application runs locally at:

http://localhost:3000

The terminal should display a message confirming that
the CrisisWatch server has started.

If the Supabase environment variables are configured,
the terminal should also display:

    Supabase client configured

This confirms that the client was initialized.
Test the saved-locations endpoint to verify that the
database connection actually works.

### Development Mode

Run the following command to enable automatic server
restarting when backend files change:

```bash
npm run dev
```

### Stopping the Server

Press Ctrl+C inside the terminal.

The application should be accessed through the Node.js
server rather than the VS Code Live Server extension.

## 8. Application File Structure

    CrisisWatch/
    |
    |-- docs/
    |   |-- DeveloperManual.md
    |
    |-- public/
    |   |-- homepage.html
    |   |-- about.html
    |   |-- help.html
    |   |-- dashboard.html
    |   |-- dashboard.js
    |   |-- script.js
    |   |-- style.css
    |
    |-- .env
    |-- .gitignore
    |-- app.js
    |-- package.json
    |-- package-lock.json
    |-- README.md
    |-- vercel.json

The node_modules directory is generated by npm install
and should not be committed to GitHub.

The .env file is also excluded from the public repository.

## 9. File Responsibilities

| File | Responsibility |
| --- | --- |
| app.js | Express server and backend API endpoints |
| homepage.html | Application homepage |
| about.html | Project overview and developer information |
| help.html | Instructions and emergency resources |
| dashboard.html | Main disaster monitoring interface |
| dashboard.js | API integration, maps, charts and saved locations |
| script.js | Shared navigation and Fetch API functionality |
| style.css | Global styling and responsive layouts |
| package.json | Dependencies and npm commands |
| package-lock.json | Locked dependency versions |
| vercel.json | Vercel deployment configuration |
| README.md | Project overview and technical documentation |
| DeveloperManual.md | Detailed developer setup and maintenance guide |

## 10. REST API Documentation

The CrisisWatch backend provides the following routes.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | / | Returns the homepage |
| GET | /api/health | Checks server availability |
| GET | /api/earthquakes | Retrieves earthquake records |
| GET | /api/weather-alerts | Retrieves weather alerts |
| GET | /api/natural-events | Retrieves natural event records |
| GET | /api/saved-locations | Retrieves database records |
| POST | /api/saved-locations | Creates database records |

The Express server also serves static files from
the public directory.

No PATCH or DELETE endpoints are currently implemented.

### GET /api/health

Checks whether the backend server is running.

Example response:

```json
{
    "application": "CrisisWatch",
    "status": "Server is running"
}
```

### GET /api/earthquakes

Retrieves earthquake observations from the USGS API.

External API:

https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson

The response contains GeoJSON earthquake records from
the past 24 hours.

The frontend extracts:

- Earthquake magnitude
- Geographic location
- Latitude and longitude
- Earthquake depth
- Event timestamp
- Event identifier

### GET /api/weather-alerts

Retrieves active weather alerts from the National
Weather Service.

External API:

https://api.weather.gov/alerts/active

The frontend excludes test messages and canceled alerts.

Available information includes:

- Alert type
- Headline
- Geographic area
- Severity
- Urgency
- Event timestamp

Some weather alerts do not contain usable map geometry.
These alerts may appear in the event list without
appearing on the map.

### GET /api/natural-events

Retrieves open natural events from NASA EONET.

External API:

https://eonet.gsfc.nasa.gov/api/v3/events?status=open

The response may include wildfires, severe storms,
volcanoes, and other natural events.

The frontend uses the most recent available geometry
for each event.

### GET /api/saved-locations

Retrieves up to 100 saved city locations from Supabase.

Records are ordered by creation date, with the newest
records appearing first.

Example response:

```json
[
    {
        "id": 1,
        "location_name": "Washington DC",
        "latitude": 38.9072,
        "longitude": -77.0369
    }
]
```

An empty array indicates that no locations are
currently saved.

### POST /api/saved-locations

Creates a saved location in the Supabase database.

Required request header:

    Content-Type: application/json

Example request body:

```json
{
    "location_name": "Baltimore",
    "latitude": 39.2904,
    "longitude": -76.6122
}
```

Example successful response:

```json
{
    "message": "Location saved successfully",
    "location": {
        "id": 2,
        "location_name": "Baltimore",
        "latitude": 39.2904,
        "longitude": -76.6122
    }
}
```

The endpoint validates the location name and geographic
coordinate ranges before inserting a record.

### HTTP Status Codes

| Status Code | Description |
| --- | --- |
| 200 | Successful GET request |
| 201 | New location successfully created |
| 400 | Invalid input |
| 500 | Database or server error |
| 502 | External API request failed |
| 503 | Database credentials unavailable |

## 11. Frontend Functionality

### Fetch API Integration

The dashboard communicates with the backend through
five primary Fetch API operations:

1. Retrieve earthquake records.
2. Retrieve weather alerts.
3. Retrieve natural event records.
4. Retrieve saved locations.
5. Save a new location.

All application data requests to disaster providers
and Supabase are handled through the Node.js backend.

Map tiles and frontend library assets are loaded
separately from their external providers.

### Leaflet.js

Leaflet.js provides the interactive disaster map.

Map colors:

- Red: Earthquake observations.
- Blue: Weather alerts.
- Orange: Natural events.
- Green: Saved city locations.

Users can zoom, move around the map, select disaster
markers, and navigate to saved locations.

### Chart.js

Chart.js displays a bar chart comparing the number
of records retrieved from each external data source.

These counts represent different reporting periods
and geographic coverage.

They should not be interpreted as a comparison
of disaster severity or risk.

### Search and Filtering

Users can search loaded records by event name,
location, category, description, or data source.

Category filtering includes:

- All events
- Earthquakes
- Weather alerts
- Wildfires
- Natural events

The application does not currently provide unrestricted
address searching or geocoding.

## 12. Testing Instructions

CrisisWatch currently uses manual functionality testing.

An automated testing suite has not been implemented.

### Backend Testing

Start the server using:

```bash
npm start
```

Open the following URLs in a browser:

- http://localhost:3000/api/health
- http://localhost:3000/api/earthquakes
- http://localhost:3000/api/weather-alerts
- http://localhost:3000/api/natural-events
- http://localhost:3000/api/saved-locations

Each API should return a valid JSON response.

### Database Write Testing

The POST endpoint can be tested using the saved
locations form on the dashboard.

Select a city and click Save Location.

Verify that the city appears in the saved locations list.

Refresh the dashboard and verify that the saved
location remains available.

### Frontend Test Cases

| Test | Expected Result |
| --- | --- |
| Open homepage | Homepage displays successfully |
| Open About page | Project information appears |
| Open Help page | Instructions and resources appear |
| Open Dashboard | Disaster statistics load |
| Interactive map | Map tiles and event markers appear |
| Click disaster marker | Event information popup opens |
| Chart.js | Disaster record counts appear in a bar chart |
| Search events | Matching disaster records are displayed |
| Category filter | Selected event categories are displayed |
| Reset Filters | Search and category filters are cleared |
| Refresh Data | Updated API records are requested |
| Save location | City is inserted into Supabase |
| Retrieve locations | Saved cities are displayed |
| View on Map | Map navigates to the selected city |

### Testing Results

During local development, the following components
were successfully demonstrated:

- Node.js and Express server.
- All three external disaster APIs.
- Supabase database connection.
- Database GET and POST endpoints.
- All four application pages.
- Leaflet.js map and disaster popups.
- Chart.js statistics.
- Saving and retrieving locations through the frontend.

Additional functionality and cross-browser testing
should be completed before final submission.

## 13. Deployment Configuration

CrisisWatch is designed for deployment using Vercel.

The current vercel.json configuration is:

```json
{
    "version": 2,
    "builds": [
        {
            "src": "./app.js",
            "use": "@vercel/node",
            "config": {
                "includeFiles": ["public/**"]
            }
        }
    ],
    "routes": [
        {
            "src": "/(.*)",
            "dest": "/app.js"
        }
    ]
}
```

### Deployment Steps

1. Create a public GitHub repository.
2. Upload the application source code and documentation.
3. Verify that .env and node_modules are excluded.
4. Sign in to Vercel.
5. Import the GitHub repository.
6. Configure the Supabase environment variables.
7. Deploy the application.
8. Test all application pages and API endpoints.
9. Verify database read and write functionality.

The Vercel configuration must be verified through
an actual production deployment.

## 14. Security Considerations

The application uses the following security practices:

- Environment variables protect database credentials.
- The .env file is excluded from GitHub.
- Row Level Security is enabled in Supabase.
- Database requests are handled by the backend.
- Location names and coordinate ranges are validated.
- External API requests have timeout handling.
- Dynamic event content is displayed using textContent
  and DOM elements rather than unsanitized HTML.

Current security limitations include:

- Saved locations are publicly shared.
- Individual user authentication is not implemented.
- The backend write endpoint lacks rate limiting.
- The frontend restricts users to predefined cities,
  but the backend does not yet enforce this city list.
- Duplicate prevention is currently handled by the frontend.

Server-side abuse protection and duplicate prevention
should be improved before public deployment.

## 15. Known Bugs and Limitations

- Some natural events do not contain usable coordinates.
- Some weather alerts cannot be displayed on the map.
- Large numbers of NASA EONET records may reduce
  map readability and performance.
- External APIs may occasionally be unavailable.
- Different APIs use different reporting periods.
- Some natural events may overlap between providers.
- Saved locations are shared between visitors.
- Only predefined cities can be saved through the interface.
- Automated tests have not been implemented.
- Full browser compatibility has not yet been verified.

## 16. Future Development Roadmap

Potential future improvements include:

### Short-Term Improvements

- Improve server-side input validation.
- Prevent duplicate database records.
- Improve map performance.
- Add marker clustering.
- Add API caching.
- Improve error handling.

### Medium-Term Improvements

- Add user authentication.
- Add personal saved locations.
- Allow users to delete saved locations.
- Add custom geographic searching.
- Add date range filters.
- Add automated testing.

### Long-Term Improvements

- Integrate additional disaster data sources.
- Add historical disaster analysis.
- Improve accessibility.
- Expand geographic coverage.
- Add optional user notification features.

## 17. Project Management

CrisisWatch was developed as an individual project.

The development process followed an incremental approach.

The main development stages were:

1. Project planning.
2. Environment configuration.
3. Backend development.
4. External API integration.
5. Database configuration.
6. Frontend development.
7. Interactive map integration.
8. Chart integration.
9. Functionality testing.
10. Documentation.
11. Deployment.

Testing individual components before connecting them
helped identify errors during the development process.

## 18. Conclusion

CrisisWatch demonstrates full-stack web development
through the integration of a Node.js backend,
external REST APIs, a Supabase PostgreSQL database,
responsive frontend design, interactive maps,
and statistical visualization.

The application provides a foundation for future
development of disaster information systems.

## Disclaimer

CrisisWatch is an educational project developed for
INST 377.

It is not an official emergency warning, prediction,
or response service.

Users should always verify information with official
government agencies and follow instructions from
local emergency authorities.
