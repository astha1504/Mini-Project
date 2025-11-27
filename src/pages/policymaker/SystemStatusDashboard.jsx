import React, { useState } from "react";
import "./SystemStatusDashboard.css";

const SystemStatusDashboard = () => {
  const [systemStatus, setSystemStatus] = useState({
    overall: "operational",
    lastUpdated: "2024-01-15 14:30",
    uptime: "99.8%",
    performance: "Excellent"
  });

  const [services, setServices] = useState([
    { id: 1, name: "Web Server", status: "operational", responseTime: "142ms" },
    { id: 2, name: "Database", status: "operational", responseTime: "89ms" },
    { id: 3, name: "API Gateway", status: "degraded", responseTime: "345ms" },
    { id: 4, name: "File Storage", status: "operational", responseTime: "210ms" },
    { id: 5, name: "Authentication", status: "maintenance", responseTime: "N/A" }
  ]);

  const [incidents, setIncidents] = useState([
    { 
      id: 1,
      title: "API Response Time Increased",
      service: "API Gateway",
      status: "investigating",
      startTime: "2024-01-15 13:45",
      description: "Users may experience slower response times from our API services"
    },
    { 
      id: 2,
      title: "Scheduled Maintenance",
      service: "Authentication",
      status: "maintenance",
      startTime: "2024-01-15 10:00",
      endTime: "2024-01-15 16:00",
      description: "Routine security updates and performance improvements"
    }
  ]);

  const [updates, setUpdates] = useState([
    { 
      id: 1,
      name: "Nitin Saxena", 
      role: "CEO, ProCrew", 
      location: "Kanpur, Uttar Pradesh", 
      status: "Resolved",
      type: "Feature Request",
      timestamp: "2 hours ago"
    },
    { 
      id: 2,
      name: "Nitin Saxena", 
      role: "CEO, ProCrew", 
      location: "Kanpur, Uttar Pradesh", 
      status: "Ongoing",
      type: "Bug Report", 
      timestamp: "30 minutes ago"
    },
    { 
      id: 3,
      name: "Nitin Saxena", 
      role: "CEO, ProCrew", 
      location: "Kanpur, Uttar Pradesh", 
      status: "Rejected",
      type: "Integration Request",
      timestamp: "1 day ago"
    }
  ]);

  const getStatusColor = (status) => {
    const colors = {
      operational: "#2ecc71",
      degraded: "#f39c12",
      outage: "#e74c3c",
      maintenance: "#3498db",
      investigating: "#f39c12",
      Resolved: "#2ecc71",
      Ongoing: "#f39c12",
      Rejected: "#e74c3c",
      Pending: "#3498db"
    };
    return colors[status] || "#95a5a6";
  };

  const getStatusIcon = (status) => {
    const icons = {
      operational: "●",
      degraded: "▲",
      outage: "■",
      maintenance: "◐",
      investigating: "!",
      Resolved: "✓",
      Ongoing: "⟳",
      Rejected: "✕",
      Pending: "⋯"
    };
    return icons[status] || "○";
  };

  const handleServiceStatusChange = (serviceId, newStatus) => {
    setServices(services.map(service => 
      service.id === serviceId ? { ...service, status: newStatus } : service
    ));
  };

  const handleUpdateStatusChange = (updateId, newStatus) => {
    setUpdates(updates.map(update => 
      update.id === updateId ? { ...update, status: newStatus } : update
    ));
  };

  const StatusDropdown = ({ currentStatus, onStatusChange, options, type = "service" }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleOptionClick = (status) => {
      onStatusChange(status);
      setIsOpen(false);
    };

    return (
      <div className="custom-dropdown">
        <div 
          className="dropdown-header"
          onClick={() => setIsOpen(!isOpen)}
          style={{ borderLeftColor: getStatusColor(currentStatus) }}
        >
          <div className="dropdown-selected">
            <span 
              className="status-indicator-dropdown"
              style={{ backgroundColor: getStatusColor(currentStatus) }}
            >
              {getStatusIcon(currentStatus)}
            </span>
            <span className="dropdown-text">{currentStatus}</span>
          </div>
          <span className="dropdown-arrow">{isOpen ? "▲" : "▼"}</span>
        </div>
        
        {isOpen && (
          <div className="dropdown-options">
            {options.map(option => (
              <div
                key={option}
                className="dropdown-option"
                onClick={() => handleOptionClick(option)}
                style={{ 
                  borderLeftColor: getStatusColor(option),
                  backgroundColor: currentStatus === option ? '#f8f9fa' : 'white'
                }}
              >
                <span 
                  className="status-indicator-dropdown"
                  style={{ backgroundColor: getStatusColor(option) }}
                >
                  {getStatusIcon(option)}
                </span>
                <span className="dropdown-text">{option}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const serviceStatusOptions = ["operational", "degraded", "maintenance", "outage"];
  const updateStatusOptions = ["Resolved", "Ongoing", "Rejected", "Pending"];

  return (
    <div className="system-status-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-main">
          <h1>System Status</h1>
          <p>Real-time overview of system health and performance</p>
        </div>
        <div className="last-updated">
          Last updated: {systemStatus.lastUpdated}
        </div>
      </div>

      {/* System Overview */}
      <div className="system-overview">
        <div className="overview-card">
          <div className="overview-status">
            <div 
              className="status-indicator"
              style={{ backgroundColor: getStatusColor(systemStatus.overall) }}
            >
              {getStatusIcon(systemStatus.overall)}
            </div>
            <div className="status-info">
              <h3>All Systems</h3>
              <span className="status-text">{systemStatus.overall}</span>
            </div>
          </div>
          <div className="overview-metrics">
            <div className="metric">
              <span className="metric-value">{systemStatus.uptime}</span>
              <span className="metric-label">Uptime</span>
            </div>
            <div className="metric">
              <span className="metric-value">{systemStatus.performance}</span>
              <span className="metric-label">Performance</span>
            </div>
          </div>
        </div>
      </div>

      {/* Services Status */}
      <div className="services-section">
        <h2>Services Status</h2>
        <div className="services-grid">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-header">
                <h4>{service.name}</h4>
                <div 
                  className="service-status"
                  style={{ color: getStatusColor(service.status) }}
                >
                  <span className="status-icon">{getStatusIcon(service.status)}</span>
                  {service.status}
                </div>
              </div>
              <div className="service-metrics">
                <span className="response-time">{service.responseTime}</span>
                <span className="metric-label">Response Time</span>
              </div>
              <div className="service-actions">
                <StatusDropdown
                  currentStatus={service.status}
                  onStatusChange={(newStatus) => handleServiceStatusChange(service.id, newStatus)}
                  options={serviceStatusOptions}
                  type="service"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Incidents */}
      <div className="incidents-section">
        <h2>Active Incidents</h2>
        {incidents.length > 0 ? (
          <div className="incidents-list">
            {incidents.map(incident => (
              <div key={incident.id} className="incident-card">
                <div className="incident-header">
                  <div className="incident-title">
                    <h4>{incident.title}</h4>
                    <span className="service-tag">{incident.service}</span>
                  </div>
                  <div 
                    className="incident-status"
                    style={{ backgroundColor: getStatusColor(incident.status) }}
                  >
                    {incident.status}
                  </div>
                </div>
                <p className="incident-description">{incident.description}</p>
                <div className="incident-meta">
                  <span>Started: {incident.startTime}</span>
                  {incident.endTime && <span>Estimated end: {incident.endTime}</span>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-incidents">
            <p>No active incidents</p>
          </div>
        )}
      </div>

      {/* Recent Updates */}
      <div className="updates-section">
        <div className="section-header">
          <h2>Recent Updates</h2>
          <div className="update-stats">
            <span className="stat">
              {updates.filter(u => u.status === 'Resolved').length} Resolved
            </span>
            <span className="stat">
              {updates.filter(u => u.status === 'Ongoing').length} Ongoing
            </span>
          </div>
        </div>
        
        <div className="updates-list">
          {updates.map(update => (
            <div key={update.id} className={`update-card ${update.status.toLowerCase()}`}>
              <div className="update-main">
                <div className="update-info">
                  <h4>{update.name}</h4>
                  <p className="update-role">{update.role} • {update.location}</p>
                  <p className="update-type">{update.type}</p>
                </div>
                <div className="update-status">
                  <span className={`status-badge ${update.status.toLowerCase()}`}>
                    {update.status}
                  </span>
                  <span className="update-time">{update.timestamp}</span>
                </div>
              </div>
              <div className="update-actions">
                <StatusDropdown
                  currentStatus={update.status}
                  onStatusChange={(newStatus) => handleUpdateStatusChange(update.id, newStatus)}
                  options={updateStatusOptions}
                  type="update"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Overview */}
      <div className="progress-section">
        <div className="progress-header">
          <h3>System Health</h3>
          <span className="progress-percentage">
            {Math.round((services.filter(s => s.status === 'operational').length / services.length) * 100)}%
          </span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ 
              width: `${(services.filter(s => s.status === 'operational').length / services.length) * 100}%`,
              backgroundColor: getStatusColor(systemStatus.overall)
            }}
          ></div>
        </div>
        <div className="progress-stats">
          <span>{services.filter(s => s.status === 'operational').length} of {services.length} services operational</span>
        </div>
      </div>
    </div>
  );
};

export default SystemStatusDashboard;