const socket = io();

const savedName = sessionStorage.getItem("tracker-name");
const enteredName = savedName || window.prompt("Enter your name:");
const userName = (enteredName && enteredName.trim()) || "Anonymous";
sessionStorage.setItem("tracker-name", userName);

const map = L.map("map").setView([0,0], 12);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  {attribution:'Prajwal Kumbhar'}
).addTo(map);

const markers = {};
const users = {};
let initialViewPending = true;
let initialViewTimer;
let userMovedMap = false;
let suppressProgrammaticView = false;
let userPanelCloseTimer;

map.on("dragstart zoomstart", () => {
  if (suppressProgrammaticView) return;
  userMovedMap = true;
  initialViewPending = false;
  if (initialViewTimer) clearTimeout(initialViewTimer);
});

function setMapView(view, zoom, options = {}) {
  suppressProgrammaticView = true;
  map.setView(view, zoom, options);
  suppressProgrammaticView = false;
}

function fitMapBounds(bounds, options = {}) {
  suppressProgrammaticView = true;
  map.fitBounds(bounds, options);
  suppressProgrammaticView = false;
}

function scheduleInitialView() {
  if (!initialViewPending || userMovedMap) return;
  if (initialViewTimer) clearTimeout(initialViewTimer);

  initialViewTimer = setTimeout(() => {
    if (!initialViewPending || userMovedMap) return;
    const points = Object.values(markers).map((marker) => marker.getLatLng());
    if (points.length === 1) {
      setMapView(points[0], 15, { animate: false });
    } else if (points.length > 1) {
      fitMapBounds(L.latLngBounds(points), { padding: [50, 50], animate: false });
    }
    initialViewPending = false;
  }, 5000);
}

function markerIcon(color) {
  return L.divIcon({
    className: "tracked-marker",
    html: `<span style="background:${color || "#3388ff"}"></span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14]
  });
}

socket.on("receive-location", (data) => {
  const { id, latitude, longitude, name, color } = data;
  const displayName = name || "Anonymous";
  users[id] = { name: displayName, latitude, longitude, color };
  const isFirstMarker = Object.keys(markers).length === 0;

  if (markers[id]) {
    markers[id].setLatLng([latitude, longitude]);
  }
  else{
    markers[id] = L.marker([latitude, longitude], { icon: markerIcon(color) })
      .bindTooltip(displayName, { permanent: true, direction: "top", offset: [0, -18] })
      .bindPopup(`${displayName}<br>Lat: ${latitude}<br>Lng: ${longitude}`)
      .addTo(map);
  }
  if (isFirstMarker) setMapView([latitude, longitude], 15, { animate: false });
  markers[id].setPopupContent(`${displayName}<br>Lat: ${latitude}<br>Lng: ${longitude}`);
  updateUserPanel();
  scheduleInitialView();
});

socket.on("user-disconnected", (id) => {
  if (markers[id]) {
    map.removeLayer(markers[id]);
    delete markers[id];
  }
  delete users[id];
  updateUserPanel();
});

socket.on("user-count", (count) => {
  let badge = document.getElementById("user-count");
  if (!badge) {
    badge = document.createElement("button");
    badge.id = "user-count";
    badge.type = "button";
    badge.setAttribute("aria-expanded", "false");
    badge.addEventListener("click", () => {
      const panel = document.getElementById("user-panel") || updateUserPanel();
      const isOpen = panel.classList.toggle("open");
      badge.setAttribute("aria-expanded", String(isOpen));
      if (userPanelCloseTimer) clearTimeout(userPanelCloseTimer);
      if (isOpen) {
        userPanelCloseTimer = setTimeout(closeUserPanel, 5000);
      }
    });
    document.body.appendChild(badge);
  }
  badge.textContent = `Users: ${count}`;
  updateUserPanel();
});

function closeUserPanel() {
  const panel = document.getElementById("user-panel");
  const badge = document.getElementById("user-count");
  if (panel) panel.classList.remove("open");
  if (badge) badge.setAttribute("aria-expanded", "false");
  if (userPanelCloseTimer) clearTimeout(userPanelCloseTimer);
  userPanelCloseTimer = undefined;
}

function updateUserPanel() {
  let panel = document.getElementById("user-panel");
  if (!panel) {
    panel = document.createElement("div");
    panel.id = "user-panel";
    document.body.appendChild(panel);
  }

  const entries = Object.values(users);
  panel.innerHTML = entries.length
    ? entries.map((user) =>
        `<div class="user-list-item">
          <span class="user-color" style="background:${user.color || "#3388ff"}"></span>
          <span><strong>${escapeHtml(user.name)}</strong><br>
          Lat: ${Number(user.latitude).toFixed(6)}, Lng: ${Number(user.longitude).toFixed(6)}</span>
        </div>`
      ).join("")
    : '<div class="user-list-empty">No active locations</div>';
  return panel;
}

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function createLocationPermissionPrompt() {
  const panel = document.createElement("div");
  panel.id = "location-prompt";
  panel.innerHTML = `
    <strong>Location access is required</strong>
    <p>Allow location so your marker can be shared with connected users.</p>
    <button id="enable-location" type="button">Allow location</button>
  `;
  document.body.appendChild(panel);

  document.getElementById("enable-location").addEventListener("click", () => {
    startLocationSharing(panel);
  });
}

function startLocationSharing(panel) {
  if (!("geolocation" in navigator)) {
    panel.innerHTML = "<strong>Location is not supported by this browser.</strong>";
    return;
  }

  if (!window.isSecureContext) {
    panel.innerHTML = "<strong>Location access requires HTTPS or localhost.</strong><p>Open this app using an allowed secure address.</p>";
    return;
  }

  const button = document.getElementById("enable-location");
  if (button) button.disabled = true;

  navigator.geolocation.getCurrentPosition(
    (position) => {
      sendLocation(position);
      panel.remove();
      navigator.geolocation.watchPosition(sendLocation, handleLocationError, {
        enableHighAccuracy: true,
        maximumAge: 1000,
        timeout: 15000
      });
    },
    handleLocationError,
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
  );
}

function sendLocation(position) {
  const { latitude, longitude } = position.coords;
  socket.emit("send-location", { latitude, longitude, name: userName });
}

function handleLocationError(error) {
  const panel = document.getElementById("location-prompt");
  if (!panel) return;
  const messages = {
    1: "Location permission was denied. Enable it in your browser/site settings.",
    2: "Your location is unavailable. Check device location services.",
    3: "Location request timed out. Try again."
  };
  panel.innerHTML = `<strong>Unable to share location</strong><p>${messages[error.code] || error.message}</p><button id="enable-location" type="button">Try again</button>`;
  document.getElementById("enable-location").addEventListener("click", () => startLocationSharing(panel));
}

socket.on("connect", () => {
  socket.emit("request-active-users");
});

if (socket.connected) socket.emit("request-active-users");
createLocationPermissionPrompt();

