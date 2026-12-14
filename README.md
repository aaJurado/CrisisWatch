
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

Google Chrome was used during development and production testing.
Full compatibility across all target browsers has not been verified.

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
