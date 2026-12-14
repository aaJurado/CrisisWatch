
# CrisisWatch API Testing

## Project Information

- Project Name: CrisisWatch
- Developer: Axel Jurado
- Course: INST 377
- Semester: Fall 2026
- Project Type: Individual Final Project

## 1. Project Description

CrisisWatch is a disaster intelligence and emergency
resource dashboard that provides users with access to
earthquake observations, weather alerts, wildfires,
and other natural events.

The application retrieves information from three external
government data sources and uses a Supabase PostgreSQL
database to store saved city locations.

## 2. Testing Environment

The APIs were manually tested using Google Chrome
and the curl command-line tool during development.

Local server:

http://localhost:3000

Production server:

https://crisis-watch-kappa.vercel.app/

## 3. API 1: USGS Earthquake API

### External API URL

https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson

### Request Method

GET

### Backend Endpoint

/api/earthquakes

### Authentication

No API key is required.

### Purpose

This API retrieves earthquake observations recorded
during the previous 24 hours.

The application uses this information to display
earthquake locations on the interactive map and
calculate earthquake statistics.

### Data Retrieved

- Earthquake magnitude
- Geographic location
- Latitude and longitude
- Event timestamp
- Earthquake depth
- Event identification number

### Test Results

The backend successfully retrieved earthquake data
in GeoJSON format.

The earthquake records were displayed on the dashboard,
interactive map, and statistics chart.

Result: Passed

## 4. API 2: National Weather Service API

### External API URL

https://api.weather.gov/alerts/active

### Request Method

GET

### Backend Endpoint

/api/weather-alerts

### Authentication

No API key is required.

The backend includes a User-Agent header when
communicating with the National Weather Service.

### Purpose

This API retrieves active weather alerts within
the United States.

### Data Retrieved

- Weather event name
- Alert description
- Severity
- Affected geographic area
- Effective date
- Expiration date
- Geographic information when available

### Test Results

The backend successfully retrieved weather alert
records in JSON format.

The dashboard displayed the retrieved information
and weather alert statistics.

Weather alerts containing usable geographic
information were displayed on the interactive map.

Result: Passed

## 5. API 3: NASA EONET API

### External API URL

https://eonet.gsfc.nasa.gov/api/v3/events?status=open

### Request Method

GET

### Backend Endpoint

/api/natural-events

### Authentication

No API key is required for this endpoint.

### Purpose

NASA EONET provides information about natural
events occurring around the world.

The application uses this API to display information
about wildfires, severe storms, volcanic activity,
and other natural events.

### Data Retrieved

- Event identification number
- Event title
- Event description
- Event category
- Geographic coordinates
- Observation date
- Original data sources

### Test Results

The backend successfully retrieved natural event
records from NASA EONET.

The records were displayed on the interactive map,
event list, and disaster statistics chart.

Result: Passed

## 6. API 4: Retrieve Saved Locations

### Backend Endpoint

/api/saved-locations

### Request Method

GET

### Data Source

Supabase PostgreSQL Database

### Purpose

This endpoint retrieves previously saved city
locations from the saved_locations database table.

### Example Response

    [
        {
            "id": 1,
            "location_name": "Washington DC",
            "latitude": 38.9072,
            "longitude": -77.0369
        }
    ]

### Test Results

The backend successfully retrieved previously
saved locations from Supabase.

The locations appeared on the dashboard and
remained available after refreshing the page.

Result: Passed

## 7. API 5: Save a Location

### Backend Endpoint

/api/saved-locations

### Request Method

POST

### Data Source

Supabase PostgreSQL Database

### Purpose

This endpoint allows users to save supported
city locations to the database.

### Example Request Body

    {
        "location_name": "New York",
        "latitude": 40.7128,
        "longitude": -74.0060
    }

### Expected HTTP Status

201 Created

### Test Results

Washington DC, Baltimore, and New York were
successfully saved to the Supabase database
during development.

Saved locations were retrieved and displayed
through the frontend.

Result: Passed

## 8. API 6: Server Health

### Backend Endpoint

/api/health

### Request Method

GET

### Purpose

This endpoint verifies that the Express server
is running and responding to requests.

### Response

    {
        "application": "CrisisWatch",
        "status": "Server is running"
    }

### Test Results

The server returned the expected JSON response.

Result: Passed

## 9. Security Testing

### Duplicate Location Test

A POST request was submitted for Baltimore,
which was already stored in the database.

Expected HTTP Status:

409 Conflict

Observed response:

    {
        "error": "Baltimore is already saved"
    }

Result: Passed

### Unsupported Location Test

A POST request was submitted for London,
which is not included in the supported cities.

Expected HTTP Status:

400 Bad Request

Observed response:

    {
        "error": "This city is not supported by CrisisWatch"
    }

Result: Passed

## 10. API Testing Summary

| API | Method | Result |
| --- | --- | --- |
| USGS Earthquake API | GET | Passed |
| National Weather Service API | GET | Passed |
| NASA EONET API | GET | Passed |
| Retrieve Saved Locations | GET | Passed |
| Save a Location | POST | Passed |
| Server Health | GET | Passed |
| Duplicate Location Rejection | POST | Passed |
| Unsupported Location Rejection | POST | Passed |

## 11. Frontend Integration

The CrisisWatch frontend communicates with
the Express backend using the JavaScript Fetch API.

The frontend uses the following endpoints:

- GET /api/earthquakes
- GET /api/weather-alerts
- GET /api/natural-events
- GET /api/saved-locations
- POST /api/saved-locations

The frontend does not communicate directly
with the Supabase database.

Sensitive database credentials are stored
as server-side environment variables.

## 12. Known Limitations

- External APIs may occasionally be unavailable.
- Some events do not contain geographic coordinates.
- Natural event records may cover different periods.
- Large datasets may affect dashboard performance.
- Server-side rate limiting is not implemented.
- Automated API testing has not been implemented.

## 13. Project Scope Change

The original API Testing Deliverable focused
on a proposed Pokemon information website
using PokeAPI.

The final project was changed to CrisisWatch,
a disaster intelligence dashboard.

This document records the API testing performed
for the final CrisisWatch implementation.

## 14. Conclusion

Manual testing confirmed that CrisisWatch can
retrieve information from three external APIs,
retrieve records from Supabase, and write new
records to the database.

The APIs were successfully integrated into
the frontend using the Fetch API.

The application was also successfully deployed
to Vercel, where the developer confirmed
that the website and database functionality work.
