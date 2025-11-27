import React, { useState, useEffect } from "react";
import "./PriorityDashboard.css";

const PriorityDashboard = () => {
  const [data, setData] = useState([
    { 
      id: 12345, 
      name: "John Doe", 
      category: "Technical Issue", 
      priority: "High", 
      date: "2024-01-15", 
      status: "Reviewed",
      description: "Server downtime affecting multiple users",
      assignedTo: "Tech Team",
      lastUpdated: "2 hours ago",
      dueDate: "2024-01-16"
    },
    { 
      id: 12346, 
      name: "Jane Smith", 
      category: "Feature Request", 
      priority: "Medium", 
      date: "2024-01-14", 
      status: "Pending",
      description: "Request for new reporting dashboard",
      assignedTo: "Product Team",
      lastUpdated: "1 day ago",
      dueDate: "2024-01-25"
    },
    { 
      id: 12347, 
      name: "Alice Johnson", 
      category: "Bug Report", 
      priority: "Low", 
      date: "2024-01-13", 
      status: "In Progress",
      description: "Minor UI alignment issue on mobile",
      assignedTo: "Frontend Team",
      lastUpdated: "3 hours ago",
      dueDate: "2024-01-20"
    },
    { 
      id: 12348, 
      name: "Bob Wilson", 
      category: "Security", 
      priority: "Critical", 
      date: "2024-01-15", 
      status: "Urgent",
      description: "Security vulnerability detected",
      assignedTo: "Security Team",
      lastUpdated: "30 minutes ago",
      dueDate: "2024-01-15"
    },
    { 
      id: 12349, 
      name: "Carol Brown", 
      category: "Documentation", 
      priority: "Low", 
      date: "2024-01-12", 
      status: "Completed",
      description: "Update API documentation",
      assignedTo: "Docs Team",
      lastUpdated: "2 days ago",
      dueDate: "2024-01-18"
    }
  ]);

  const [filters, setFilters] = useState({
    priority: "all",
    status: "all",
    category: "all",
    search: ""
  });

  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: "priority", direction: "desc" });

  // Calculate statistics
  const stats = {
    total: data.length,
    high: data.filter(item => item.priority === "High" || item.priority === "Critical").length,
    medium: data.filter(item => item.priority === "Medium").length,
    low: data.filter(item => item.priority === "Low").length,
    pending: data.filter(item => item.status === "Pending").length,
    inProgress: data.filter(item => item.status === "In Progress").length,
    completed: data.filter(item => item.status === "Completed").length,
    urgent: data.filter(item => item.status === "Urgent").length
  };

  // Filter and sort data
  const filteredData = data.filter(item => {
    const matchesPriority = filters.priority === "all" || 
      (filters.priority === "high" ? (item.priority === "High" || item.priority === "Critical") : item.priority.toLowerCase() === filters.priority);
    const matchesStatus = filters.status === "all" || item.status.toLowerCase() === filters.status;
    const matchesCategory = filters.category === "all" || item.category === filters.category;
    const matchesSearch = filters.search === "" || 
      item.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      item.description.toLowerCase().includes(filters.search.toLowerCase()) ||
      item.id.toString().includes(filters.search);

    return matchesPriority && matchesStatus && matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortConfig.key === "priority") {
      const priorityOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 };
      return sortConfig.direction === "desc" 
        ? priorityOrder[a.priority] - priorityOrder[b.priority]
        : priorityOrder[b.priority] - priorityOrder[a.priority];
    }
    if (sortConfig.key === "date") {
      return sortConfig.direction === "desc" 
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date);
    }
    return 0;
  });

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === "desc" ? "asc" : "desc"
    });
  };

  const handleStatusChange = (id, newStatus) => {
    setData(data.map(item => 
      item.id === id ? { ...item, status: newStatus, lastUpdated: "Just now" } : item
    ));
  };

  const handlePriorityChange = (id, newPriority) => {
    setData(data.map(item => 
      item.id === id ? { ...item, priority: newPriority, lastUpdated: "Just now" } : item
    ));
  };

  const handleViewDetails = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const handleExportData = () => {
    const exportData = {
      filters,
      statistics: stats,
      items: filteredData,
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `priority-dashboard-export-${new Date().getTime()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getPriorityColor = (priority) => {
    const colors = {
      Critical: "#e74c3c",
      High: "#e67e22",
      Medium: "#f1c40f",
      Low: "#2ecc71"
    };
    return colors[priority] || "#95a5a6";
  };

  const getStatusColor = (status) => {
    const colors = {
      Urgent: "#e74c3c",
      "In Progress": "#3498db",
      Pending: "#f39c12",
      Reviewed: "#9b59b6",
      Completed: "#2ecc71"
    };
    return colors[status] || "#95a5a6";
  };

  const PriorityFilter = ({ currentPriority, onPriorityChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const priorities = ["Critical", "High", "Medium", "Low"];

    return (
      <div className="custom-dropdown">
        <div 
          className="dropdown-header priority-dropdown"
          onClick={() => setIsOpen(!isOpen)}
          style={{ borderLeftColor: getPriorityColor(currentPriority) }}
        >
          <div className="dropdown-selected">
            <span 
              className="priority-indicator"
              style={{ backgroundColor: getPriorityColor(currentPriority) }}
            ></span>
            <span>{currentPriority}</span>
          </div>
          <span className="dropdown-arrow">{isOpen ? "▲" : "▼"}</span>
        </div>
        
        {isOpen && (
          <div className="dropdown-options">
            {priorities.map(priority => (
              <div
                key={priority}
                className="dropdown-option"
                onClick={() => {
                  onPriorityChange(priority);
                  setIsOpen(false);
                }}
                style={{ borderLeftColor: getPriorityColor(priority) }}
              >
                <span 
                  className="priority-indicator"
                  style={{ backgroundColor: getPriorityColor(priority) }}
                ></span>
                <span>{priority}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const StatusFilter = ({ currentStatus, onStatusChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const statuses = ["Urgent", "In Progress", "Pending", "Reviewed", "Completed"];

    return (
      <div className="custom-dropdown">
        <div 
          className="dropdown-header status-dropdown"
          onClick={() => setIsOpen(!isOpen)}
          style={{ borderLeftColor: getStatusColor(currentStatus) }}
        >
          <div className="dropdown-selected">
            <span className="status-text">{currentStatus}</span>
          </div>
          <span className="dropdown-arrow">{isOpen ? "▲" : "▼"}</span>
        </div>
        
        {isOpen && (
          <div className="dropdown-options">
            {statuses.map(status => (
              <div
                key={status}
                className="dropdown-option"
                onClick={() => {
                  onStatusChange(status);
                  setIsOpen(false);
                }}
                style={{ borderLeftColor: getStatusColor(status) }}
              >
                <span className="status-text">{status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="priority-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Priority Management Dashboard</h1>
          <p>Track and manage items by priority and status</p>
        </div>
        <div className="header-actions">
          <button className="btn primary" onClick={handleExportData}>
            Export Data
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card critical">
          <div className="stat-icon">!</div>
          <div className="stat-content">
            <h3>Critical & High</h3>
            <p className="stat-number">{stats.high}</p>
            <span className="stat-label">Requires immediate attention</span>
          </div>
        </div>
        <div className="stat-card medium">
          <div className="stat-icon">M</div>
          <div className="stat-content">
            <h3>Medium Priority</h3>
            <p className="stat-number">{stats.medium}</p>
            <span className="stat-label">Schedule for review</span>
          </div>
        </div>
        <div className="stat-card low">
          <div className="stat-icon">L</div>
          <div className="stat-content">
            <h3>Low Priority</h3>
            <p className="stat-number">{stats.low}</p>
            <span className="stat-label">Can be deferred</span>
          </div>
        </div>
        <div className="stat-card pending">
          <div className="stat-icon">P</div>
          <div className="stat-content">
            <h3>Pending Review</h3>
            <p className="stat-number">{stats.pending}</p>
            <span className="stat-label">Awaiting action</span>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="filters-section">
        <div className="filter-controls">
          <div className="filter-group">
            <label>Priority</label>
            <select 
              value={filters.priority} 
              onChange={(e) => setFilters({...filters, priority: e.target.value})}
            >
              <option value="all">All Priorities</option>
              <option value="high">High & Critical</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label>Status</label>
            <select 
              value={filters.status} 
              onChange={(e) => setFilters({...filters, status: e.target.value})}
            >
              <option value="all">All Status</option>
              <option value="urgent">Urgent</option>
              <option value="in progress">In Progress</option>
              <option value="pending">Pending</option>
              <option value="reviewed">Reviewed</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label>Category</label>
            <select 
              value={filters.category} 
              onChange={(e) => setFilters({...filters, category: e.target.value})}
            >
              <option value="all">All Categories</option>
              <option value="Technical Issue">Technical Issue</option>
              <option value="Feature Request">Feature Request</option>
              <option value="Bug Report">Bug Report</option>
              <option value="Security">Security</option>
              <option value="Documentation">Documentation</option>
            </select>
          </div>
          
          <div className="filter-group search-group">
            <label>Search</label>
            <input
              type="text"
              placeholder="Search by name, description, or ID..."
              value={filters.search}
              onChange={(e) => setFilters({...filters, search: e.target.value})}
            />
          </div>
        </div>
        
        <div className="results-info">
          <span>Showing {filteredData.length} of {data.length} items</span>
          {filters.search && <span> for "{filters.search}"</span>}
        </div>
      </div>

      {/* Table Section */}
      <div className="table-container">
        <table className="priority-table">
          <thead>
            <tr>
              <th onClick={() => handleSort("id")}>
                ID {sortConfig.key === "id" && (sortConfig.direction === "desc" ? "▼" : "▲")}
              </th>
              <th>Submitted By</th>
              <th>Category</th>
              <th onClick={() => handleSort("priority")}>
                Priority {sortConfig.key === "priority" && (sortConfig.direction === "desc" ? "▼" : "▲")}
              </th>
              <th onClick={() => handleSort("date")}>
                Date {sortConfig.key === "date" && (sortConfig.direction === "desc" ? "▼" : "▲")}
              </th>
              <th>Status</th>
              <th>Assigned To</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, idx) => (
              <tr key={idx} className="table-row">
                <td className="id-cell">#{row.id}</td>
                <td className="name-cell">
                  <div className="name">{row.name}</div>
                  <div className="description">{row.description}</div>
                </td>
                <td className="category-cell">{row.category}</td>
                <td className="priority-cell">
                  <PriorityFilter
                    currentPriority={row.priority}
                    onPriorityChange={(newPriority) => handlePriorityChange(row.id, newPriority)}
                  />
                </td>
                <td className="date-cell">
                  <div>{row.date}</div>
                  <div className="last-updated">Updated: {row.lastUpdated}</div>
                </td>
                <td className="status-cell">
                  <StatusFilter
                    currentStatus={row.status}
                    onStatusChange={(newStatus) => handleStatusChange(row.id, newStatus)}
                  />
                </td>
                <td className="assigned-cell">{row.assignedTo}</td>
                <td className="due-cell">
                  <span className={`due-date ${new Date(row.dueDate) < new Date() ? 'overdue' : ''}`}>
                    {row.dueDate}
                  </span>
                </td>
                <td className="actions-cell">
                  <button 
                    className="btn view-btn"
                    onClick={() => handleViewDetails(row)}
                  >
                    View Details
                  </button>
                  <div className="action-links">
                    <a href="#" className="action-link">Edit</a>
                    <a href="#" className="action-link">Assign</a>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Details Modal */}
      {showModal && selectedItem && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h2>Item Details - #{selectedItem.id}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            
            <div className="modal-content">
              <div className="detail-section">
                <h3>Basic Information</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Submitted By</label>
                    <span>{selectedItem.name}</span>
                  </div>
                  <div className="detail-item">
                    <label>Category</label>
                    <span>{selectedItem.category}</span>
                  </div>
                  <div className="detail-item">
                    <label>Date Submitted</label>
                    <span>{selectedItem.date}</span>
                  </div>
                  <div className="detail-item">
                    <label>Due Date</label>
                    <span className={`due-date ${new Date(selectedItem.dueDate) < new Date() ? 'overdue' : ''}`}>
                      {selectedItem.dueDate}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="detail-section">
                <h3>Description</h3>
                <div className="description-box">
                  <p>{selectedItem.description}</p>
                </div>
              </div>
              
              <div className="detail-section">
                <h3>Management</h3>
                <div className="management-controls">
                  <div className="control-group">
                    <label>Priority</label>
                    <PriorityFilter
                      currentPriority={selectedItem.priority}
                      onPriorityChange={(newPriority) => handlePriorityChange(selectedItem.id, newPriority)}
                    />
                  </div>
                  <div className="control-group">
                    <label>Status</label>
                    <StatusFilter
                      currentStatus={selectedItem.status}
                      onStatusChange={(newStatus) => handleStatusChange(selectedItem.id, newStatus)}
                    />
                  </div>
                  <div className="control-group">
                    <label>Assigned To</label>
                    <select className="assign-select">
                      <option>Tech Team</option>
                      <option>Product Team</option>
                      <option>Frontend Team</option>
                      <option>Security Team</option>
                      <option>Docs Team</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="modal-actions">
                <button className="btn primary">Save Changes</button>
                <button className="btn secondary" onClick={() => setShowModal(false)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PriorityDashboard;