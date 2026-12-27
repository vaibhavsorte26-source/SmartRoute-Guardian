
import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Polyline,
  CircleMarker,
  Popup,
  useMap
} from "react-leaflet";
import { Search, Navigation, MapPin, Clock, Route, LoaderCircle } from "lucide-react";
import "leaflet/dist/leaflet.css";

function FitRoute({ points }) {
  const map = useMap();

  if (points.length === 2) {
    map.fitBounds(points, { padding: [45, 45] });
  }

  return null;
}

export default function RoutePlanner() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [route, setRoute] = useState([]);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function findPlace(place) {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(place)}`
    );
    const data = await response.json();

    if (!data.length) {
      throw new Error(`Location not found: ${place}`);
    }

    return [
      Number(data[0].lat),
      Number(data[0].lon)
    ];
  }

  async function calculateRoute() {
    if (!origin.trim() || !destination.trim()) {
      setError("Please enter both starting point and destination.");
      return;
    }

    setLoading(true);
    setError("");
    setRoute([]);
    setDetails(null);

    try {
      const start = await findPlace(origin);
      const end = await findPlace(destination);

      const url =
        `https://router.project-osrm.org/route/v1/driving/` +
        `${start[1]},${start[0]};${end[1]},${end[0]}` +
        `?overview=full&geometries=geojson`;

      const response = await fetch(url);
      const data = await response.json();

      if (!data.routes?.length) {
        throw new Error("No driving route found for these locations.");
      }

      const selected = data.routes[0];

      const coordinates = selected.geometry.coordinates.map(
        ([lng, lat]) => [lat, lng]
      );

      setRoute(coordinates);

      setDetails({
        distance: (selected.distance / 1000).toFixed(1),
        duration: Math.round(selected.duration / 60)
      });
    } catch (err) {
      setError(err.message || "Unable to calculate route. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="route-page">
      <div className="route-heading">
        <div>
          <span className="section-tag">INTELLIGENT NAVIGATION</span>
          <h1>Plan your journey</h1>
          <p>Explore routes and make informed travel decisions.</p>
        </div>
        <div className="route-heading-icon"><Navigation /></div>
      </div>

      <div className="route-search panel">
        <div className="route-fields">
          <div>
            <label>STARTING LOCATION</label>
            <div className="location-input">
              <MapPin size={18}/>
              <input
                value={origin}
                onChange={e => setOrigin(e.target.value)}
                placeholder="e.g. Pune"
              />
            </div>
          </div>

          <div>
            <label>DESTINATION</label>
            <div className="location-input">
              <Search size={18}/>
              <input
                value={destination}
                onChange={e => setDestination(e.target.value)}
                placeholder="e.g. Mumbai"
              />
            </div>
          </div>

          <button
            className="primary-btn route-button"
            onClick={calculateRoute}
            disabled={loading}
          >
            {loading ? <LoaderCircle size={17}/> : <Route size={17}/>}
            {loading ? "Finding route..." : "Find Route"}
          </button>
        </div>

        {error && <p className="route-error">{error}</p>}

        {details && (
          <div className="route-results">
            <div>
              <span>Distance</span>
              <strong>{details.distance} km</strong>
            </div>
            <div>
              <span>Estimated duration</span>
              <strong>{details.duration} min</strong>
            </div>
            <div>
              <span>Route status</span>
              <strong className="route-found">Route found</strong>
            </div>
          </div>
        )}
      </div>

      <div className="route-map-wrap">
        <MapContainer
          center={[18.5204, 73.8567]}
          zoom={11}
          scrollWheelZoom={true}
          className="route-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {route.length === 2 && (
            <FitRoute points={route}/>
          )}

          {route.length > 0 && (
            <>
              <Polyline
                positions={route}
                pathOptions={{
                  color: "#3989ff",
                  weight: 6,
                  opacity: 0.9
                }}
              />
              <CircleMarker
                center={route[0]}
                radius={9}
                pathOptions={{
                  color: "#ffffff",
                  fillColor: "#22c58b",
                  fillOpacity: 1
                }}
              >
                <Popup>Starting location</Popup>
              </CircleMarker>
              <CircleMarker
                center={route[route.length - 1]}
                radius={9}
                pathOptions={{
                  color: "#ffffff",
                  fillColor: "#ef5265",
                  fillOpacity: 1
                }}
              >
                <Popup>Destination</Popup>
              </CircleMarker>
            </>
          )}
        </MapContainer>
      </div>

      <p className="route-disclaimer">
        <MapPin size={14}/>
        Route information is provided by OpenStreetMap and OSRM.
        Estimated duration is not live traffic information.
      </p>
    </div>
  );
}
