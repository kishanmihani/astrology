"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CalendarDays,
  ChevronDown,
  ExternalLink,
  Flower2,
  Home,
  IndianRupee,
  LogOut,
  Mail,
  MapPin,
  Menu,
  Settings,
  Star,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import {
  dashboardBookings,
  dashboardEnquiries,
  dashboardMonths,
  dashboardUsers,
} from "../data/dashboard";
import { siteContent } from "../data/content";

const SIDEBAR_ITEMS = [
  { id: "overview", label: "Dashboard", icon: Home },
  { id: "bookings", label: "Bookings", icon: CalendarDays },
  { id: "users", label: "Users", icon: Users },
  { id: "services", label: "Services", icon: Flower2 },
  { id: "locations", label: "Locations", icon: MapPin },
  { id: "reviews", label: "Testimonials", icon: Star },
  { id: "enquiries", label: "Enquiries", icon: Mail },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

const HORIZONTAL_TABS = [
  { id: "overview", label: "Overview", icon: Home },
  { id: "bookings", label: "Bookings", icon: CalendarDays },
  { id: "users", label: "Users", icon: Users },
  { id: "services", label: "Services", icon: Flower2 },
  { id: "locations", label: "Locations", icon: MapPin },
  { id: "reviews", label: "Reviews", icon: BarChart3 },
  { id: "reports", label: "Reports", icon: Star },
  { id: "settings", label: "Settings", icon: Settings },
];

function BookingsLineChart({ points }) {
  const width = 560;
  const height = 225;
  const padLeft = 42;
  const padRight = 28;
  const padTop = 34;
  const padBottom = 32;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;
  const maxVal = 125;

  const coords = points.map((pt, idx) => {
    const x =
      points.length === 1
        ? padLeft + chartW / 2
        : padLeft + (idx / (points.length - 1)) * chartW;
    const y = padTop + chartH - (Math.min(pt.value, maxVal) / maxVal) * chartH;
    return { ...pt, x, y };
  });

  const linePath = coords
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
    .join(" ");

  const areaPath =
    coords.length > 0
      ? `${linePath} L ${coords[coords.length - 1].x} ${padTop + chartH} L ${coords[0].x} ${padTop + chartH} Z`
      : "";

  const yTicks = [25, 50, 75, 100, 125];

  return (
    <div className="dash-chart-wrap">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="dash-chart-svg"
        role="img"
        aria-label="Monthly bookings trend chart"
      >
        <defs>
          <linearGradient id="dashAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f2ad30" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#f2ad30" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {yTicks.map((tick) => {
          const y = padTop + chartH - (tick / maxVal) * chartH;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#ecd7c2"
                strokeWidth="1"
              />
              <text
                x={padLeft - 10}
                y={y + 4}
                textAnchor="end"
                fill="#765950"
                fontSize="11"
                fontWeight="600"
              >
                {tick}
              </text>
            </g>
          );
        })}

        <line
          x1={padLeft}
          y1={padTop + chartH}
          x2={width - padRight}
          y2={padTop + chartH}
          stroke="#dcc2a9"
          strokeWidth="1.2"
        />

        {areaPath && <path d={areaPath} fill="url(#dashAreaGrad)" />}
        {linePath && (
          <path
            d={linePath}
            fill="none"
            stroke="#e0941d"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {coords.map((pt, idx) => {
          const isLast = idx === coords.length - 1;
          return (
            <g key={pt.label}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isLast ? 6.5 : 5.5}
                fill="#f8cc63"
                stroke="#b76a0b"
                strokeWidth="2.5"
              />
              {isLast ? (
                <g>
                  <rect
                    x={pt.x - 22}
                    y={pt.y - 33}
                    width="44"
                    height="22"
                    rx="11"
                    fill="#5c1915"
                  />
                  <text
                    x={pt.x}
                    y={pt.y - 18}
                    textAnchor="middle"
                    fill="#fff8ec"
                    fontSize="12"
                    fontWeight="700"
                  >
                    {pt.value}
                  </text>
                </g>
              ) : (
                <text
                  x={pt.x}
                  y={pt.y - 12}
                  textAnchor="middle"
                  fill="#32140f"
                  fontSize="12"
                  fontWeight="700"
                >
                  {pt.value}
                </text>
              )}
              <text
                x={pt.x}
                y={padTop + chartH + 20}
                textAnchor="middle"
                fill="#5e4139"
                fontSize="11.5"
                fontWeight="600"
              >
                {pt.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function DashboardClient({ initialAuthenticated }) {
  const [authenticated, setAuthenticated] = useState(Boolean(initialAuthenticated));
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState("overview");
  const [selectedMonthId, setSelectedMonthId] = useState(dashboardMonths[0].id);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [bookings, setBookings] = useState(dashboardBookings);
  const [viewingBooking, setViewingBooking] = useState(null);
  const [newBookingOpen, setNewBookingOpen] = useState(false);

  const activeMonth = useMemo(
    () =>
      dashboardMonths.find((m) => m.id === selectedMonthId) ||
      dashboardMonths[0],
    [selectedMonthId],
  );

  async function handleLogin(event) {
    event.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Invalid username or password.");
      }
      setPassword("");
      setAuthenticated(true);
    } catch (err) {
      setLoginError(err.message || "Could not sign in.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setProfileMenuOpen(false);
  }

  function handleToggleBookingStatus(bookingId) {
    setBookings((prev) =>
      prev.map((item) =>
        item.id === bookingId
          ? {
              ...item,
              status: item.status === "Confirmed" ? "Pending" : "Confirmed",
            }
          : item,
      ),
    );
    if (viewingBooking && viewingBooking.id === bookingId) {
      setViewingBooking((prev) => ({
        ...prev,
        status: prev.status === "Confirmed" ? "Pending" : "Confirmed",
      }));
    }
  }

  function handleCreateBooking(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nextNum = 1255 + bookings.length;
    const created = {
      id: `#BK${nextNum}`,
      customerName: String(formData.get("customerName") || "").trim(),
      phone: String(formData.get("phone") || "+91 98000 00000").trim(),
      service: String(formData.get("service") || "Astrology Consultation"),
      location: String(formData.get("location") || "Noida").trim(),
      dateTime: String(formData.get("dateTime") || "Dec 27, 2026 - 11:00 AM").trim(),
      status: "Confirmed",
      amount: "₹ 2,100",
      notes: String(formData.get("notes") || "Scheduled from Admin Dashboard.").trim(),
    };
    setBookings((prev) => [created, ...prev]);
    setNewBookingOpen(false);
  }

  if (!authenticated) {
    return (
      <main className="dash-login-page">
        <div className="dash-login-card">
          <div className="dash-login-brand">
            <span className="dash-sun-mark">{siteContent.brand.mark}</span>
            <h1>Admin Dashboard</h1>
            <p>Sign in to access {siteContent.brand.name} dashboard.</p>
          </div>
          {loginError && (
            <div className="blog-notice blog-notice--error" role="alert">
              <span>{loginError}</span>
            </div>
          )}
          <form onSubmit={handleLogin} className="dash-login-form">
            <label>
              Username
              <input
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
              />
            </label>
            <label>
              Password
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
              />
            </label>
            <button
              type="submit"
              className="button button--gold dash-login-btn"
              disabled={loggingIn}
            >
              {loggingIn ? "Signing in..." : "Sign In to Dashboard"}
            </button>
          </form>
          <div className="dash-login-links">
            <Link href="/">← Back to Website</Link>
            <Link href="/blog">Visit Blog</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="dash-shell">
      {/* Left Maroon Sidebar */}
      <aside className={`dash-sidebar${sidebarOpen ? " is-open" : ""}`}>
        <div className="dash-sidebar-top">
          <Link href="/" className="dash-brand">
            <span className="dash-sun-mark">{siteContent.brand.mark}</span>
            <span className="dash-brand-name">
              Pandit Krishna
              <br />
              Sharma
            </span>
          </Link>
          <button
            type="button"
            className="dash-sidebar-close"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="dash-nav" aria-label="Dashboard navigation">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`dash-nav-item${isActive ? " is-active" : ""}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            className="dash-nav-item dash-nav-item--logout"
            onClick={handleLogout}
          >
            <LogOut size={17} aria-hidden="true" />
            <span>Logout</span>
          </button>
        </nav>

        <div className="dash-sidebar-art">
          <div className="dash-sidebar-art-scrim" aria-hidden="true" />
          <p>
            Spiritual Guidance
            <br />
            for a Better Life
          </p>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="dash-sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Main Content Area */}
      <div className="dash-workspace">
        {/* Top Bar */}
        <header className="dash-topbar">
          <div className="dash-topbar-left">
            <button
              type="button"
              className="dash-menu-btn"
              aria-label="Toggle navigation"
              onClick={() => setSidebarOpen((open) => !open)}
            >
              <Menu size={21} />
            </button>
            <h1 className="dash-topbar-title">Admin Dashboard</h1>
          </div>

          <div className="dash-topbar-right">
            <label className="dash-month-select">
              <Calendar size={15} aria-hidden="true" />
              <select
                aria-label="Select month"
                value={selectedMonthId}
                onChange={(e) => setSelectedMonthId(e.target.value)}
              >
                {dashboardMonths.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} aria-hidden="true" />
            </label>

            <div className="dash-profile-wrap">
              <button
                type="button"
                className="dash-profile-btn"
                onClick={() => setProfileMenuOpen((open) => !open)}
              >
                <img
                  src="/about-pandit-krishna.jpg"
                  alt="Admin"
                  className="dash-profile-avatar"
                />
                <span>Admin</span>
                <ChevronDown size={14} aria-hidden="true" />
              </button>

              {profileMenuOpen && (
                <div className="dash-profile-menu">
                  <Link href="/admin" onClick={() => setProfileMenuOpen(false)}>
                    Content CMS (/admin)
                  </Link>
                  <Link href="/blog" onClick={() => setProfileMenuOpen(false)}>
                    Manage Blog (/blog)
                  </Link>
                  <Link href="/" onClick={() => setProfileMenuOpen(false)}>
                    View Website
                  </Link>
                  <button type="button" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="dash-main">
          {/* Welcome Banner */}
          <section className="dash-welcome-banner" aria-label="Welcome banner">
            <div className="dash-welcome-bg" aria-hidden="true" />
            <div className="dash-welcome-inner">
              <div className="dash-welcome-copy">
                <p className="dash-welcome-kicker">Welcome Back,</p>
                <h2 className="dash-welcome-title">Admin!</h2>
                <p className="dash-welcome-sub">
                  Manage your website, bookings and content from one place.
                </p>
              </div>
              <div className="dash-welcome-portrait-wrap">
                <img
                  src="/about-pandit-krishna.jpg"
                  alt={siteContent.brand.name}
                  className="dash-welcome-portrait"
                />
              </div>
            </div>
          </section>

          {/* 4 KPI Stat Cards */}
          <section className="dash-kpi-grid" aria-label="Key metrics">
            <article className="dash-kpi-card">
              <div className="dash-kpi-icon">
                <CalendarDays size={24} aria-hidden="true" />
              </div>
              <div className="dash-kpi-body">
                <strong className="dash-kpi-value">{activeMonth.kpis.bookings.value}</strong>
                <span className="dash-kpi-label">Total Bookings</span>
                <small>{activeMonth.kpis.bookings.sub}</small>
              </div>
              <span className="dash-kpi-delta">
                <TrendingUp size={13} aria-hidden="true" />↑ {activeMonth.kpis.bookings.delta}
              </span>
            </article>

            <article className="dash-kpi-card">
              <div className="dash-kpi-icon">
                <Users size={24} aria-hidden="true" />
              </div>
              <div className="dash-kpi-body">
                <strong className="dash-kpi-value">{activeMonth.kpis.users.value}</strong>
                <span className="dash-kpi-label">Unique Users</span>
                <small>{activeMonth.kpis.users.sub}</small>
              </div>
              <span className="dash-kpi-delta">
                <TrendingUp size={13} aria-hidden="true" />↑ {activeMonth.kpis.users.delta}
              </span>
            </article>

            <article className="dash-kpi-card">
              <div className="dash-kpi-icon">
                <IndianRupee size={24} aria-hidden="true" />
              </div>
              <div className="dash-kpi-body">
                <strong className="dash-kpi-value">{activeMonth.kpis.revenue.value}</strong>
                <span className="dash-kpi-label">Total Revenue</span>
                <small>{activeMonth.kpis.revenue.sub}</small>
              </div>
              <span className="dash-kpi-delta">
                <TrendingUp size={13} aria-hidden="true" />↑ {activeMonth.kpis.revenue.delta}
              </span>
            </article>

            <article className="dash-kpi-card">
              <div className="dash-kpi-icon">
                <Star size={24} fill="currentColor" aria-hidden="true" />
              </div>
              <div className="dash-kpi-body">
                <strong className="dash-kpi-value">{activeMonth.kpis.rating.value}</strong>
                <span className="dash-kpi-label">Avg Rating</span>
                <small>{activeMonth.kpis.rating.sub}</small>
              </div>
              <span className="dash-kpi-delta">
                <TrendingUp size={13} aria-hidden="true" />↑ {activeMonth.kpis.rating.delta}
              </span>
            </article>
          </section>

          {/* Horizontal Sub-Tabs */}
          <div className="dash-tabs-bar" role="tablist" aria-label="Dashboard sections">
            {HORIZONTAL_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`dash-tab-pill${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Overview View */}
          {activeTab === "overview" && (
            <>
              {/* Middle Row: Chart + Top Services */}
              <div className="dash-mid-grid">
                <article className="dash-panel">
                  <header className="dash-panel-header">
                    <div className="dash-panel-title">
                      <BarChart3 size={17} aria-hidden="true" />
                      <h3>Monthly Bookings Overview</h3>
                    </div>
                    <select
                      className="dash-panel-select"
                      aria-label="Chart range"
                      value={selectedMonthId}
                      onChange={(e) => setSelectedMonthId(e.target.value)}
                    >
                      <option value="dec-2026">This Month</option>
                      <option value="nov-2026">Last Month</option>
                    </select>
                  </header>
                  <div className="dash-panel-body">
                    <BookingsLineChart points={activeMonth.chart} />
                  </div>
                </article>

                <article className="dash-panel">
                  <header className="dash-panel-header">
                    <div className="dash-panel-title">
                      <Flower2 size={17} aria-hidden="true" />
                      <h3>Top Services This Month</h3>
                    </div>
                    <button
                      type="button"
                      className="dash-panel-action"
                      onClick={() => setActiveTab("services")}
                    >
                      View All <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  </header>
                  <div className="dash-panel-body dash-services-list">
                    {activeMonth.topServices.map((service) => (
                      <div key={service.name} className="dash-service-row">
                        <img
                          src={service.image}
                          alt={service.name}
                          className="dash-service-thumb"
                        />
                        <span className="dash-service-name">{service.name}</span>
                        <span className="dash-service-count">
                          {service.bookings} Bookings
                        </span>
                        <div className="dash-progress-track" aria-hidden="true">
                          <div
                            className="dash-progress-fill"
                            style={{ width: `${Math.min(service.percent * 2.2, 100)}%` }}
                          />
                        </div>
                        <span className="dash-service-pct">{service.percent}%</span>
                      </div>
                    ))}
                  </div>
                </article>
              </div>

              {/* Bottom Row: Recent Bookings + Quick Actions */}
              <div className="dash-bottom-grid">
                <article className="dash-panel">
                  <header className="dash-panel-header">
                    <div className="dash-panel-title">
                      <CalendarDays size={17} aria-hidden="true" />
                      <h3>Recent Bookings</h3>
                    </div>
                    <button
                      type="button"
                      className="dash-panel-action"
                      onClick={() => setActiveTab("bookings")}
                    >
                      View All <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  </header>
                  <div className="dash-table-wrap">
                    <table className="dash-table">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Customer Name</th>
                          <th>Service</th>
                          <th>Location</th>
                          <th>Date &amp; Time</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.slice(0, 3).map((row) => (
                          <tr key={row.id}>
                            <td className="dash-td-id">{row.id}</td>
                            <td>{row.customerName}</td>
                            <td>{row.service}</td>
                            <td>{row.location}</td>
                            <td>{row.dateTime}</td>
                            <td>
                              <span
                                className={`dash-status-pill ${
                                  row.status === "Confirmed"
                                    ? "is-confirmed"
                                    : "is-pending"
                                }`}
                              >
                                {row.status}
                              </span>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="dash-view-btn"
                                onClick={() => setViewingBooking(row)}
                              >
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>

                <article className="dash-panel">
                  <header className="dash-panel-header">
                    <div className="dash-panel-title">
                      <Zap size={17} aria-hidden="true" />
                      <h3>Quick Actions</h3>
                    </div>
                  </header>
                  <div className="dash-quick-grid">
                    <button
                      type="button"
                      className="dash-quick-tile"
                      onClick={() => setNewBookingOpen(true)}
                    >
                      <span className="dash-quick-icon">
                        <CalendarDays size={24} aria-hidden="true" />
                      </span>
                      <span>Book Consultation</span>
                    </button>
                    <button
                      type="button"
                      className="dash-quick-tile"
                      onClick={() => setActiveTab("users")}
                    >
                      <span className="dash-quick-icon">
                        <Users size={24} aria-hidden="true" />
                      </span>
                      <span>Manage Users</span>
                    </button>
                    <button
                      type="button"
                      className="dash-quick-tile"
                      onClick={() => setActiveTab("services")}
                    >
                      <span className="dash-quick-icon">
                        <Flower2 size={24} aria-hidden="true" />
                      </span>
                      <span>Manage Services</span>
                    </button>
                    <button
                      type="button"
                      className="dash-quick-tile"
                      onClick={() => setActiveTab("locations")}
                    >
                      <span className="dash-quick-icon">
                        <MapPin size={24} aria-hidden="true" />
                      </span>
                      <span>Manage Locations</span>
                    </button>
                  </div>
                </article>
              </div>
            </>
          )}

          {/* Bookings Tab */}
          {activeTab === "bookings" && (
            <article className="dash-panel">
              <header className="dash-panel-header">
                <div className="dash-panel-title">
                  <CalendarDays size={17} aria-hidden="true" />
                  <h3>All Bookings ({bookings.length})</h3>
                </div>
                <button
                  type="button"
                  className="dash-panel-action"
                  onClick={() => setNewBookingOpen(true)}
                >
                  + New Booking
                </button>
              </header>
              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Customer Name</th>
                      <th>Phone</th>
                      <th>Service</th>
                      <th>Location</th>
                      <th>Date &amp; Time</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((row) => (
                      <tr key={row.id}>
                        <td className="dash-td-id">{row.id}</td>
                        <td>{row.customerName}</td>
                        <td>{row.phone}</td>
                        <td>{row.service}</td>
                        <td>{row.location}</td>
                        <td>{row.dateTime}</td>
                        <td>
                          <button
                            type="button"
                            className={`dash-status-pill ${
                              row.status === "Confirmed"
                                ? "is-confirmed"
                                : "is-pending"
                            }`}
                            onClick={() => handleToggleBookingStatus(row.id)}
                            title="Click to toggle status"
                          >
                            {row.status}
                          </button>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="dash-view-btn"
                            onClick={() => setViewingBooking(row)}
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          )}

          {/* Users Tab */}
          {activeTab === "users" && (
            <article className="dash-panel">
              <header className="dash-panel-header">
                <div className="dash-panel-title">
                  <Users size={17} aria-hidden="true" />
                  <h3>Registered Users ({dashboardUsers.length})</h3>
                </div>
              </header>
              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>User ID</th>
                      <th>Name</th>
                      <th>City</th>
                      <th>Bookings</th>
                      <th>Preferred Service</th>
                      <th>Last Visit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboardUsers.map((user) => (
                      <tr key={user.id}>
                        <td className="dash-td-id">{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.city}</td>
                        <td>{user.bookings}</td>
                        <td>{user.preferredService}</td>
                        <td>{user.lastVisit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          )}

          {/* Services Tab */}
          {activeTab === "services" && (
            <article className="dash-panel">
              <header className="dash-panel-header">
                <div className="dash-panel-title">
                  <Flower2 size={17} aria-hidden="true" />
                  <h3>Services &amp; Pages</h3>
                </div>
                <Link href="/admin" className="dash-panel-action">
                  Edit in CMS <ExternalLink size={13} aria-hidden="true" />
                </Link>
              </header>
              <div className="dash-panel-body dash-services-list">
                {activeMonth.topServices.map((service) => (
                  <div key={service.name} className="dash-service-row">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="dash-service-thumb"
                    />
                    <span className="dash-service-name">{service.name}</span>
                    <span className="dash-service-count">
                      {service.bookings} Bookings
                    </span>
                    <div className="dash-progress-track">
                      <div
                        className="dash-progress-fill"
                        style={{ width: `${Math.min(service.percent * 2.2, 100)}%` }}
                      />
                    </div>
                    <span className="dash-service-pct">{service.percent}%</span>
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* Locations Tab */}
          {activeTab === "locations" && (
            <article className="dash-panel">
              <header className="dash-panel-header">
                <div className="dash-panel-title">
                  <MapPin size={17} aria-hidden="true" />
                  <h3>Service Locations</h3>
                </div>
                <Link href="/admin" className="dash-panel-action">
                  Manage Location Pages <ExternalLink size={13} aria-hidden="true" />
                </Link>
              </header>
              <div className="dash-panel-body dash-locations-grid">
                {[
                  "Noida",
                  "Delhi",
                  "Gurugram",
                  "Ghaziabad",
                  "Faridabad",
                  "Greater Noida",
                  "Jaipur",
                  "Lucknow",
                ].map((city) => (
                  <div key={city} className="dash-location-card">
                    <strong>{city}</strong>
                    <div className="dash-location-links">
                      <Link href={`/astrology/${city.toLowerCase().replace(/\s+/g, "-")}`}>
                        Astrology
                      </Link>
                      <Link href={`/vastu/${city.toLowerCase().replace(/\s+/g, "-")}`}>
                        Vastu
                      </Link>
                      <Link href={`/palm-reading/${city.toLowerCase().replace(/\s+/g, "-")}`}>
                        Palm Reading
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* Reviews / Testimonials Tab */}
          {activeTab === "reviews" && (
            <article className="dash-panel">
              <header className="dash-panel-header">
                <div className="dash-panel-title">
                  <Star size={17} aria-hidden="true" />
                  <h3>Client Testimonials</h3>
                </div>
                <Link href="/admin" className="dash-panel-action">
                  Edit Testimonials <ExternalLink size={13} aria-hidden="true" />
                </Link>
              </header>
              <div className="dash-panel-body dash-reviews-grid">
                {siteContent.testimonials.items.map((review) => (
                  <div key={review.name} className="dash-review-card">
                    <div className="dash-review-top">
                      <strong>{review.name}</strong>
                      <span>★ {review.rating || 5}.0</span>
                    </div>
                    <p>{review.quote}</p>
                    <small>{review.city || "Verified Client"}</small>
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* Enquiries Tab */}
          {activeTab === "enquiries" && (
            <article className="dash-panel">
              <header className="dash-panel-header">
                <div className="dash-panel-title">
                  <Mail size={17} aria-hidden="true" />
                  <h3>Recent Enquiries</h3>
                </div>
              </header>
              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Topic</th>
                      <th>City</th>
                      <th>Received</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboardEnquiries.map((enq) => (
                      <tr key={enq.id}>
                        <td className="dash-td-id">{enq.id}</td>
                        <td>{enq.name}</td>
                        <td>{enq.topic}</td>
                        <td>{enq.city}</td>
                        <td>{enq.received}</td>
                        <td>
                          <span
                            className={`dash-status-pill ${
                              enq.status === "Replied" ? "is-confirmed" : "is-pending"
                            }`}
                          >
                            {enq.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          )}

          {/* Reports Tab */}
          {activeTab === "reports" && (
            <article className="dash-panel">
              <header className="dash-panel-header">
                <div className="dash-panel-title">
                  <BarChart3 size={17} aria-hidden="true" />
                  <h3>Monthly Performance Report ({activeMonth.label})</h3>
                </div>
              </header>
              <div className="dash-panel-body">
                <BookingsLineChart points={activeMonth.chart} />
              </div>
            </article>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <article className="dash-panel">
              <header className="dash-panel-header">
                <div className="dash-panel-title">
                  <Settings size={17} aria-hidden="true" />
                  <h3>Website &amp; Content Settings</h3>
                </div>
              </header>
              <div className="dash-panel-body dash-settings-grid">
                <Link href="/admin" className="dash-setting-card">
                  <strong>Content &amp; Pages CMS</strong>
                  <p>Edit Home, Services, Locations, Blog Posts, and SEO Sections in MongoDB.</p>
                </Link>
                <Link href="/blog" className="dash-setting-card">
                  <strong>Blog Manager</strong>
                  <p>Add, edit, preview, and publish astrology &amp; Vastu articles.</p>
                </Link>
                <Link href="/" className="dash-setting-card">
                  <strong>Public Website</strong>
                  <p>Preview the live website and manage per-page SEO headings.</p>
                </Link>
              </div>
            </article>
          )}
        </main>

        {/* Dashboard Footer */}
        <footer className="dash-footer">
          <p>© 2026 Pandit Krishna Sharma. All Rights Reserved.</p>
          <div className="dash-footer-links">
            <Link href="/#contact">Privacy Policy</Link>
            <span>|</span>
            <Link href="/#contact">Terms &amp; Conditions</Link>
            <span>|</span>
            <Link href="/#contact">Support</Link>
          </div>
        </footer>
      </div>

      {/* Booking Details Modal */}
      {viewingBooking && (
        <div
          className="blog-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Booking details"
        >
          <div className="blog-modal dash-detail-modal">
            <div className="blog-modal-header">
              <div>
                <h2>Booking {viewingBooking.id}</h2>
                <p className="blog-modal-subtitle">{viewingBooking.dateTime}</p>
              </div>
              <button
                type="button"
                className="blog-modal-close"
                aria-label="Close modal"
                onClick={() => setViewingBooking(null)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="dash-detail-body">
              <div className="dash-detail-grid">
                <div>
                  <small>Customer Name</small>
                  <strong>{viewingBooking.customerName}</strong>
                </div>
                <div>
                  <small>Phone</small>
                  <strong>{viewingBooking.phone}</strong>
                </div>
                <div>
                  <small>Service</small>
                  <strong>{viewingBooking.service}</strong>
                </div>
                <div>
                  <small>Location</small>
                  <strong>{viewingBooking.location}</strong>
                </div>
                <div>
                  <small>Fee</small>
                  <strong>{viewingBooking.amount}</strong>
                </div>
                <div>
                  <small>Status</small>
                  <span
                    className={`dash-status-pill ${
                      viewingBooking.status === "Confirmed"
                        ? "is-confirmed"
                        : "is-pending"
                    }`}
                  >
                    {viewingBooking.status}
                  </span>
                </div>
              </div>
              <div className="dash-detail-notes">
                <small>Consultation Notes</small>
                <p>{viewingBooking.notes}</p>
              </div>
              <div className="blog-modal-footer">
                <button
                  type="button"
                  className="blog-btn-secondary"
                  onClick={() => handleToggleBookingStatus(viewingBooking.id)}
                >
                  Mark as{" "}
                  {viewingBooking.status === "Confirmed" ? "Pending" : "Confirmed"}
                </button>
                <button
                  type="button"
                  className="blog-btn-primary"
                  onClick={() => setViewingBooking(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Book Consultation Modal */}
      {newBookingOpen && (
        <div
          className="blog-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="New consultation booking"
        >
          <div className="blog-modal dash-detail-modal">
            <div className="blog-modal-header">
              <div>
                <h2>Book Consultation</h2>
                <p className="blog-modal-subtitle">
                  Add a new consultation booking to the dashboard.
                </p>
              </div>
              <button
                type="button"
                className="blog-modal-close"
                aria-label="Close modal"
                onClick={() => setNewBookingOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <form className="blog-modal-form" onSubmit={handleCreateBooking}>
              <div className="blog-form-grid">
                <label className="blog-form-field">
                  <span>Customer Name *</span>
                  <input name="customerName" type="text" required placeholder="e.g. Rohan Mehta" />
                </label>
                <label className="blog-form-field">
                  <span>Phone</span>
                  <input name="phone" type="text" placeholder="+91 98111 22334" />
                </label>
                <label className="blog-form-field">
                  <span>Service</span>
                  <select name="service" defaultValue="Palm Reading">
                    <option value="Palm Reading">Palm Reading</option>
                    <option value="Vastu Consultation">Vastu Consultation</option>
                    <option value="Astrology Consultation">Astrology Consultation</option>
                  </select>
                </label>
                <label className="blog-form-field">
                  <span>Location</span>
                  <input name="location" type="text" defaultValue="Noida" />
                </label>
                <label className="blog-form-field blog-form-field--full">
                  <span>Date &amp; Time</span>
                  <input
                    name="dateTime"
                    type="text"
                    defaultValue="Dec 27, 2026 - 11:00 AM"
                  />
                </label>
                <label className="blog-form-field blog-form-field--full">
                  <span>Notes</span>
                  <textarea
                    name="notes"
                    rows={3}
                    placeholder="Consultation details..."
                  />
                </label>
              </div>
              <div className="blog-modal-footer">
                <button
                  type="button"
                  className="blog-btn-ghost"
                  onClick={() => setNewBookingOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="blog-btn-primary">
                  Save Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
