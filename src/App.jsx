
import { useState } from "react";
import RoutePlanner from "./Routeplanner.jsx";
import AICompanion from "./AICompanion";

import {
  LayoutDashboard,
  Map,
  Shield,
  Users,
  AlertTriangle,
  History,
  Settings,
  Navigation,
  Search,
  MapPin,
  CloudRain,
  Activity,
  Menu,
  X,
  ArrowUpRight,
  ShieldCheck,
  Clock,
  MessageCircle
} from "lucide-react";

import "./index.css";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Plan Journey", icon: Map },
  { name: "AI Companion", icon: MessageCircle },
  { name: "Guardian Circle", icon: Users },
  { name: "Community Reports", icon: AlertTriangle },
  { name: "Emergency Center", icon: Shield },
  { name: "Travel History", icon: History },
  { name: "Settings", icon: Settings }
];

export default function App() {
  const [active, setActive] = useState("Dashboard");
  const [destination, setDestination] = useState("");
  const [origin, setOrigin] = useState("Current Location");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showSOS, setShowSOS] = useState(false);

  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className={`sidebar ${mobileMenu ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck />
          </div>

          <div>
            <h2>SmartRoute</h2>
            <span>GUARDIAN</span>
          </div>

          <button
            className="close-menu"
            onClick={() => setMobileMenu(false)}
          >
            <X />
          </button>
        </div>

        <p className="nav-label">MAIN MENU</p>

        <nav>
          {menu.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  active === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActive(item.name);
                  setMobileMenu(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>

                {item.name === "Community Reports" && (
                  <span className="nav-dot" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="protection">
            <ShieldCheck size={23} />

            <div>
              <strong>Guardian Active</strong>
              <span>Your safety matters.</span>
            </div>
          </div>

          <div className="profile">
            <div className="avatar">SG</div>

            <div>
              <strong>Guest Traveller</strong>
              <span>Personal Account</span>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main">

        {/* TOPBAR */}
        <header className="topbar">
          <button
            className="menu-toggle"
            onClick={() => setMobileMenu(true)}
          >
            <Menu />
          </button>

          <div className="breadcrumb">
            Workspace / <strong>{active}</strong>
          </div>

          <div className="top-actions">
            <span className="online">
              <i /> System Online
            </span>

            <button
              className="settings-btn"
              onClick={() => setActive("Settings")}
            >
              <Settings size={19} />
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="content">

          {active === "Plan Journey" ? (
            <RoutePlanner />
          ) : active === "AI Companion" ? (
            <AICompanion />
          ) : (

            <>
              {/* WELCOME SECTION */}
              <section className="welcome">
                <div>
                  <p className="eyebrow">
                    YOUR INTELLIGENT TRAVEL COMPANION
                  </p>

                  <h1>
                    Travel smarter.
                    <br />
                    <span>Stay protected.</span>
                  </h1>

                  <p className="subtext">
                    Every journey deserves a safer path. Your AI-powered
                    travel guardian is ready.
                  </p>
                </div>

                <div className="date-pill">
                  <Clock size={15} />
                  YOUR JOURNEY STARTS HERE
                </div>
              </section>

              {/* STATISTICS */}
              <section className="stats">

                <div className="stat-card">
                  <div className="stat-icon blue">
                    <Navigation />
                  </div>

                  <div>
                    <span>Journey Status</span>
                    <h3>Ready to go</h3>
                    <small>Start planning your trip</small>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon green">
                    <ShieldCheck />
                  </div>

                  <div>
                    <span>Guardian Status</span>
                    <h3>Protected</h3>
                    <small>Safety tools available</small>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon orange">
                    <Activity />
                  </div>

                  <div>
                    <span>Road Intelligence</span>
                    <h3>Monitoring</h3>
                    <small>Check local reports</small>
                  </div>
                </div>

              </section>

              {/* JOURNEY PLANNER */}
              <section className="journey-grid">

                <div className="panel planner">

                  <div className="panel-heading">
                    <div>
                      <span className="section-tag">
                        SMART NAVIGATION
                      </span>

                      <h2>Plan your journey</h2>
                    </div>

                    <div className="heading-icon">
                      <MapPin />
                    </div>
                  </div>

                  <label>FROM</label>

                  <div className="location-input">
                    <MapPin size={18} />

                    <input
                      value={origin}
                      onChange={e => setOrigin(e.target.value)}
                    />
                  </div>

                  <label>DESTINATION</label>

                  <div className="location-input">
                    <Search size={18} />

                    <input
                      placeholder="Where do you want to go?"
                      value={destination}
                      onChange={e => setDestination(e.target.value)}
                    />
                  </div>

                  <button
                    className="primary-btn"
                    onClick={() => setActive("Plan Journey")}
                  >
                    Explore Routes
                    <ArrowUpRight size={18} />
                  </button>

                  <div className="planner-note">
                    <ShieldCheck size={17} />

                    <span>
                      Intelligent route insights for better travel decisions.
                    </span>
                  </div>

                </div>

                {/* MAP PREVIEW */}
                <div className="panel map-panel">

                  <div className="map-top">
                    <div>
                      <span className="section-tag">
                        LIVE OVERVIEW
                      </span>

                      <h2>Journey map</h2>
                    </div>

                    <span className="map-status">
                      <i /> Map preview
                    </span>
                  </div>

                  <div className="map-placeholder">
                    <div className="map-lines" />

                    <div className="map-center">
                      <div className="map-pin">
                        <Navigation size={24} />
                      </div>

                      <strong>Your journey starts here</strong>

                      <span>
                        Search a destination to explore routes
                      </span>
                    </div>

                    <div className="map-credit">
                      MAP INTEGRATION PENDING
                    </div>
                  </div>

                </div>

              </section>

              {/* GUARDIAN SERVICES */}
              <section className="bottom-grid">

                <div className="panel feature-panel">

                  <div className="panel-heading">
                    <div>
                      <span className="section-tag">
                        YOUR SAFETY NETWORK
                      </span>

                      <h2>Guardian services</h2>
                    </div>
                  </div>

                  <div className="feature-list">

                    <button
                      onClick={() => setActive("Guardian Circle")}
                    >
                      <Users />

                      <span>
                        <strong>Guardian Circle</strong>
                        <small>
                          Stay connected with trusted people
                        </small>
                      </span>

                      <ArrowUpRight />
                    </button>

                    <button
                      onClick={() => setActive("Community Reports")}
                    >
                      <Activity />

                      <span>
                        <strong>Community Intelligence</strong>
                        <small>
                          Explore road hazard reports
                        </small>
                      </span>

                      <ArrowUpRight />
                    </button>

                    <button
                      onClick={() => setActive("Emergency Center")}
                    >
                      <Shield />

                      <span>
                        <strong>Emergency Assistance</strong>
                        <small>
                          Access your emergency tools
                        </small>
                      </span>

                      <ArrowUpRight />
                    </button>

                  </div>
                </div>

                {/* WEATHER */}
                <div className="panel weather-panel">

                  <span className="section-tag">
                    TRAVEL CONDITIONS
                  </span>

                  <h2>Journey awareness</h2>

                  <div className="weather-icon">
                    <CloudRain size={30} />
                  </div>

                  <h3>Stay informed.</h3>

                  <p>
                    Weather and road condition information will appear
                    here when connected to live data sources.
                  </p>

                  <div className="data-note">
                    AWAITING LIVE DATA INTEGRATION
                  </div>

                </div>

              </section>

              <footer>
                © 2026 SmartRoute Guardian · Intelligent Mobility & Travel Safety
              </footer>

            </>

          )}

        </div>
      </main>

      {/* SOS BUTTON */}
      <button
        className="sos-float"
        onClick={() => setShowSOS(true)}
      >
        <AlertTriangle size={19} />
        SOS
      </button>

      {/* SOS MODAL */}
      {showSOS && (
        <div className="modal-backdrop">

          <div className="sos-modal">

            <button
              className="modal-close"
              onClick={() => setShowSOS(false)}
            >
              <X />
            </button>

            <div className="sos-symbol">
              <Shield />
            </div>

            <h2>Emergency Assistance</h2>

            <p>
              This is a demonstration interface. No emergency
              contact or service has been notified.
            </p>

            <button
              className="primary-btn"
              onClick={() => setShowSOS(false)}
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
} 

