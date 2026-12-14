
# CrisisWatch

## Disaster Intelligence & Emergency Resource Dashboard

**Developer:** Axel Jurado  
**Course:** INST 377  
**Semester:** Fall 2026  
**Project Type:** Individual Final Project

## Live Application

https://crisis-watch-kappa.vercel.app/

## GitHub Repository

https://github.com/aaJurado/CrisisWatch

## Project Description

CrisisWatch is a full-stack web application designed to help
users explore natural disaster information through a centralized
and interactive platform.

The application retrieves earthquake observations, weather alerts,
wildfires, and other natural events from government data sources.

Users can explore an interactive map, view disaster statistics,
search and filter events, and save city locations for future visits.

The goal of CrisisWatch is to make disaster information easier
to access and understand.

## Features

- Interactive disaster map using Leaflet.js.
- Disaster statistics using Chart.js.
- Earthquake information from USGS.
- Weather alerts from the National Weather Service.
- Natural event information from NASA EONET.
- Disaster search and category filtering.
- Saved city locations using Supabase.
- Responsive website design.
- Emergency preparedness resources.
- Backend REST API endpoints.
- Public deployment using Vercel.

## Application Pages

| Page | Description |
| --- | --- |
| Home | Introduces CrisisWatch and its features. |
| Dashboard | Displays disaster data, maps, charts, and saved locations. |
| About | Explains the project and technologies used. |
| Help | Provides instructions and emergency resources. |

## Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript
- Fetch API
- Leaflet.js
- Chart.js

### Backend

- Node.js
- Express.js
- Supabase
- PostgreSQL
- dotenv

### Development and Deployment

- Visual Studio Code
- Git
- GitHub
- Vercel

## Target Browsers

CrisisWatch is designed for modern desktop and mobile browsers.

### Desktop

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Safari

### Mobile

- Safari on iOS
- Google Chrome on Android

The application uses responsive CSS to accommodate different
screen sizes.

CrisisWatch was successfully tested using Google Chrome
and Microsoft Edge.

The navigation, dashboard, interactive map, statistical
charts, search functionality, and database integration
worked correctly in both browsers.

Additional testing on Firefox, Safari, iOS, and Android
has not been completed.

JavaScript and an internet connection are required.

## External Data Sources

- [USGS](https://earthquake.usgs.gov/)
- [National Weather Service](https://www.weather.gov/)
- [NASA EONET](https://eonet.gsfc.nasa.gov/)
- [OpenStreetMap](https://www.openstreetmap.org/)

## Backend API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/health | Checks server availability |
| GET | /api/earthquakes | Retrieves earthquake data |
| GET | /api/weather-alerts | Retrieves weather alerts |
| GET | /api/natural-events | Retrieves natural events |
| GET | /api/saved-locations | Retrieves saved cities |
| POST | /api/saved-locations | Saves a supported city |

## Database Security

The application uses server-side environment variables
to protect sensitive Supabase credentials.

Security features include:

- Row Level Security.
- Database duplicate prevention.
- Server-side city validation.
- Geographic coordinate validation.
- HTTP security headers.
- Request body size restrictions.
- Restrictions to nine supported cities.
- Private environment variables excluded from GitHub.

Duplicate locations and unsupported cities are rejected
by the backend.

## Running Locally

Install the required dependencies:

    npm install

Configure the required Supabase environment variables
as described in the Developer Manual.

Start the application:

    npm start

Open:

    http://localhost:3000

## Developer Manual

Detailed installation instructions, database configuration,
API documentation, testing instructions, and deployment
information are available in the Developer Manual.

[View Developer Manual](docs/DeveloperManual.md)

## Deployment

CrisisWatch has been deployed successfully using Vercel.

The application is connected to its GitHub repository
and uses environment variables to connect securely
to the Supabase database.

Production URL:

https://crisis-watch-kappa.vercel.app/

## Known Limitations

- External APIs may occasionally be unavailable.
- Some events do not contain usable map coordinates.
- Large numbers of natural events may affect map performance.
- Data providers have different reporting periods.
- Saved locations are shared between visitors.
- Individual user accounts are not implemented.
- Server-side rate limiting is not implemented.
- Automated testing has not been implemented.

## Future Improvements

- Individual user authentication.
- Personal saved locations.
- Map marker clustering.
- Additional disaster data sources.
- Geographic location searching.
- Date range filtering.
- API caching.
- Server-side rate limiting.
- Automated testing.

## Disclaimer

CrisisWatch is an educational project developed for INST 377.
It is not an official emergency warning or response service.

Users should always verify information with official government
agencies and follow instructions from local emergency authorities.



# CrisisWatch Developer Manual

## Project Information

- Project Name: CrisisWatch
- Developer: Axel Jurado
- Course: INST 377
- Semester: Fall 2026
- Project Type: Individual Final Project

## Live Application

https://crisis-watch-kappa.vercel.app/

## GitHub Repository

https://github.com/aaJurado/CrisisWatch

## 1. Introduction

CrisisWatch is a full-stack web application that allows users
to explore earthquakes, weather alerts, wildfires, and other
natural events through an interactive dashboard.

This manual provides instructions for installing, configuring,
maintaining, testing, and extending the application.

## 2. System Architecture

CrisisWatch uses a client-server architecture.

    User Browser
         |
         | Fetch API Requests
         |
    Node.js / Express Server
         |
         |------ USGS Earthquake API
         |------ National Weather Service API
         |------ NASA EONET API
         |------ Supabase PostgreSQL Database

The frontend handles user interactions and data visualization.

The backend retrieves external API information, validates
requests, and communicates with the database.

The application is hosted on Vercel.

## 3. Technologies

### Frontend

- HTML5
- CSS3
- JavaScript
- Fetch API
- Leaflet.js
- Chart.js

### Backend

- Node.js
- Express.js
- Supabase
- PostgreSQL
- dotenv

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Vercel

## 4. Installation Instructions

Install Node.js, npm, and Git before running the application.

Clone the repository:

```bash
git clone https://github.com/aaJurado/CrisisWatch.git
cd CrisisWatch
npm install
```

The required backend dependencies are:

- express
- @supabase/supabase-js
- dotenv

Leaflet.js and Chart.js are loaded through CDN links.

## 5. Environment Variables

Create a .env file in the root project directory.

```env
SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
SUPABASE_SECRET_KEY=YOUR_SUPABASE_SECRET_KEY
```

Replace the placeholder values with your Supabase credentials.

The secret key must remain on the backend.

Never upload the .env file to GitHub or place it inside
the public directory.

## 6. Database Setup

Create a Supabase project with the Data API enabled.

Open the Supabase SQL Editor and run the following SQL
when configuring a new database.

```sql
CREATE TABLE IF NOT EXISTS public.saved_locations (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    location_name TEXT NOT NULL
        CHECK (char_length(location_name) BETWEEN 1 AND 150),

    latitude DOUBLE PRECISION NOT NULL
        CHECK (latitude BETWEEN -90 AND 90),

    longitude DOUBLE PRECISION NOT NULL
        CHECK (longitude BETWEEN -180 AND 180),

    created_at TIMESTAMPTZ DEFAULT NOW(),

    CONSTRAINT unique_saved_location
        UNIQUE (location_name),

    CONSTRAINT valid_saved_location
        CHECK (
            (location_name, latitude, longitude) IN (
                ('Washington DC', 38.9072, -77.0369),
                ('Baltimore', 39.2904, -76.6122),
                ('New York', 40.7128, -74.0060),
                ('Los Angeles', 34.0522, -118.2437),
                ('Miami', 25.7617, -80.1918),
                ('Houston', 29.7604, -95.3698),
                ('Seattle', 47.6062, -122.3321),
                ('San Francisco', 37.7749, -122.4194),
                ('Chicago', 41.8781, -87.6298)
            )
        )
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

### Database Schema

| Column | Type | Purpose |
| --- | --- | --- |
| id | BIGINT | Primary key |
| location_name | TEXT | Unique city name |
| latitude | DOUBLE PRECISION | Geographic latitude |
| longitude | DOUBLE PRECISION | Geographic longitude |
| created_at | TIMESTAMPTZ | Creation timestamp |

The database prevents duplicate cities and restricts records
to the nine approved locations.

Row Level Security is enabled. The backend uses a privileged
Supabase secret key that must remain private.

Saved locations are shared between all visitors.

## 7. Running Locally

Start the server:

```bash
npm start
```

Open the following URL:

http://localhost:3000

For development mode:

```bash
npm run dev
```

Press Ctrl+C to stop the server.

Use the Node.js server rather than the VS Code Live Server
extension because the application requires backend endpoints.

## 8. Project Structure

    CrisisWatch/
    ├── docs/
    │   └── DeveloperManual.md
    ├── public/
    │   ├── about.html
    │   ├── dashboard.html
    │   ├── dashboard.js
    │   ├── help.html
    │   ├── homepage.html
    │   ├── script.js
    │   └── style.css
    ├── .gitignore
    ├── app.js
    ├── package.json
    ├── package-lock.json
    ├── README.md
    └── vercel.json

The .env file and node_modules directory are excluded
from the public GitHub repository.

## 9. File Responsibilities

| File | Responsibility |
| --- | --- |
| app.js | Express server and backend endpoints |
| homepage.html | Homepage and introduction |
| dashboard.html | Main application interface |
| dashboard.js | Maps, charts, filters, and database interactions |
| about.html | Project and developer information |
| help.html | User instructions and emergency resources |
| script.js | Shared frontend functionality |
| style.css | Website styling and responsive design |
| package.json | Dependencies and development commands |
| package-lock.json | Dependency version management |
| vercel.json | Deployment configuration |
| README.md | Project overview |
| DeveloperManual.md | Technical documentation |

## 10. Backend API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/health | Checks server status |
| GET | /api/earthquakes | Retrieves earthquake observations |
| GET | /api/weather-alerts | Retrieves active weather alerts |
| GET | /api/natural-events | Retrieves open natural events |
| GET | /api/saved-locations | Retrieves saved cities |
| POST | /api/saved-locations | Saves a supported city |

### GET /api/earthquakes

External source:

https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson

Returns earthquake observations from the past 24 hours.

### GET /api/weather-alerts

External source:

https://api.weather.gov/alerts/active

Returns active United States weather alerts.

### GET /api/natural-events

External source:

https://eonet.gsfc.nasa.gov/api/v3/events?status=open

Returns open natural event records, including wildfires,
severe storms, and volcanic activity.

### GET /api/saved-locations

Retrieves saved city records from Supabase.

Records are ordered by creation date.

### POST /api/saved-locations

Creates a new saved city record.

Example JSON request:

```json
{
    "location_name": "Baltimore",
    "latitude": 39.2904,
    "longitude": -76.6122
}
```

The server validates the city name and coordinates.

Duplicate locations are rejected.

Unsupported cities are rejected.

### HTTP Status Codes

| Code | Meaning |
| --- | --- |
| 200 | Successful request |
| 201 | Location created |
| 400 | Invalid input or unsupported city |
| 404 | API endpoint not found |
| 409 | Location already saved |
| 413 | Request body too large |
| 500 | Internal server or database error |
| 502 | External API request failed |
| 503 | Database credentials unavailable |

## 11. Frontend Functionality

### Leaflet.js

Leaflet.js provides interactive geographic visualization.

Map colors include:

- Red: Earthquakes
- Blue: Weather alerts
- Orange: Natural events
- Green: Saved locations

Users can zoom, navigate, and select markers to view
information about individual events.

### Chart.js

Chart.js displays a bar chart comparing the number of
records retrieved from each disaster data source.

These counts should not be interpreted as measurements
of disaster severity because the data providers use
different reporting periods and geographic coverage.

### Search and Filtering

The dashboard allows users to search loaded disaster
records and filter them by event category.

### Saved Locations

Users can select predefined cities and save them
to the Supabase database.

Saved cities can be selected to navigate the map
to their geographic coordinates.

## 12. Security

The application implements the following security measures:

- Server-side environment variables.
- Supabase Row Level Security.
- Database-level duplicate prevention.
- Database-level supported city restrictions.
- Server-side city and coordinate validation.
- HTTP security headers.
- JSON request body size limitations.
- External API request timeouts.
- Private credentials excluded from GitHub.

The backend rejects duplicate cities with HTTP 409.

Unsupported locations are rejected with HTTP 400.

Server-side rate limiting and individual user
authentication are not currently implemented.

## 13. Testing

Manual functionality testing was performed during
local development and deployment.

| Test | Result |
| --- | --- |
| Node.js server startup | Passed |
| Server health endpoint | Passed |
| USGS API | Passed |
| National Weather Service API | Passed |
| NASA EONET API | Passed |
| Supabase GET endpoint | Passed |
| Supabase POST endpoint | Passed |
| Leaflet.js map | Passed |
| Interactive event popups | Passed |
| Chart.js statistics | Passed |
| Duplicate city rejection | Passed |
| Unsupported city rejection | Passed |
| GitHub repository upload | Passed |
| Vercel deployment | Passed |
| Production website loads | Passed |
| Production interactive map | Passed |
| Production database functionality | Passed, developer confirmed |

CrisisWatch was successfully tested using Google Chrome
and Microsoft Edge. The navigation, dashboard,
interactive map, statistical charts, search functionality,
and database integration worked correctly in both browsers.

Additional testing on Firefox, Safari, iOS, and Android
has not been completed. Automated testing has not been
implemented.

## 14. Deployment

CrisisWatch is deployed using Vercel.

Production URL:

https://crisis-watch-kappa.vercel.app/

Deployment configuration:

- Git Provider: GitHub
- Repository: aaJurado/CrisisWatch
- Production Branch: main
- Application Preset: Express
- Root Directory: ./
- Hosting Plan: Hobby

The deployment uses the vercel.json configuration
included in the repository.

The following environment variables are configured
through Vercel:

- SUPABASE_URL
- SUPABASE_SECRET_KEY

These credentials are not included in the public
repository.

### Updating the Deployed Application

After making changes locally, stage and commit the
modified files using Git.

```bash
git add .
git commit -m "Update CrisisWatch application"
git push origin main
```

Vercel can automatically deploy updates pushed to
the connected production branch.

Always verify that sensitive files are excluded
before committing or pushing changes.

## 15. Known Limitations and Bugs

- Third-party APIs may occasionally be unavailable.
- Some events do not include usable map coordinates.
- Large numbers of natural events may affect map performance.
- Some map markers may overlap.
- Data sources use different reporting periods.
- Saved locations are shared between visitors.
- Individual authentication is not implemented.
- Server-side rate limiting is not implemented.
- Automated testing is not implemented.
- Full browser compatibility has not been verified.

## 16. Future Development Roadmap

- Add individual user accounts.
- Add personal saved locations.
- Implement marker clustering.
- Improve geographic searching.
- Add date-range filters.
- Introduce API caching.
- Implement rate limiting.
- Integrate additional disaster data sources.
- Improve accessibility.
- Add automated tests.

## 17. Design Decisions

Node.js and Express were selected to provide a lightweight
backend capable of handling REST API requests.

Supabase was selected to provide a hosted PostgreSQL database.

Leaflet.js was selected because geographic visualization
is important for understanding disaster locations.

Chart.js was selected to make statistical information
easier to understand.

Responsive CSS and consistent navigation were used
to improve the overall user experience.

Vercel was selected to provide public application hosting
and integration with GitHub.

## 18. Project Management

CrisisWatch was developed as an individual project
using an incremental development approach.

Development stages included:

1. Project planning.
2. Development environment setup.
3. Backend development.
4. External API integration.
5. Database integration.
6. Frontend development.
7. Interactive map and chart development.
8. Functionality testing.
9. Security improvements.
10. Documentation.
11. GitHub repository configuration.
12. Vercel deployment.
13. Production testing.

Testing individual components before integration
helped identify and resolve development errors.

## 19. Conclusion

CrisisWatch demonstrates full-stack web development
through the integration of external APIs, a hosted
database, responsive frontend design, interactive maps,
statistical visualization, and public deployment.

## Disclaimer

CrisisWatch is an educational project developed for INST 377.

It is not an official emergency warning, prediction,
or response service.

Users should always verify information with official
government agencies and follow instructions from
local emergency authorities.
## API Testing Documentation

[View API Testing Documentation](docs/APITesting.md)
