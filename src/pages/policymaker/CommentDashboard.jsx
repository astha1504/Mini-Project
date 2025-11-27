import React, { useState, useEffect } from "react";
import "./CommentDashboard.css";

const CommentDashboard = () => {
  const [comments, setComments] = useState([
    {
      id: 1,
      name: "Aarav Mehta",
      location: "Bangalore",
      sentiment: "Positive",
      section: "Section 45 – Digital Filing Standards",
      text: "The new digital filing system is user-friendly and will reduce compliance burden. Excellent step forward for digital transformation.",
      priority: "Medium",
      upvotes: 12,
      timestamp: "2 hours ago",
      stakeholderType: "Corporate",
      status: "New",
      assignedTo: "",
      replies: 3,
      email: "aarav.mehta@techcorp.com",
      phone: "+91 9876543210",
      influenceScore: 85,
      verified: true,
      tags: ["Digital", "Compliance", "Positive"],
      sentimentScore: 0.8
    },
    {
      id: 2,
      name: "Neha Sharma",
      location: "Pune",
      sentiment: "Negative",
      section: "Section 18 – Penalties for Non-Compliance",
      text: "The penalties suggested are too harsh for minor delays. Small businesses may struggle with these compliance costs.",
      priority: "High",
      upvotes: 28,
      timestamp: "1 hour ago",
      stakeholderType: "SME",
      status: "Under Review",
      assignedTo: "Legal Team",
      replies: 7,
      email: "neha@smallbiz.com",
      phone: "+91 8765432109",
      influenceScore: 72,
      verified: false,
      tags: ["Penalties", "SME", "Negative"],
      sentimentScore: 0.2
    },
    {
      id: 3,
      name: "Aditya Rao",
      location: "Chennai",
      sentiment: "Medium",
      section: "Section 28 – Data Privacy Rules",
      text: "The draft introduces privacy safeguards, but implementation costs for smaller firms are unclear. Need more clarity on compliance timelines.",
      priority: "Medium",
      upvotes: 16,
      timestamp: "3 hours ago",
      stakeholderType: "Consultant",
      status: "New",
      assignedTo: "",
      replies: 2,
      email: "aditya.rao@consulting.com",
      phone: "+91 7654321098",
      influenceScore: 91,
      verified: true,
      tags: ["Data Privacy", "Cost", "Neutral"],
      sentimentScore: 0.5
    },
    {
      id: 4,
      name: "Priya Patel",
      location: "Mumbai",
      sentiment: "Negative",
      section: "Section 22 – CSR Reporting",
      text: "CSR reporting requirements are too stringent and will increase administrative costs significantly for non-profits.",
      priority: "High",
      upvotes: 34,
      timestamp: "30 minutes ago",
      stakeholderType: "NGO",
      status: "Urgent",
      assignedTo: "CSR Department",
      replies: 12,
      email: "priya@ngocare.org",
      phone: "+91 6543210987",
      influenceScore: 88,
      verified: true,
      tags: ["CSR", "Cost", "Negative"],
      sentimentScore: 0.3
    },
    {
      id: 5,
      name: "Rohan Kumar",
      location: "Delhi",
      sentiment: "Positive",
      section: "Section 12 – Investor Protection",
      text: "The enhanced investor protection measures will boost confidence in capital markets and attract more foreign investment.",
      priority: "Low",
      upvotes: 8,
      timestamp: "4 hours ago",
      stakeholderType: "Investor",
      status: "Resolved",
      assignedTo: "Compliance Team",
      replies: 1,
      email: "rohan@capitalinvest.com",
      phone: "+91 9432109876",
      influenceScore: 65,
      verified: false,
      tags: ["Investor", "Protection", "Positive"],
      sentimentScore: 0.9
    },
    {
      id: 6,
      name: "Sanjay Gupta",
      location: "Hyderabad",
      sentiment: "Negative",
      section: "Section 33 – Environmental Compliance",
      text: "Environmental compliance deadlines are unrealistic for manufacturing units. Need phased implementation approach.",
      priority: "High",
      upvotes: 42,
      timestamp: "15 minutes ago",
      stakeholderType: "Manufacturing",
      status: "New",
      assignedTo: "",
      replies: 8,
      email: "sanjay@greenmanufacturing.com",
      phone: "+91 8321098765",
      influenceScore: 78,
      verified: true,
      tags: ["Environment", "Deadline", "Negative"],
      sentimentScore: 0.1
    },
    {
      id: 7,
      name: "Ananya Singh",
      location: "Kolkata",
      sentiment: "Positive",
      section: "Section 29 – Cybersecurity Framework",
      text: "The cybersecurity guidelines are comprehensive and will help organizations strengthen their security posture effectively.",
      priority: "Medium",
      upvotes: 24,
      timestamp: "5 hours ago",
      stakeholderType: "IT Company",
      status: "Under Review",
      assignedTo: "Technical Team",
      replies: 5,
      email: "ananya@cybersecure.com",
      phone: "+91 7210987654",
      influenceScore: 82,
      verified: true,
      tags: ["Cybersecurity", "Framework", "Positive"],
      sentimentScore: 0.85
    },
    {
      id: 8,
      name: "Vikram Joshi",
      location: "Ahmedabad",
      sentiment: "Negative",
      section: "Section 51 – Tax Compliance",
      text: "The new tax compliance procedures are too complex and will require additional resources that small businesses don't have.",
      priority: "High",
      upvotes: 31,
      timestamp: "45 minutes ago",
      stakeholderType: "SME",
      status: "New",
      assignedTo: "",
      replies: 9,
      email: "vikram@textileguj.com",
      phone: "+91 6109876543",
      influenceScore: 68,
      verified: false,
      tags: ["Tax", "Compliance", "Negative"],
      sentimentScore: 0.15
    },
    {
      id: 9,
      name: "Meera Desai",
      location: "Chennai",
      sentiment: "Positive",
      section: "Section 14 – Corporate Governance",
      text: "The corporate governance reforms are well-structured and will enhance transparency in board operations significantly.",
      priority: "Low",
      upvotes: 15,
      timestamp: "6 hours ago",
      stakeholderType: "Corporate",
      status: "Resolved",
      assignedTo: "Governance Team",
      replies: 2,
      email: "meera@governancepro.com",
      phone: "+91 5432109876",
      influenceScore: 89,
      verified: true,
      tags: ["Governance", "Transparency", "Positive"],
      sentimentScore: 0.75
    },
    {
      id: 10,
      name: "Rahul Verma",
      location: "Pune",
      sentiment: "Medium",
      section: "Section 37 – Labor Regulations",
      text: "While the labor reforms are progressive, the implementation timeline is too aggressive for most organizations to adapt.",
      priority: "Medium",
      upvotes: 19,
      timestamp: "2 hours ago",
      stakeholderType: "HR Consultant",
      status: "Under Review",
      assignedTo: "Legal Team",
      replies: 4,
      email: "rahul@hrsolutions.com",
      phone: "+91 4321098765",
      influenceScore: 76,
      verified: true,
      tags: ["Labor", "Regulations", "Neutral"],
      sentimentScore: 0.45
    },
    {
      id: 11,
      name: "Sneha Reddy",
      location: "Bangalore",
      sentiment: "Negative",
      section: "Section 25 – Audit Requirements",
      text: "The quarterly audit requirements will significantly increase compliance costs without proportional benefits to stakeholders.",
      priority: "High",
      upvotes: 27,
      timestamp: "1 hour ago",
      stakeholderType: "Audit Firm",
      status: "New",
      assignedTo: "",
      replies: 6,
      email: "sneha@auditpartners.com",
      phone: "+91 3210987654",
      influenceScore: 84,
      verified: true,
      tags: ["Audit", "Compliance", "Negative"],
      sentimentScore: 0.25
    },
    {
      id: 12,
      name: "Karan Malhotra",
      location: "Delhi",
      sentiment: "Positive",
      section: "Section 8 – Startup Regulations",
      text: "The startup-friendly regulations will foster innovation and make India more competitive in the global startup ecosystem.",
      priority: "Low",
      upvotes: 11,
      timestamp: "3 hours ago",
      stakeholderType: "Startup",
      status: "Resolved",
      assignedTo: "Innovation Team",
      replies: 3,
      email: "karan@techstartup.com",
      phone: "+91 2109876543",
      influenceScore: 71,
      verified: false,
      tags: ["Startup", "Innovation", "Positive"],
      sentimentScore: 0.88
    }
  ]);

  const [filters, setFilters] = useState({
    priority: "",
    sentiment: "",
    status: "",
    stakeholderType: "",
    section: "",
    influenceScore: "",
    verified: ""
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedComment, setSelectedComment] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [selectedComments, setSelectedComments] = useState([]);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assignData, setAssignData] = useState({ commentId: null, assignee: "", note: "" });
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewData, setReviewData] = useState({ commentId: null, response: "", status: "" });
  const [quickStats, setQuickStats] = useState({
    total: 0,
    positive: 0,
    negative: 0,
    neutral: 0,
    resolved: 0,
    unassigned: 0,
    urgent: 0,
    new: 0
  });

  // Calculate quick stats
  useEffect(() => {
    const stats = {
      total: comments.length,
      positive: comments.filter(c => c.sentiment === "Positive").length,
      negative: comments.filter(c => c.sentiment === "Negative").length,
      neutral: comments.filter(c => c.sentiment === "Medium").length,
      resolved: comments.filter(c => c.status === "Resolved").length,
      unassigned: comments.filter(c => !c.assignedTo).length,
      urgent: comments.filter(c => c.priority === "High").length,
      new: comments.filter(c => c.status === "New").length
    };
    setQuickStats(stats);
  }, [comments]);

  // Filter options
  const filterOptions = {
    priorities: ["High", "Medium", "Low"],
    sentiments: ["Positive", "Negative", "Medium"],
    statuses: ["New", "Under Review", "Resolved", "Urgent"],
    stakeholderTypes: ["Corporate", "SME", "Consultant", "NGO", "Investor", "Manufacturing", "IT Company", "HR Consultant", "Audit Firm", "Startup"],
    sections: [
      "Section 45 – Digital Filing Standards",
      "Section 18 – Penalties for Non-Compliance", 
      "Section 28 – Data Privacy Rules",
      "Section 22 – CSR Reporting",
      "Section 12 – Investor Protection",
      "Section 33 – Environmental Compliance",
      "Section 29 – Cybersecurity Framework",
      "Section 51 – Tax Compliance",
      "Section 14 – Corporate Governance",
      "Section 37 – Labor Regulations",
      "Section 25 – Audit Requirements",
      "Section 8 – Startup Regulations"
    ],
    influenceScores: ["High (80+)", "Medium (50-79)", "Low (<50)"],
    verification: ["Verified", "Unverified"]
  };

  const teams = ["Legal Team", "CSR Department", "Technical Team", "Compliance Team", "Environmental Team", "Governance Team", "Innovation Team"];

  // Handler functions
  const handleUpvote = (id) => {
    setComments(comments.map(comment => 
      comment.id === id ? { ...comment, upvotes: comment.upvotes + 1 } : comment
    ));
  };

  const handleAssign = (id, assignee) => {
    if (assignee) {
      setComments(comments.map(comment => 
        comment.id === id ? { ...comment, assignedTo: assignee, status: "Under Review" } : comment
      ));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setComments(comments.map(comment => 
      comment.id === id ? { ...comment, status: newStatus } : comment
    ));
  };

  const handleSelectComment = (id) => {
    setSelectedComments(prev => 
      prev.includes(id) 
        ? prev.filter(commentId => commentId !== id)
        : [...prev, id]
    );
  };

  const handleBulkAction = (action) => {
    const updatedComments = comments.map(comment => {
      if (!selectedComments.includes(comment.id)) return comment;
      
      switch(action) {
        case 'assign_legal':
          return { ...comment, assignedTo: "Legal Team", status: "Under Review" };
        case 'assign_csr':
          return { ...comment, assignedTo: "CSR Department", status: "Under Review" };
        case 'mark_resolved':
          return { ...comment, status: "Resolved" };
        case 'mark_urgent':
          return { ...comment, priority: "High", status: "Urgent" };
        case 'delete':
          return null;
        default:
          return comment;
      }
    }).filter(Boolean);

    setComments(updatedComments);
    setSelectedComments([]);
  };

  const openAssignModal = (commentId) => {
    const comment = comments.find(c => c.id === commentId);
    setAssignData({ 
      commentId, 
      assignee: comment?.assignedTo || "",
      note: "" 
    });
    setShowAssignModal(true);
  };

  const openReviewModal = (commentId) => {
    const comment = comments.find(c => c.id === commentId);
    setReviewData({ 
      commentId, 
      response: "",
      status: comment?.status || "New"
    });
    setShowReviewModal(true);
  };

  const submitAssignment = () => {
    if (assignData.commentId && assignData.assignee) {
      handleAssign(assignData.commentId, assignData.assignee);
      setShowAssignModal(false);
      setAssignData({ commentId: null, assignee: "", note: "" });
    }
  };

  const submitReview = () => {
    if (reviewData.commentId) {
      handleStatusChange(reviewData.commentId, reviewData.status);
      setShowReviewModal(false);
      setReviewData({ commentId: null, response: "", status: "" });
    }
  };

  const clearAllFilters = () => {
    setFilters({
      priority: "",
      sentiment: "",
      status: "",
      stakeholderType: "",
      section: "",
      influenceScore: "",
      verified: ""
    });
    setSearchTerm("");
  };

  const filteredComments = comments.filter(comment => {
    const matchesFilter = 
      (filters.priority ? comment.priority === filters.priority : true) &&
      (filters.sentiment ? comment.sentiment === filters.sentiment : true) &&
      (filters.status ? comment.status === filters.status : true) &&
      (filters.stakeholderType ? comment.stakeholderType === filters.stakeholderType : true) &&
      (filters.section ? comment.section.includes(filters.section) : true) &&
      (filters.influenceScore ? 
        (filters.influenceScore === "High (80+)" && comment.influenceScore >= 80) ||
        (filters.influenceScore === "Medium (50-79)" && comment.influenceScore >= 50 && comment.influenceScore < 80) ||
        (filters.influenceScore === "Low (<50)" && comment.influenceScore < 50)
        : true) &&
      (filters.verified ? 
        (filters.verified === "Verified" && comment.verified) ||
        (filters.verified === "Unverified" && !comment.verified)
        : true);

    const matchesSearch = searchTerm ? 
      comment.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comment.section.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comment.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      : true;

    const matchesTab = activeTab === "all" || 
      (activeTab === "unassigned" && !comment.assignedTo) ||
      (activeTab === "urgent" && comment.priority === "High") ||
      (activeTab === "resolved" && comment.status === "Resolved") ||
      (activeTab === "new" && comment.status === "New");

    return matchesFilter && matchesSearch && matchesTab;
  });

  return (
    <div className="comment-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-main">
            <h1>Public Comments Dashboard</h1>
            <p>Manage and analyze stakeholder feedback</p>
          </div>
          <div className="header-actions">
            <button className="btn-primary">
              Generate Report
            </button>
            <button className="btn-outline">
              Export Data
            </button>
          </div>
        </div>

        <div className="header-stats">
          <div className="stat-card">
            <div className="stat-info">
              <span className="stat-number">{quickStats.total}</span>
              <span className="stat-label">Total Comments</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-info">
              <span className="stat-number">{quickStats.new}</span>
              <span className="stat-label">New</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-info">
              <span className="stat-number">{quickStats.urgent}</span>
              <span className="stat-label">Urgent</span>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-info">
              <span className="stat-number">{quickStats.unassigned}</span>
              <span className="stat-label">Unassigned</span>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Sidebar */}
        <div className="sidebar">
          {/* Quick Stats */}
          <div className="quick-stats">
            <h3>Quick Overview</h3>
            <div className="stats-grid">
              <div className="stat-mini positive">
                <span>{quickStats.positive}</span>
                <small>Positive</small>
              </div>
              <div className="stat-mini negative">
                <span>{quickStats.negative}</span>
                <small>Negative</small>
              </div>
              <div className="stat-mini neutral">
                <span>{quickStats.neutral}</span>
                <small>Neutral</small>
              </div>
              <div className="stat-mini resolved">
                <span>{quickStats.resolved}</span>
                <small>Resolved</small>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="search-section">
            <h3>Search Comments</h3>
            <div className="search-box">
              <input
                type="text"
                placeholder="Search comments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Filters */}
          <div className="filter-section">
            <div className="filter-header">
              <h3>Filters</h3>
              <button className="clear-filters" onClick={clearAllFilters}>
                Clear All
              </button>
            </div>

            <div className="filter-group">
              <label>Priority</label>
              <select 
                value={filters.priority}
                onChange={(e) => setFilters({...filters, priority: e.target.value})}
              >
                <option value="">All Priorities</option>
                {filterOptions.priorities.map(priority => (
                  <option key={priority} value={priority}>{priority}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Sentiment</label>
              <select 
                value={filters.sentiment}
                onChange={(e) => setFilters({...filters, sentiment: e.target.value})}
              >
                <option value="">All Sentiments</option>
                {filterOptions.sentiments.map(sentiment => (
                  <option key={sentiment} value={sentiment}>{sentiment}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Status</label>
              <select 
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
              >
                <option value="">All Status</option>
                {filterOptions.statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Stakeholder Type</label>
              <select 
                value={filters.stakeholderType}
                onChange={(e) => setFilters({...filters, stakeholderType: e.target.value})}
              >
                <option value="">All Types</option>
                {filterOptions.stakeholderTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Section</label>
              <select 
                value={filters.section}
                onChange={(e) => setFilters({...filters, section: e.target.value})}
              >
                <option value="">All Sections</option>
                {filterOptions.sections.map(section => (
                  <option key={section} value={section}>{section}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Navigation Tabs */}
          <div className="content-nav">
            <div className="nav-tabs">
              {[
                { key: "all", label: "All Comments", count: quickStats.total },
                { key: "new", label: "New", count: quickStats.new },
                { key: "unassigned", label: "Unassigned", count: quickStats.unassigned },
                { key: "urgent", label: "Urgent", count: quickStats.urgent },
                { key: "resolved", label: "Resolved", count: quickStats.resolved }
              ].map(tab => (
                <button
                  key={tab.key}
                  className={activeTab === tab.key ? "active" : ""}
                  onClick={() => setActiveTab(tab.key)}
                >
                  {tab.label}
                  {tab.count > 0 && <span className="tab-badge">{tab.count}</span>}
                </button>
              ))}
            </div>
            
            <div className="results-info">
              Showing {filteredComments.length} of {comments.length} comments
            </div>
          </div>

          {/* Bulk Actions */}
          {selectedComments.length > 0 && (
            <div className="bulk-actions">
              <div className="bulk-info">
                <strong>{selectedComments.length}</strong> comments selected
              </div>
              <div className="bulk-buttons">
                <select 
                  className="btn-secondary"
                  onChange={(e) => handleBulkAction(e.target.value)}
                  value=""
                >
                  <option value="">Bulk Actions...</option>
                  <option value="assign_legal">Assign to Legal Team</option>
                  <option value="assign_csr">Assign to CSR Department</option>
                  <option value="mark_resolved">Mark as Resolved</option>
                  <option value="mark_urgent">Mark as Urgent</option>
                  <option value="delete">Delete Selected</option>
                </select>
                <button 
                  className="btn-outline"
                  onClick={() => setSelectedComments([])}
                >
                  Clear Selection
                </button>
              </div>
            </div>
          )}

          {/* Comments Grid */}
          <div className="comment-grid">
            {filteredComments.length > 0 ? (
              filteredComments.map((comment) => (
                <div 
                  key={comment.id} 
                  className={`comment-card ${selectedComments.includes(comment.id) ? 'selected' : ''}`}
                >
                  <div className="comment-selector">
                    <input 
                      type="checkbox"
                      checked={selectedComments.includes(comment.id)}
                      onChange={() => handleSelectComment(comment.id)}
                    />
                  </div>

                  <div className="comment-content">
                    <div className="comment-header">
                      <div className="user-info">
                        <div className="avatar">
                          {comment.name.charAt(0)}
                          {comment.verified && <span className="verified-badge">✓</span>}
                        </div>
                        <div>
                          <h4>{comment.name}</h4>
                          <p className="location">{comment.location} • {comment.timestamp}</p>
                        </div>
                      </div>
                      <div className="sentiment-badge">
                        <span className={`tag ${comment.sentiment.toLowerCase()}`}>
                          {comment.sentiment}
                        </span>
                        <span className={`status-tag ${comment.status.toLowerCase().replace(' ', '-')}`}>
                          {comment.status}
                        </span>
                      </div>
                    </div>

                    <h5 className="section-title">{comment.section}</h5>
                    <p className="comment-text">{comment.text}</p>

                    <div className="comment-tags">
                      {comment.tags.map(tag => (
                        <span key={tag} className="tag-item">{tag}</span>
                      ))}
                    </div>

                    <div className="comment-meta">
                      <div className="meta-item">
                        <span className="meta-label">Priority:</span>
                        <span className={`priority ${comment.priority.toLowerCase()}`}>
                          {comment.priority}
                        </span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-label">Stakeholder:</span>
                        <span>{comment.stakeholderType}</span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-label">Influence:</span>
                        <span className="influence-score">{comment.influenceScore}/100</span>
                      </div>
                      {comment.assignedTo && (
                        <div className="meta-item">
                          <span className="meta-label">Assigned to:</span>
                          <span className="assigned-to">{comment.assignedTo}</span>
                        </div>
                      )}
                    </div>

                    <div className="card-actions">
                      <div className="engagement">
                        <button 
                          className="upvote-btn"
                          onClick={() => handleUpvote(comment.id)}
                        >
                          Upvotes: {comment.upvotes}
                        </button>
                        <span className="reply-count">Replies: {comment.replies}</span>
                      </div>
                      <div className="action-buttons">
                        <button 
                          className="btn-secondary"
                          onClick={() => openAssignModal(comment.id)}
                        >
                          {comment.assignedTo ? "Reassign" : "Assign"}
                        </button>
                        <button 
                          className="btn-outline"
                          onClick={() => openReviewModal(comment.id)}
                        >
                          Review
                        </button>
                        <button 
                          className="btn-outline"
                          onClick={() => setSelectedComment(comment)}
                        >
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-comments">
                <h3>No comments found</h3>
                <p>Try adjusting your filters or search terms</p>
                <button 
                  className="btn-primary"
                  onClick={clearAllFilters}
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Assign Modal */}
      {showAssignModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Assign Comment</h2>
              <button 
                className="close-btn"
                onClick={() => setShowAssignModal(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Assign to Team</label>
                <select 
                  value={assignData.assignee}
                  onChange={(e) => setAssignData({...assignData, assignee: e.target.value})}
                >
                  <option value="">Select a team...</option>
                  {teams.map(team => (
                    <option key={team} value={team}>{team}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Additional Notes (Optional)</label>
                <textarea 
                  value={assignData.note}
                  onChange={(e) => setAssignData({...assignData, note: e.target.value})}
                  placeholder="Add any specific instructions..."
                  rows="3"
                />
              </div>
              <div className="modal-actions">
                <button 
                  className="btn-outline"
                  onClick={() => setShowAssignModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn-primary"
                  onClick={submitAssignment}
                  disabled={!assignData.assignee}
                >
                  Assign Comment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Review Modal */}
      {showReviewModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Review Comment</h2>
              <button 
                className="close-btn"
                onClick={() => setShowReviewModal(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Status</label>
                <select 
                  value={reviewData.status}
                  onChange={(e) => setReviewData({...reviewData, status: e.target.value})}
                >
                  <option value="New">New</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
              <div className="form-group">
                <label>Response</label>
                <textarea 
                  value={reviewData.response}
                  onChange={(e) => setReviewData({...reviewData, response: e.target.value})}
                  placeholder="Type your response to the stakeholder..."
                  rows="6"
                />
              </div>
              <div className="modal-actions">
                <button 
                  className="btn-outline"
                  onClick={() => setShowReviewModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn-primary"
                  onClick={submitReview}
                >
                  Save Review
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Comment Detail Modal */}
      {selectedComment && (
        <div className="modal-overlay">
          <div className="modal-content large">
            <div className="modal-header">
              <h2>Comment Details</h2>
              <button 
                className="close-btn"
                onClick={() => setSelectedComment(null)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="detail-view">
                <div className="detail-section">
                  <h3>Stakeholder Information</h3>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <label>Name</label>
                      <span>{selectedComment.name}</span>
                    </div>
                    <div className="detail-item">
                      <label>Location</label>
                      <span>{selectedComment.location}</span>
                    </div>
                    <div className="detail-item">
                      <label>Stakeholder Type</label>
                      <span>{selectedComment.stakeholderType}</span>
                    </div>
                    <div className="detail-item">
                      <label>Influence Score</label>
                      <span className="influence-score">{selectedComment.influenceScore}/100</span>
                    </div>
                  </div>
                </div>

                <div className="detail-section">
                  <h3>Comment Analysis</h3>
                  <div className="comment-analysis">
                    <div className="analysis-item">
                      <label>Sentiment</label>
                      <span className={`tag ${selectedComment.sentiment.toLowerCase()}`}>
                        {selectedComment.sentiment}
                      </span>
                    </div>
                    <div className="analysis-item">
                      <label>Priority</label>
                      <span className={`priority ${selectedComment.priority.toLowerCase()}`}>
                        {selectedComment.priority}
                      </span>
                    </div>
                    <div className="analysis-item">
                      <label>Status</label>
                      <span className={`status-tag ${selectedComment.status.toLowerCase().replace(' ', '-')}`}>
                        {selectedComment.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="detail-section">
                  <h3>Comment Text</h3>
                  <div className="comment-text-detail">
                    <h4>{selectedComment.section}</h4>
                    <p>{selectedComment.text}</p>
                  </div>
                  <div className="comment-tags">
                    {selectedComment.tags.map(tag => (
                      <span key={tag} className="tag-item">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="detail-actions">
                  <button 
                    className="btn-primary"
                    onClick={() => {
                      setSelectedComment(null);
                      openAssignModal(selectedComment.id);
                    }}
                  >
                    Assign
                  </button>
                  <button 
                    className="btn-outline"
                    onClick={() => {
                      setSelectedComment(null);
                      openReviewModal(selectedComment.id);
                    }}
                  >
                    Review
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentDashboard;