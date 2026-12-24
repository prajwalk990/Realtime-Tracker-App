[README (4).md](https://github.com/user-attachments/files/36817296/README.4.md)
::: {align="center"}
# 🌍 Realtime Tracker App

### Real-time location sharing on an interactive map

```{=html}
<p>
```
`<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">`{=html}
`<img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js">`{=html}
`<img src="https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white" alt="Socket.IO">`{=html}
`<img src="https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white" alt="Leaflet">`{=html}
`<img src="https://img.shields.io/badge/OpenStreetMap-7EBC6F?style=for-the-badge&logo=openstreetmap&logoColor=white" alt="OpenStreetMap">`{=html}
```{=html}
</p>
```
```{=html}
<p>
```
`<a href="https://github.com/prajwalk990/Realtime-Tracker-App">`{=html}Repository`</a>`{=html}
· `<a href="https://github.com/prajwalk990">`{=html}GitHub
Profile`</a>`{=html}
```{=html}
</p>
```
:::

------------------------------------------------------------------------

## Overview

**Realtime Tracker App** is a browser-based location-sharing application
that lets multiple connected users see each other's current positions on
a shared, interactive map.

It combines the browser's Geolocation API with **Socket.IO** to send
location updates to the server and broadcast them to connected clients.
Each user is represented by a distinct map marker, making it easy to
distinguish active participants.

## Features

  -----------------------------------------------------------------------
  Feature                             Description
  ----------------------------------- -----------------------------------
  Live location sharing               Sends the browser's current GPS
                                      coordinates to the server.

  Multi-user map                      Displays the latest locations of
                                      connected users together.

  Distinct markers                    Assigns a marker color to each
                                      socket connection.

  Real-time updates                   Updates marker positions through
                                      Socket.IO events.

  User names                          Lets users enter a display name,
                                      retained for the browser session.

  Active user count                   Shows how many clients are
                                      currently connected.

  Active user panel                   Lists connected users and their
                                      latest coordinates.

  Permission handling                 Handles denied, unavailable and
                                      timed-out location requests.

  Disconnect cleanup                  Removes a user's marker when their
                                      socket disconnects.
  -----------------------------------------------------------------------

## Technology Stack

  Layer                     Technologies
  ------------------------- ----------------------------
  Runtime                   Node.js
  Server                    Express.js
  Real-time communication   Socket.IO
  View engine               EJS
  Map rendering             Leaflet.js
  Map tiles                 OpenStreetMap
  Client-side APIs          JavaScript Geolocation API
  Styling                   HTML5, CSS3

## Application Structure

``` text
Realtime-Tracker-App/
├── app.js                  # Express server and Socket.IO events
├── package.json            # Dependencies and npm scripts
├── package-lock.json
├── views/
│   └── index.ejs           # Main application page
└── public/
    ├── css/
    │   └── style.css       # Map and interface styling
    └── js/
        └── script.js       # Geolocation, map and socket client logic
```

## Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/) (with npm)
-   A modern browser with Geolocation API support
-   Location permission enabled for the application

### 1. Clone the repository

``` bash
git clone https://github.com/prajwalk990/Realtime-Tracker-App.git
```

### 2. Open the project directory

``` bash
cd Realtime-Tracker-App
```

### 3. Install dependencies

``` bash
npm install
```

### 4. Run the application

``` bash
npm start
```

The server starts on port `3000`. Open:

``` text
http://localhost:3000
```

The npm start script runs `nodemon app.js`. If Nodemon is not available,
you can start the server with:

``` bash
npx nodemon app.js
```

## Using the Application

1.  Start the server using `npm start`.
2.  Open `http://localhost:3000` in your browser.
3.  Enter a display name when prompted.
4.  Select **Allow location** and grant the browser location permission.
5.  Your location appears as a marker on the map.
6.  Open the application in another browser or device connected to the
    same server to see multiple users.
7.  Select the **Users** counter to view active users and their
    coordinates.
8.  Close a browser session to see its marker removed from connected
    clients.

> **Location permission:** Browser geolocation generally works on
> `localhost` or a secure HTTPS origin. A device accessing the app over
> a plain HTTP LAN address may not be allowed to share its location.

## How It Works

``` text
User's Browser
     |
     | 1. Requests location permission
     v
Geolocation API
     |
     | 2. Sends latitude, longitude and name
     v
Socket.IO Client
     |
     | 3. send-location
     v
Express + Socket.IO Server
     |
     | 4. Stores latest location in memory
     | 5. Broadcasts receive-location
     v
Connected Clients
     |
     | 6. Updates Leaflet markers and user list
     v
Interactive OpenStreetMap
```

### Socket.IO Events

  ------------------------------------------------------------------------
  Event                    Direction               Purpose
  ------------------------ ----------------------- -----------------------
  `connection`             Client → Server         Handles a new socket
                                                   connection.

  `send-location`          Client → Server         Sends the user's
                                                   coordinates and display
                                                   name.

  `receive-location`       Server → Clients        Broadcasts a user's
                                                   latest location.

  `request-active-users`   Client → Server         Requests locations
                                                   already known by the
                                                   server.

  `user-count`             Server → Clients        Broadcasts the current
                                                   connected-client count.

  `user-disconnected`      Server → Clients        Notifies clients to
                                                   remove a disconnected
                                                   user's marker.
  ------------------------------------------------------------------------

## Important Notes & Limitations

-   **In-memory state:** Active locations are stored in a JavaScript
    `Map` on the server. They are not persisted in a database and are
    lost when the server restarts.
-   **Connected sessions:** This is a live session-based tracker, not a
    background or permanent tracking service.
-   **Secure context:** Browser location access generally requires HTTPS
    or localhost.
-   **Network access:** OpenStreetMap tiles and remote client
    connections require network connectivity.
-   **Privacy:** Users must grant location permission. Only share access
    with people you trust.

## Potential Enhancements

-   Authentication and private tracking rooms
-   Database-backed user and location management
-   Route history and movement playback
-   Shareable room links and QR codes
-   Pause/resume location sharing controls
-   Improved mobile interface
-   Production deployment with HTTPS and access controls

## Author

**Prajwal Kumbhar**

-   GitHub: [@prajwalk990](https://github.com/prajwalk990)
-   Project repository:
    [Realtime-Tracker-App](https://github.com/prajwalk990/Realtime-Tracker-App)

------------------------------------------------------------------------

::: {align="center"}
**If you find this project useful, consider giving it a ⭐ on GitHub.**
:::
