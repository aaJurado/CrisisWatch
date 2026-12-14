
# CrisisWatch

## Disaster Intelligence & Emergency Resource Dashboard

**Developer:** Axel Jurado  
**Course:** INST 377  
**Semester:** Fall 2026  

## Project Description

CrisisWatch is a full-stack web application designed to help users
access and explore natural disaster information in one centralized
platform. The application retrieves information about earthquakes,
weather alerts, wildfires, and other natural events from multiple
public data sources.

Users can explore an interactive map, view disaster statistics,
search and filter events, and save city locations for future visits.

The purpose of CrisisWatch is to make disaster information easier
to access and understand without requiring users to navigate
multiple websites.

## Application Features

- Interactive disaster map using Leaflet.js.
- Disaster statistics using Chart.js.
- Recent earthquake data from USGS.
- Active weather alerts from the National Weather Service.
- Natural event information from NASA EONET.
- Search and disaster category filtering.
- Saved locations stored in a Supabase database.
- Responsive website design.
- Emergency preparedness resources.
- Backend REST API integration.

## Application Pages

| Page | Description |
| --- | --- |
| Home | Introduces CrisisWatch and its main features. |
| About | Explains the project, technologies, and data sources. |
| Dashboard | Provides interactive maps, charts, filters, and saved locations. |
| Help | Provides instructions, FAQs, and emergency resources. |

## Target Browsers

CrisisWatch is designed for modern desktop and mobile browsers.

### Desktop Browsers

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Safari

### Mobile Browsers

- Safari on iOS
- Google Chrome on Android

The application uses responsive CSS to accommodate different screen
sizes. JavaScript and an internet connection are required for the
interactive dashboard.

Local testing has been performed using Google Chrome.
Additional browser compatibility testing is planned.

## External Data Sources

- [USGS Earthquake API](https://earthquake.usgs.gov/)
- [National Weather Service API](https://www.weather.gov/)
- [NASA EONET API](https://eonet.gsfc.nasa.gov/)
- [OpenStreetMap](https://www.openstreetmap.org/)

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

## Developer Manual

For additional technical documentation, see the
[Developer Manual](docs/DeveloperManual.md).

---

# Developer Manual

## 1. System Architecture

CrisisWatch follows a client-server architecture.

The frontend is responsible for displaying information and
handling user interactions. The Node.js and Express backend
processes API requests and communicates with external data
providers and the Supabase database.

The frontend uses Fetch API requests to communicate with
the backend. Sensitive database credentials are stored
on the server using environment variables.

The general application architecture is:

    User Browser
         |
         | Fetch API
         |
    Node.js / Express Server
         |
         |---------------- USGS API
         |---------------- NWS API
         |---------------- NASA EONET API
         |---------------- Supabase Database

Leaflet.js displays geographic information, while Chart.js
visualizes the number of records returned by each data source.

## 2. Installation Requirements

Before installing CrisisWatch, developers should have:

- Node.js
- npm
- Git
- A code editor such as Visual Studio Code
- A Supabase account and project
- An internet connection

The application was developed locally using Node.js v26.15.0.

## 3. Installing the Application

Clone the CrisisWatch GitHub repository and open the project
directory in Visual Studio Code.

Install the required dependencies:

```bash
npm install
```

The main dependencies are:

- express
- @supabase/supabase-js
- dotenv

Leaflet.js and Chart.js are loaded through CDN links
in the dashboard HTML file.

## 4. Environment Variables

Create a file named `.env` in the main project directory.

Add the following environment variables:

```env
SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
SUPABASE_SECRET_KEY=YOUR_SUPABASE_SECRET_KEY
```

Replace the placeholder values with the credentials from
your own Supabase project.

The `.env` file must not be committed to GitHub or placed
inside the public directory.

## 5. Database Configuration

CrisisWatch uses a Supabase PostgreSQL database.

The main database table is named `saved_locations`.

| Column | Data Type | Description |
| --- | --- | --- |
| id | BIGINT | Unique record identifier |
| location_name | TEXT | Name of the saved location |
| latitude | DOUBLE PRECISION | Geographic latitude |
| longitude | DOUBLE PRECISION | Geographic longitude |
| created_at | TIMESTAMPTZ | Record creation timestamp |

Row Level Security is enabled on the table.

Database access is handled through the backend using
server-side credentials rather than exposing secret
credentials to the frontend.

Saved locations are currently shared between visitors.

## 6. Running the Application

Start the Node.js server:

```bash
npm start
```

Open the application in a web browser:

    http://localhost:3000

For development mode with automatic server restarting:

```bash
npm run dev
```

To stop the server, press Ctrl+C in the terminal.

The application should be accessed through the Node.js
server rather than a separate Live Server extension.

## 7. Server API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | / | Displays the homepage |
| GET | /api/health | Checks server status |
| GET | /api/earthquakes | Retrieves earthquake data from USGS |
| GET | /api/weather-alerts | Retrieves active NWS weather alerts |
| GET | /api/natural-events | Retrieves open NASA EONET events |
| GET | /api/saved-locations | Retrieves saved locations from Supabase |
| POST | /api/saved-locations | Inserts a new location into Supabase |

### GET /api/saved-locations

Retrieves up to 100 saved locations from the database,
ordered by creation date.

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

### POST /api/saved-locations

Creates a new saved location in the database.

The request must contain a location name, latitude,
and longitude.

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

The backend validates location names and geographic
coordinate ranges before inserting records.

### API Response Status Codes

| Status Code | Meaning |
| --- | --- |
| 200 | Successful GET request |
| 201 | Location successfully created |
| 400 | Invalid user input |
| 500 | Database or server error |
| 502 | External API request failed |
| 503 | Database credentials unavailable |

## 8. Project Structure

```text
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
├── .env
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
├── README.md
└── vercel.json
```

The `.env` file exists only in the local development
environment and is excluded from the public repository.

## 9. Testing

CrisisWatch currently uses manual functionality testing.
An automated testing suite has not yet been implemented.

To test the application, start the server using:

```bash
npm start
```

### Backend Testing

Open the following URLs in a browser:

- http://localhost:3000/api/health
- http://localhost:3000/api/earthquakes
- http://localhost:3000/api/weather-alerts
- http://localhost:3000/api/natural-events
- http://localhost:3000/api/saved-locations

Verify that the endpoints return valid JSON responses.

The POST endpoint can be tested using the saved locations
form on the dashboard.

### Frontend Testing

- Verify navigation between all four pages.
- Verify that disaster statistics are displayed.
- Verify that the interactive map loads.
- Select disaster markers and check the event popups.
- Verify that Chart.js displays disaster statistics.
- Test the search and category filters.
- Test the Reset Filters button.
- Test the Refresh Data button.
- Save a city using the saved locations form.
- Refresh the browser and verify that the location remains saved.
- Test the View on Map functionality.

The external APIs, interactive map, chart, and database
read and write operations have been successfully
demonstrated during local development.

## 10. Design and Technology Decisions

Node.js and Express were selected to provide a lightweight
backend capable of handling REST API requests.

Supabase was selected because it provides a hosted
PostgreSQL database and simplifies database integration.

Leaflet.js was selected because geographic visualization
is important when displaying natural disaster information.

Chart.js was selected to present statistical information
in a format that is easier to interpret.

Responsive CSS and consistent navigation were implemented
to improve usability across different screen sizes.

GitHub is used for source code management, and Vercel
is the intended hosting platform.

## 11. Project Management

CrisisWatch was developed as an individual project.

Development was divided into several stages:

1. Project planning and requirements analysis.
2. Development environment setup.
3. Backend server development.
4. External API integration.
5. Supabase database integration.
6. Frontend design and development.
7. Interactive map and chart implementation.
8. Functionality testing.
9. Technical documentation.
10. Deployment.

An incremental development approach was used to test
individual components before integrating additional
functionality.

## 12. Known Limitations

- External API availability depends on third-party services.
- Some disaster records do not contain usable coordinates.
- Large numbers of natural events may reduce map readability
  and performance.
- Data providers have different reporting periods and
  geographic coverage.
- Saved locations are shared between visitors.
- Location saving is limited to predefined cities
  in the frontend.
- The public database write endpoint requires additional
  abuse protection before deployment.
- Individual user authentication is not implemented.
- Automated testing has not yet been implemented.
- Full cross-browser compatibility testing is pending.

## 13. Future Development Roadmap

Future improvements may include:

- Individual user accounts and authentication.
- Personal saved locations.
- Additional disaster data providers.
- Map marker clustering.
- Geographic location search.
- Custom date-range filtering.
- Improved mobile accessibility.
- API caching and performance optimization.
- Server-side rate limiting.
- Automated software testing.
- Improved error reporting and monitoring.

## 14. Deployment

CrisisWatch is intended to be deployed using Vercel.

The GitHub repository must contain the application source
code, documentation, package configuration, and
`vercel.json`.

The Supabase environment variables must be configured
separately in the Vercel project settings.

After deployment, developers should verify all website
pages, external API endpoints, and database functionality
using the public deployment URL.

## Disclaimer

CrisisWatch is an educational project created for INST 377.
It is not an official emergency warning or response service.

Users should always verify information with official
government agencies and follow instructions from
local emergency authorities.
