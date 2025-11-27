// MinistryDashboard.jsx
import React, { useState } from "react";
import "./MinistryDashboard.css";

const MinistryDashboard = () => {
  const [expanded, setExpanded] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    location: "all",
    status: "all",
    draftSection: "all",
    stakeholderType: "all",
    sentiment: "all",
    region: "all"
  });
  const [viewMode, setViewMode] = useState("bullet");
  const [summaries, setSummaries] = useState([
    {
      id: 1,
      title: "Law is beneficial for small businesses",
      date: "Today",
      points: [
        "The proposed legislation is seen as having a positive impact.",
        "Specifically identifies small businesses as the primary beneficiary.",
        "Expresses a positive opinion on the new law.",
        "Requests for tax benefits and simplified compliance procedures.",
        "Suggests implementation timeline of 6 months for smooth transition."
      ],
      sentiment: "Positive",
      status: "pending",
      location: "National",
      stakeholderType: "Business",
      draftSection: "Section-45B",
      region: "All India",
      reviewCount: 15,
      exportCount: 8,
      assignedDept: "Ministry of Commerce",
      priority: "High"
    },
    {
      id: 2,
      title: "Section-66A Concerns",
      date: "22/07/2025",
      points: [
        "Multiple stakeholders expressed concerns about implementation.",
        "Potential negative impact on digital freedom mentioned.",
        "Requests for amendments in the current draft.",
        "Civil society organizations demand more transparency.",
        "Legal experts suggest constitutional review of the section."
      ],
      sentiment: "Negative",
      status: "under_review",
      location: "Urban",
      stakeholderType: "Civil Society",
      draftSection: "Section-66A",
      region: "Metro Cities",
      reviewCount: 42,
      exportCount: 23,
      assignedDept: "Ministry of Electronics & IT",
      priority: "Critical"
    },
    {
      id: 3,
      title: "Environmental Compliance Guidelines",
      date: "21/07/2025",
      points: [
        "General acceptance of the environmental guidelines.",
        "Some suggestions for compliance timeline extension.",
        "Industry stakeholders request phased implementation.",
        "Environmental groups appreciate the strict norms.",
        "Requests for clearer monitoring mechanisms."
      ],
      sentiment: "Neutral",
      status: "addressed",
      location: "National",
      stakeholderType: "Industry",
      draftSection: "Environmental-2025",
      region: "All India",
      reviewCount: 28,
      exportCount: 15,
      assignedDept: "Ministry of Environment",
      priority: "Medium"
    },
    {
      id: 4,
      title: "Agricultural Subsidy Reforms",
      date: "20/07/2025",
      points: [
        "Farmers welcome the new subsidy structure.",
        "Requests for direct benefit transfer implementation.",
        "Concerns about eligibility criteria documentation.",
        "State governments seek more flexibility in implementation.",
        "Suggestions for digital platform for subsidy applications."
      ],
      sentiment: "Positive",
      status: "in_progress",
      location: "Rural",
      stakeholderType: "Farmers",
      draftSection: "Agri-Subsidy-2025",
      region: "Northern States",
      reviewCount: 67,
      exportCount: 34,
      assignedDept: "Ministry of Agriculture",
      priority: "High"
    },
    {
      id: 5,
      title: "Healthcare Infrastructure Funding",
      date: "19/07/2025",
      points: [
        "Mixed responses from healthcare providers.",
        "Private hospitals seek more clarity on funding allocation.",
        "Public health centers appreciate the increased budget.",
        "Concerns about implementation in remote areas.",
        "Requests for training programs for healthcare staff."
      ],
      sentiment: "Mixed",
      status: "pending",
      location: "Both",
      stakeholderType: "Healthcare",
      draftSection: "Health-Infra-2025",
      region: "All India",
      reviewCount: 89,
      exportCount: 45,
      assignedDept: "Ministry of Health",
      priority: "High"
    },
    {
      id: 6,
      title: "Education Policy Amendments",
      date: "18/07/2025",
      points: [
        "Teachers associations support the new changes.",
        "Parents seek more information about implementation.",
        "Educational institutions request infrastructure support.",
        "Digital learning components widely appreciated.",
        "Concerns about teacher training requirements."
      ],
      sentiment: "Positive",
      status: "completed",
      location: "National",
      stakeholderType: "Education",
      draftSection: "NEP-Amendments",
      region: "All India",
      reviewCount: 112,
      exportCount: 67,
      assignedDept: "Ministry of Education",
      priority: "Medium"
    },
    {
      id: 7,
      title: "Taxation Reforms for Startups",
      date: "17/07/2025",
      points: [
        "Startup community expresses strong support.",
        "Requests for simpler compliance procedures.",
        "Concerns about angel tax provisions.",
        "Suggestions for tax holiday extension.",
        "Appreciation for digital tax filing improvements."
      ],
      sentiment: "Positive",
      status: "under_review",
      location: "Urban",
      stakeholderType: "Startups",
      draftSection: "Tax-Reform-2025",
      region: "Tech Hubs",
      reviewCount: 76,
      exportCount: 38,
      assignedDept: "Ministry of Finance",
      priority: "High"
    },
    {
      id: 8,
      title: "Labor Law Revisions",
      date: "16/07/2025",
      points: [
        "Trade unions express strong opposition.",
        "Industry bodies support the flexibility provisions.",
        "Concerns about worker protection mechanisms.",
        "Requests for more stakeholder consultations.",
        "Mixed responses from different sectors."
      ],
      sentiment: "Negative",
      status: "pending",
      location: "National",
      stakeholderType: "Labor",
      draftSection: "Labor-Code-2025",
      region: "All India",
      reviewCount: 203,
      exportCount: 98,
      assignedDept: "Ministry of Labor",
      priority: "Critical"
    }
  ]);

  // Filter and search functionality
  const filteredSummaries = summaries.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.points.some(point => point.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilters = 
      (filters.location === "all" || item.location === filters.location) &&
      (filters.status === "all" || item.status === filters.status) &&
      (filters.draftSection === "all" || item.draftSection === filters.draftSection) &&
      (filters.stakeholderType === "all" || item.stakeholderType === filters.stakeholderType) &&
      (filters.sentiment === "all" || item.sentiment === filters.sentiment) &&
      (filters.region === "all" || item.region === filters.region);

    return matchesSearch && matchesFilters;
  });

  // Action handlers
  const handleMarkReviewed = (id) => {
    setSummaries(summaries.map(item => 
      item.id === id ? {...item, status: "completed"} : item
    ));
  };

  const handleExport = (id) => {
    const item = summaries.find(s => s.id === id);
    alert(`Exporting: ${item.title}\nFormat: PDF\nThis would download the report in real implementation.`);
  };

  const handleAssignDept = (id) => {
    const departments = ["Ministry of Commerce", "Ministry of Finance", "Ministry of Law", "Ministry of Technology"];
    const randomDept = departments[Math.floor(Math.random() * departments.length)];
    setSummaries(summaries.map(item => 
      item.id === id ? {...item, assignedDept: randomDept, status: "under_review"} : item
    ));
  };

  const handleAddressed = (id) => {
    setSummaries(summaries.map(item => 
      item.id === id ? {...item, status: "addressed"} : item
    ));
  };

  const handleQuickSummary = (id) => {
    const item = summaries.find(s => s.id === id);
    alert(`Quick Summary for: ${item.title}\nSentiment: ${item.sentiment}\nPriority: ${item.priority}\nStatus: ${item.status}`);
  };

  const handleFilterByRegion = (id) => {
    const item = summaries.find(s => s.id === id);
    setFilters({...filters, region: item.region});
  };

  const handleFlagReview = (id) => {
    setSummaries(summaries.map(item => 
      item.id === id ? {...item, priority: "Critical", status: "under_review"} : item
    ));
    alert("Item flagged for urgent review!");
  };

  const handleSummariseAll = () => {
    alert(`Generating comprehensive summary for ${filteredSummaries.length} items...\nThis would connect to AI service in production.`);
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "#f59e0b",
      under_review: "#2563eb",
      completed: "#22c55e",
      addressed: "#6b7280",
      in_progress: "#8b5cf6"
    };
    return colors[status] || "#6b7280";
  };

  const getPriorityColor = (priority) => {
    const colors = {
      Critical: "#dc2626",
      High: "#ea580c",
      Medium: "#d97706",
      Low: "#16a34a"
    };
    return colors[priority] || "#6b7280";
  };

  return (
    <div className="ministry-dashboard">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <h1>Ministry Feedback Dashboard</h1>
        <div className="stats-overview">
          <div className="stat-card">
            <span className="stat-number">{summaries.length}</span>
            <span className="stat-label">Total Feedback</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{summaries.filter(s => s.status === "pending").length}</span>
            <span className="stat-label">Pending Review</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">{summaries.filter(s => s.priority === "Critical").length}</span>
            <span className="stat-label">Critical Priority</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-section">
        <h3>Filter Feedback</h3>
        <div className="filter-row">
          <select value={filters.location} onChange={(e) => setFilters({...filters, location: e.target.value})}>
            <option value="all">All Locations</option>
            <option value="National">National</option>
            <option value="Urban">Urban</option>
            <option value="Rural">Rural</option>
            <option value="Both">Both</option>
          </select>
          
          <select value={filters.status} onChange={(e) => setFilters({...filters, status: e.target.value})}>
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="under_review">Under Review</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="addressed">Addressed</option>
          </select>
          
          <select value={filters.draftSection} onChange={(e) => setFilters({...filters, draftSection: e.target.value})}>
            <option value="all">All Sections</option>
            <option value="Section-45B">Section-45B</option>
            <option value="Section-66A">Section-66A</option>
            <option value="Environmental-2025">Environmental-2025</option>
            <option value="Agri-Subsidy-2025">Agri-Subsidy-2025</option>
            <option value="Health-Infra-2025">Health-Infra-2025</option>
            <option value="NEP-Amendments">NEP-Amendments</option>
            <option value="Tax-Reform-2025">Tax-Reform-2025</option>
            <option value="Labor-Code-2025">Labor-Code-2025</option>
          </select>
          
          <select value={filters.stakeholderType} onChange={(e) => setFilters({...filters, stakeholderType: e.target.value})}>
            <option value="all">All Stakeholders</option>
            <option value="Business">Business</option>
            <option value="Civil Society">Civil Society</option>
            <option value="Industry">Industry</option>
            <option value="Farmers">Farmers</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Education">Education</option>
            <option value="Startups">Startups</option>
            <option value="Labor">Labor</option>
          </select>
          
          <select value={filters.sentiment} onChange={(e) => setFilters({...filters, sentiment: e.target.value})}>
            <option value="all">All Sentiments</option>
            <option value="Positive">Positive</option>
            <option value="Negative">Negative</option>
            <option value="Neutral">Neutral</option>
            <option value="Mixed">Mixed</option>
          </select>

          <select value={filters.region} onChange={(e) => setFilters({...filters, region: e.target.value})}>
            <option value="all">All Regions</option>
            <option value="All India">All India</option>
            <option value="Metro Cities">Metro Cities</option>
            <option value="Northern States">Northern States</option>
            <option value="Tech Hubs">Tech Hubs</option>
          </select>
          
          <button className="filter-btn" onClick={handleSummariseAll}>
            Summarise All
          </button>
        </div>
      </div>

      {/* Search + Modes */}
      <div className="search-section">
        <div className="summary-header">
          <input
            type="text"
            placeholder="Search feedback, summarize comments, or ask questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="view-modes">
            <button 
              className={`mode-btn ${viewMode === 'oneline' ? 'active' : ''}`}
              onClick={() => setViewMode('oneline')}
            >
              One-liner
            </button>
            <button 
              className={`mode-btn ${viewMode === 'bullet' ? 'active' : ''}`}
              onClick={() => setViewMode('bullet')}
            >
              Bullet Points
            </button>
            <button 
              className={`mode-btn ${viewMode === 'detailed' ? 'active' : ''}`}
              onClick={() => setViewMode('detailed')}
            >
              Detailed
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="results-info">
        <span>Showing {filteredSummaries.length} of {summaries.length} feedback items</span>
        {searchTerm && <span> for "{searchTerm}"</span>}
      </div>

      {/* AI Summaries */}
      <div className="summaries">
        {filteredSummaries.map((item) => (
          <div key={item.id} className="summary-card">
            <div className="summary-header-row">
              <div className="title-section">
                <h3>{item.title} <span className="date">({item.date})</span></h3>
                <div className="meta-info">
                  <span className="draft-section">{item.draftSection}</span>
                  <span className="stakeholder-type">{item.stakeholderType}</span>
                  <span className="location">{item.location}</span>
                </div>
              </div>
              <div className="status-tags">
                <span 
                  className="priority-tag" 
                  style={{backgroundColor: getPriorityColor(item.priority)}}
                >
                  {item.priority}
                </span>
                <span 
                  className="status-tag" 
                  style={{backgroundColor: getStatusColor(item.status)}}
                >
                  {item.status.replace('_', ' ')}
                </span>
                <span className={`sentiment-tag ${item.sentiment.toLowerCase()}`}>
                  {item.sentiment}
                </span>
              </div>
            </div>

            <div className="engagement-stats">
              <span>👁️ {item.reviewCount} reviews</span>
              <span>📥 {item.exportCount} exports</span>
              <span>🏢 {item.assignedDept}</span>
            </div>

            {viewMode === 'bullet' && (
              <ul>
                {item.points.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            )}

            {viewMode === 'oneline' && (
              <div className="one-line-summary">
                {item.points[0]} {item.sentiment !== 'Neutral' && `This feedback is generally ${item.sentiment.toLowerCase()}.`}
              </div>
            )}

            {expanded === item.id && (
              <div className="detailed-view">
                <h4>Detailed Analysis</h4>
                <p>
                  This is a comprehensive analysis of <b>{item.title}</b>. The feedback primarily comes from {item.stakeholderType.toLowerCase()} stakeholders in {item.location.toLowerCase()} areas. 
                  The sentiment analysis indicates a {item.sentiment.toLowerCase()} response with {item.reviewCount} reviews recorded.
                </p>
                <div className="analysis-points">
                  <p><strong>Key Insights:</strong></p>
                  <ul>
                    {item.points.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>
                <p><strong>Recommended Action:</strong> {item.status === 'pending' ? 'Requires immediate attention' : 'Being processed by ' + item.assignedDept}</p>
              </div>
            )}

            <div className="actions-row">
              <button className="btn green" onClick={() => handleMarkReviewed(item.id)}>
                Mark as Reviewed
              </button>
              <button className="btn blue" onClick={() => handleExport(item.id)}>
                Export
              </button>
              <button className="btn orange" onClick={() => handleAssignDept(item.id)}>
                Assign to Dept
              </button>
              <button className="btn gray" onClick={() => handleAddressed(item.id)}>
                Mark Addressed
              </button>
            </div>

            <div className="quick-actions">
              <button onClick={() => handleQuickSummary(item.id)}>Quick Summary</button>
              <button onClick={() => handleExport(item.id)}>Generate Report</button>
              <button onClick={() => handleFilterByRegion(item.id)}>Filter by Region</button>
              <button onClick={() => handleFlagReview(item.id)}>Flag for Review</button>
              <button onClick={() => setExpanded(expanded === item.id ? null : item.id)}>
                {expanded === item.id ? "Hide Detailed" : "Read Detailed"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredSummaries.length === 0 && (
        <div className="no-results">
          <h3>No feedback found</h3>
          <p>Try adjusting your search terms or filters</p>
        </div>
      )}
    </div>
  );
};

export default MinistryDashboard;