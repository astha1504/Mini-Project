// Dashboard.jsx
import React, { useState, useEffect } from "react";
import "./Dashboard.css";

const Dashboard = () => {
  const [filters, setFilters] = useState({
    ministry: "all",
    category: "all",
    status: "all",
    search: ""
  });
  const [comments, setComments] = useState([]);
  const [selectedComment, setSelectedComment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [analytics, setAnalytics] = useState({
    totalComments: 1248,
    pendingReviews: 342,
    aiSummarized: 876,
    priorityItems: 120,
    avgResponseTime: "2.3 days",
    sentimentScore: "72% Positive"
  });
  const [trendingTopics, setTrendingTopics] = useState([]);

  // Mock data initialization
  useEffect(() => {
    const mockComments = [
      {
        id: "#101",
        ministry: "Corporate Affairs",
        category: "Taxation",
        comment: "Need clarity on compliance rules for foreign investments in the new policy framework.",
        status: "open",
        priority: "high",
        date: "2024-01-15",
        sentiment: "neutral",
        aiSummary: "Stakeholder seeks clarification on compliance requirements for international investors under new regulations.",
        response: "",
        tags: ["compliance", "foreign investment"]
      },
      {
        id: "#102",
        ministry: "Finance",
        category: "Investments",
        comment: "Policy update required for startup funding regulations to support early-stage companies.",
        status: "in-progress",
        priority: "high",
        date: "2024-01-14",
        sentiment: "positive",
        aiSummary: "Recommendation to revise funding guidelines to better accommodate startup ecosystem needs.",
        response: "Under review by policy team",
        tags: ["startup", "funding", "policy"]
      },
      {
        id: "#103",
        ministry: "Corporate Affairs",
        category: "Corporate Law",
        comment: "Simplify company registration process to reduce time and documentation requirements.",
        status: "resolved",
        priority: "medium",
        date: "2024-01-13",
        sentiment: "positive",
        aiSummary: "Suggestion to streamline business registration procedures for faster incorporation.",
        response: "Implemented in new portal update",
        tags: ["registration", "simplification"]
      },
      {
        id: "#104",
        ministry: "Finance",
        category: "Taxation",
        comment: "Concerns about double taxation provisions affecting cross-border transactions.",
        status: "open",
        priority: "critical",
        date: "2024-01-15",
        sentiment: "negative",
        aiSummary: "Urgent review needed for double taxation clauses impacting international business operations.",
        response: "",
        tags: ["taxation", "international", "urgent"]
      },
      {
        id: "#105",
        ministry: "Corporate Affairs",
        category: "Compliance",
        comment: "Request for extension of compliance deadline due to current economic conditions.",
        status: "in-progress",
        priority: "medium",
        date: "2024-01-14",
        sentiment: "neutral",
        aiSummary: "Industry request for compliance timeline adjustment considering market challenges.",
        response: "Being discussed with legal team",
        tags: ["deadline", "extension", "compliance"]
      }
    ];

    const mockTrendingTopics = [
      { topic: "Tax Compliance", count: 45, trend: "up" },
      { topic: "Startup Funding", count: 32, trend: "up" },
      { topic: "Foreign Investment", count: 28, trend: "stable" },
      { topic: "Company Registration", count: 21, trend: "down" }
    ];

    setComments(mockComments);
    setTrendingTopics(mockTrendingTopics);
  }, []);

  // Filter comments based on current filters
  const filteredComments = comments.filter(comment => {
    return (
      (filters.ministry === "all" || comment.ministry === filters.ministry) &&
      (filters.category === "all" || comment.category === filters.category) &&
      (filters.status === "all" || comment.status === filters.status) &&
      (filters.search === "" || 
       comment.comment.toLowerCase().includes(filters.search.toLowerCase()) ||
       comment.aiSummary.toLowerCase().includes(filters.search.toLowerCase()))
    );
  });

  // Handle filter changes
  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  // Handle actions
  const handleReview = (comment) => {
    setSelectedComment(comment);
    setShowModal(true);
  };

  const handleStatusChange = (commentId, newStatus) => {
    setComments(prev => prev.map(comment => 
      comment.id === commentId ? { ...comment, status: newStatus } : comment
    ));
  };

  const handleAddResponse = (commentId, response) => {
    setComments(prev => prev.map(comment => 
      comment.id === commentId ? { ...comment, response } : comment
    ));
  };

  const handleExportData = () => {
    const exportData = {
      filters,
      analytics,
      comments: filteredComments,
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `comments-export-${new Date().getTime()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getPriorityBadge = (priority) => {
    const styles = {
      critical: { background: "#fee2e2", color: "#b91c1c" },
      high: { background: "#fef3c7", color: "#b45309" },
      medium: { background: "#dbeafe", color: "#1e40af" },
      low: { background: "#dcfce7", color: "#15803d" }
    };
    return styles[priority] || styles.medium;
  };

  const getSentimentIcon = (sentiment) => {
    const icons = {
      positive: "↑",
      negative: "↓",
      neutral: "→"
    };
    return icons[sentiment] || "→";
  };

  return (
    <div className="dashboard">
      {/* Enhanced Filter Row */}
      <div className="filter-section">
        <div className="filter-row">
          <select 
            value={filters.ministry} 
            onChange={(e) => handleFilterChange("ministry", e.target.value)}
          >
            <option value="all">All Ministries</option>
            <option value="Corporate Affairs">Corporate Affairs</option>
            <option value="Finance">Finance</option>
            <option value="Commerce">Commerce</option>
          </select>
          
          <select 
            value={filters.category} 
            onChange={(e) => handleFilterChange("category", e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="Taxation">Taxation</option>
            <option value="Investments">Investments</option>
            <option value="Corporate Law">Corporate Law</option>
            <option value="Compliance">Compliance</option>
          </select>
          
          <select 
            value={filters.status} 
            onChange={(e) => handleFilterChange("status", e.target.value)}
          >
            <option value="all">Status: All</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
          
          <input 
            type="text" 
            placeholder="Search by keywords, topics, or sentiment..." 
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
          />
          
          <button className="filter-btn">Apply Filters</button>
          <button className="filter-btn secondary" onClick={handleExportData}>
            Export Data
          </button>
        </div>

        {/* Quick Stats */}
        <div className="quick-stats">
          <span>Showing {filteredComments.length} of {comments.length} comments</span>
          <span>•</span>
          <span>{comments.filter(c => c.status === 'open').length} require attention</span>
          <span>•</span>
          <span>{comments.filter(c => c.priority === 'critical').length} critical items</span>
        </div>
      </div>

      {/* Enhanced Summary Cards */}
      <div className="card-grid">
        <div className="card">
          <h3>Total Comments</h3>
          <p>{analytics.totalComments}</p>
          <div className="card-trend">+12% from last week</div>
        </div>
        <div className="card">
          <h3>Pending Reviews</h3>
          <p>{analytics.pendingReviews}</p>
          <div className="card-trend warning">5% increase</div>
        </div>
        <div className="card">
          <h3>AI Summarized</h3>
          <p>{analytics.aiSummarized}</p>
          <div className="card-trend">94% accuracy</div>
        </div>
        <div className="card">
          <h3>Priority Items</h3>
          <p>{analytics.priorityItems}</p>
          <div className="card-trend warning">8 urgent</div>
        </div>
        <div className="card">
          <h3>Avg Response Time</h3>
          <p>{analytics.avgResponseTime}</p>
          <div className="card-trend">Improving</div>
        </div>
        <div className="card">
          <h3>Sentiment Score</h3>
          <p>{analytics.sentimentScore}</p>
          <div className="card-trend">Mostly positive</div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="dashboard-content">
        {/* Main Table */}
        <div className="table-section">
          <div className="section-header">
            <h2>Recent Comments</h2>
            <div className="table-actions">
              <button className="btn primary">Bulk Actions</button>
              <button className="btn secondary">Refresh Data</button>
            </div>
          </div>
          
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Ministry</th>
                  <th>Category</th>
                  <th>Comment Preview</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredComments.map(comment => (
                  <tr key={comment.id}>
                    <td>{comment.id}</td>
                    <td>{comment.ministry}</td>
                    <td>{comment.category}</td>
                    <td>
                      <div className="comment-preview">
                        <div className="comment-text">{comment.comment}</div>
                        <div className="ai-summary">AI: {comment.aiSummary}</div>
                        <div className="comment-tags">
                          {comment.tags.map(tag => (
                            <span key={tag} className="tag">{tag}</span>
                          ))}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span 
                        className="priority-badge"
                        style={getPriorityBadge(comment.priority)}
                      >
                        {comment.priority}
                      </span>
                    </td>
                    <td>
                      <span className={`status ${comment.status}`}>
                        {comment.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn primary"
                          onClick={() => handleReview(comment)}
                        >
                          Review
                        </button>
                        {comment.status !== "resolved" && (
                          <button 
                            className="btn secondary"
                            onClick={() => handleStatusChange(comment.id, "resolved")}
                          >
                            Resolve
                          </button>
                        )}
                        <span className="sentiment-indicator">
                          {getSentimentIcon(comment.sentiment)}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar with Additional Features */}
        <div className="sidebar">
          {/* Trending Topics */}
          <div className="sidebar-card">
            <h3>Trending Topics</h3>
            <div className="topics-list">
              {trendingTopics.map(topic => (
                <div key={topic.topic} className="topic-item">
                  <span className="topic-name">{topic.topic}</span>
                  <span className="topic-count">{topic.count}</span>
                  <span className={`topic-trend ${topic.trend}`}>
                    {topic.trend === 'up' ? '↑' : topic.trend === 'down' ? '↓' : '→'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="sidebar-card">
            <h3>Quick Actions</h3>
            <div className="quick-actions">
              <button className="action-btn">Generate Weekly Report</button>
              <button className="action-btn">Assign to Team</button>
              <button className="action-btn">Schedule Follow-up</button>
              <button className="action-btn">View Analytics</button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="sidebar-card">
            <h3>Recent Activity</h3>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-text">3 new comments on Taxation</div>
                <div className="activity-time">2 hours ago</div>
              </div>
              <div className="activity-item">
                <div className="activity-text">Policy update completed</div>
                <div className="activity-time">5 hours ago</div>
              </div>
              <div className="activity-item">
                <div className="activity-text">Weekly report generated</div>
                <div className="activity-time">1 day ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {showModal && selectedComment && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Comment Details - {selectedComment.id}</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-content">
              <div className="detail-section">
                <h4>Original Comment</h4>
                <p>{selectedComment.comment}</p>
              </div>
              <div className="detail-section">
                <h4>AI Summary</h4>
                <p>{selectedComment.aiSummary}</p>
              </div>
              <div className="detail-section">
                <h4>Response</h4>
                <textarea 
                  placeholder="Add your response..."
                  value={selectedComment.response}
                  onChange={(e) => handleAddResponse(selectedComment.id, e.target.value)}
                />
              </div>
              <div className="modal-actions">
                <button className="btn primary">Save Response</button>
                <button className="btn secondary">Assign to Colleague</button>
                <button className="btn secondary" onClick={() => setShowModal(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;