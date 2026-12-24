# 🌍 Realtime Tracker App

**Real-time location sharing on an interactive map**

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=flat-square&logo=socketdotio&logoColor=white)](https://socket.io/)
[![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white)](https://leafletjs.com/)
[![OpenStreetMap](https://img.shields.io/badge/OpenStreetMap-7EBC6F?style=flat-square&logo=openstreetmap&logoColor=white)](https://www.openstreetmap.org/)

------------------------------------------------------------------------

## Project Overview

Realtime Tracker App is a browser-based location-sharing application
that allows multiple connected users to view one another's live
positions on a shared, interactive map.

The application combines the browser **Geolocation API** with
**Socket.IO** to transmit location updates in real time. Each connected
user is displayed with a distinct map marker, while an active-user panel
provides a quick view of connected participants and their latest
coordinates.

## Key Features

-   **Live location sharing** --- shares the user's current GPS
    coordinates.
-   **Multi-user tracking** --- displays connected users on one
    interactive map.
-   **Distinct map markers** --- assigns a different marker color to
    each connection.
-   **Real-time synchronization** --- updates marker positions using
    Socket.IO.
-   **User identification** --- prompts for a display name and retains
    it for the browser session.
-   **Active user count** --- displays the number of connected clients.
-   **Active user panel** --- lists connected users and their latest
    coordinates.
-   **Location permission handling** --- handles denied, unavailable,
    and timed-out location requests.
-   **Disconnect handling** --- removes a user's marker when their
    connection ends.

## Technology Stack

  Technology                Role
  ------------------------- ----------------------------------------
  Node.js                   JavaScript runtime
  Express.js                Web server
  Socket.IO                 Real-time, bidirectional communication
  EJS                       Server-side page rendering
  Leaflet.js                Interactive map rendering
  OpenStreetMap             Map tile provider
  HTML, CSS, JavaScript     Frontend
  Browser Geolocation API   Device location access

## Project Structure

``` text
Realtime-Tracker-App/
├── app.js                  # Express server and Socket.IO events
├── package.json            # Dependencies and npm scripts
├── package-lock.json
├── views/
│   └── index.ejs           # Main application page
└── public/
    ├── css/
    │   └── style.css       # Application styling
    └── js/
        └── script.js       # Map, geolocation and socket logic
```

## Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/) and npm
-   A modern web browser
-   Location permission enabled for the application

### Installation

**1. Clone the repository**

``` bash
git clone https://github.com/prajwalk990/Realtime-Tracker-App.git
```

**2. Move into the project directory**

``` bash
cd Realtime-Tracker-App
```

**3. Install dependencies**

``` bash
npm install
```

**4. Start the development server**

``` bash
npm start
```

The server listens on port `3000`. Open the application at:

**http://localhost:3000**

> The `npm start` script runs `nodemon app.js`. If Nodemon is
> unavailable, run `npx nodemon app.js`.

## How to Use

1.  Start the server.
2.  Open `http://localhost:3000` in your browser.
3.  Enter a display name when prompted.
4.  Select **Allow location** and grant the browser permission.
5.  Your current position appears on the map.
6.  Open the application in another browser or device connected to the
    same server to view multiple users.
7.  Select the **Users** counter to see connected users and their
    coordinates.
8.  When a user disconnects, their marker is removed from the map.

## System Workflow

``` text
Browser
   │
   ├── Requests location permission
   │
   ▼
Geolocation API
   │
   ├── Reads latitude and longitude
   │
   ▼
Socket.IO Client
   │
   ├── Emits "send-location"
   │
   ▼
Node.js + Express + Socket.IO Server
   │
   ├── Stores latest locations in memory
   ├── Broadcasts "receive-location"
   │
   ▼
Connected Browser Clients
   │
   └── Update Leaflet markers and active-user list
```

### Socket.IO Events

  ------------------------------------------------------------------------
  Event                    Direction               Purpose
  ------------------------ ----------------------- -----------------------
  `connection`             Client → Server         Handles a new client
                                                   connection

  `send-location`          Client → Server         Sends coordinates and
                                                   display name

  `receive-location`       Server → Clients        Broadcasts location
                                                   updates

  `request-active-users`   Client → Server         Requests locations
                                                   already known to the
                                                   server

  `user-count`             Server → Clients        Updates the
                                                   connected-client count

  `user-disconnected`      Server → Clients        Notifies clients to
                                                   remove a disconnected
                                                   user's marker
  ------------------------------------------------------------------------

## Requirements and Notes

-   Browser geolocation generally requires a secure context: **HTTPS or
    localhost**.
-   Internet access is needed to load OpenStreetMap tiles and connect
    clients to a remotely hosted server.
-   Each user must keep an active connection to share live location.
-   Users must explicitly grant browser location permission.

## Current Limitations

-   **In-memory location storage:** Active locations are held in a
    server-side JavaScript `Map` and are lost when the server restarts.
-   **No persistent accounts:** The current implementation does not
    include database-backed user accounts.
-   **Session-based tracking:** The application tracks connected
    sessions; it is not a permanent background tracking service.
-   **Deployment security:** A public deployment should use HTTPS and
    suitable access controls before real location data is shared.

## Potential Improvements

-   User authentication and private tracking rooms
-   Database integration for persistent user and location data
-   Location history and route visualization
-   Shareable room links and QR codes
-   Controls to pause or resume location sharing
-   Enhanced mobile interface
-   Production deployment with HTTPS and access controls

## Author

**Prajwal Kumbhar**

-   GitHub: [@prajwalk990](https://github.com/prajwalk990)
-   Repository:
    [Realtime-Tracker-App](https://github.com/prajwalk990/Realtime-Tracker-App)

------------------------------------------------------------------------

If you find this project useful, consider giving the repository a ⭐.
