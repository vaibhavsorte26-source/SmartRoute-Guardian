
import { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Polyline,
  Marker,
  Popup,
  useMap
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

function MapUpdater({ points }) {
  const map = useMap();

  useEffect(() => {
    if (points.length === 2) {
      map.fitBounds(points, { padding: [40, 40] });
    }
  }, [points, map]);

  return null;
}

export default function RoutePlanner() {
  const [origin, setOrigin] = useState("Mumbai");
  const [destination, setDestination] = useState("Pune");
  const [route, setRoute] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function getCoordinates(place) {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(place)}`
    );

    if (!response.ok) {
      throw new Error("Location search failed. Please try again.");
    }

    const data = await response.json();

    if (!data.length) {
      throw new Error(`Could not find "${place}". Try another location.`);
    }

    return {
      lat: Number(data[0].lat),
      lon: Number(data[0].lon),
      name: data[0].display_name
    };
  }

  async function findRoute() {
    if (!origin.trim() || !destination.trim()) {
      setError("Please enter both starting point and destination.");
      return;
    }

    setLoading(true);
    setError("");
    setRoute(null);

    try {
      const start = await getCoordinates(origin);
      const end = await getCoordinates(destination);

      const response = await fetch(
        `https://router.project-osrm.org/route/v1/driving/${start.lon},${start.lat};${end.lon},${end.lat}?overview=full&geometries=geojson`
      );

      if (!response.ok) {
        throw new Error("Route service is currently unavailable.");
      }

      const data = await response.json();

      if (!data.routes || !data.routes.length) {
        throw new Error("No driving route found between these locations.");
      }

      const selectedRoute = data.routes[0];

      setRoute({
        coordinates: selectedRoute.geometry.coordinates.map(
          ([lon, lat]) => [lat, lon]
        ),
        points: [
          [start.lat, start.lon],
          [end.lat, end.lon]
        ],
        distance: (selectedRoute.distance / 1000).toFixed(1),
        duration: Math.round(selectedRoute.duration / 60),
        startName: start.name,
        endName: end.name
      });

    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ color: "#eaf1ff", width: "100%" }}>
      <div style={{ marginBottom: "25px" }}>
        <p style={{ color: "#4c9cff", fontSize: "12px", fontWeight: "700" }}>
          SMART NAVIGATION
        </p>

        <h1 style={{ fontSize: "28px", margin: "8px 0" }}>
          Plan Your Journey
        </h1>

        <p style={{ color: "#9baac5" }}>
          Find a driving route between your locations.
        </p>
      </div>

      <div style={{
        background: "#111d33",
        border: "1px solid #263753",
        borderRadius: "16px",
        padding: "22px",
        marginBottom: "22px"
      }}>
        <label style={{ display: "block", marginBottom: "8px" }}>
          Starting Point
        </label>

        <input
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
          placeholder="Enter starting location"
          style={inputStyle}
        />

        <label style={{ display: "block", margin: "16px 0 8px" }}>
          Destination
        </label>

        <input
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="Enter destination"
          style={inputStyle}
        />

        <button
          onClick={findRoute}
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "20px",
            background: "#2878f0",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontWeight: "700",
            cursor: "pointer"
          }}
        >
          {loading ? "Finding Route..." : "Explore Routes"}
        </button>

        {error && (
          <p style={{ color: "#ff7777", marginTop: "14px" }}>
            {error}
          </p>
        )}
      </div>

      {route && (
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "20px"
        }}>
          <div style={resultStyle}>
            <small>Distance</small>
            <h2>{route.distance} km</h2>
          </div>

          <div style={resultStyle}>
            <small>Estimated driving time</small>
            <h2>
              {Math.floor(route.duration / 60)} hr {route.duration % 60} min
            </h2>
          </div>
        </div>
      )}

      <div style={{
        height: "420px",
        width: "100%",
        overflow: "hidden",
        borderRadius: "16px",
        border: "1px solid #263753"
      }}>
        <MapContainer
          center={[19.076, 72.8777]}
          zoom={7}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {route && (
            <>
              <MapUpdater points={route.points} />

              <Polyline
                positions={route.coordinates}
                pathOptions={{
                  color: "#2878f0",
                  weight: 5
                }}
              />

              <Marker position={route.points[0]}>
                <Popup>Starting Point</Popup>
              </Marker>

              <Marker position={route.points[1]}>
                <Popup>Destination</Popup>
              </Marker>
            </>
          )}
        </MapContainer>
      </div>

      <p style={{
        color: "#9baac5",
        fontSize: "12px",
        marginTop: "12px"
      }}>
        Route and duration are provided by OpenStreetMap and OSRM.
        Estimated duration is not live traffic information.
      </p>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "13px",
  background: "#0b1527",
  color: "white",
  border: "1px solid #354763",
  borderRadius: "9px",
  outline: "none",
  boxSizing: "border-box"
};

const resultStyle = {
  flex: "1 1 180px",
  background: "#111d33",
  border: "1px solid #263753",
  borderRadius: "12px",
  padding: "18px"
};
