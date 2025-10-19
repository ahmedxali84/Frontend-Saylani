import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddVitals = () => {
  const navigate = useNavigate();
  const [vitals, setVitals] = useState({
    bp: '',
    sugar: '',
    weight: '',
    date: new Date().toISOString().split('T')[0]
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitProgress, setSubmitProgress] = useState(0);

  const recentVitals = [
    {
      id: 1,
      date: '2024-01-15',
      bp: '120/80',
      sugar: '98',
      weight: '70',
      status: 'normal',
      isLatest: true
    },
    {
      id: 2,
      date: '2024-01-14',
      bp: '118/78',
      sugar: '102',
      weight: '70.5',
      status: 'normal'
    },
    {
      id: 3,
      date: '2024-01-13',
      bp: '125/85',
      sugar: '110',
      weight: '71',
      status: 'elevated'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'normal': return 'from-green-500 to-emerald-500';
      case 'elevated': return 'from-orange-500 to-amber-500';
      case 'high': return 'from-red-500 to-rose-500';
      default: return 'from-gray-500 to-gray-400';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'normal': return 'Normal';
      case 'elevated': return 'Elevated';
      case 'high': return 'High';
      default: return 'Unknown';
    }
  };

  const simulateSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitProgress(0);

    const interval = setInterval(() => {
      setSubmitProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsSubmitting(false);
            // Reset form
            setVitals({
              bp: '',
              sugar: '',
              weight: '',
              date: new Date().toISOString().split('T')[0]
            });
            setSubmitProgress(0);
          }, 1000);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  const handleInputChange = (field, value) => {
    setVitals(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const getBpStatus = (bp) => {
    if (!bp) return 'normal';
    const [systolic, diastolic] = bp.split('/').map(Number);
    if (systolic >= 140 || diastolic >= 90) return 'high';
    if (systolic >= 120 || diastolic >= 80) return 'elevated';
    return 'normal';
  };

  const getSugarStatus = (sugar) => {
    if (!sugar) return 'normal';
    const value = parseInt(sugar);
    if (value >= 126) return 'high';
    if (value >= 100) return 'elevated';
    return 'normal';
  };

  return (
    <div className="add-vitals-page">
      {/* Header */}
      <div className="vitals-header">
        <div className="header-content">
          <div className="header-main">
            <div className="breadcrumb">Health Tracking / Add Vitals</div>
            <h1 className="page-title">Track Your Vitals</h1>
            <p className="page-subtitle">
              Monitor and record your essential health metrics with AI-powered insights
            </p>
          </div>
          <div className="header-features">
            <div className="feature-pill">
              <div className="feature-icon">📊</div>
              <span>Real-time Analysis</span>
            </div>
            <div className="feature-pill">
              <div className="feature-icon">📈</div>
              <span>Trend Tracking</span>
            </div>
            <div className="feature-pill">
              <div className="feature-icon">🔔</div>
              <span>Smart Alerts</span>
            </div>
          </div>
        </div>
      </div>

      <div className="vitals-content">
        <div className="content-grid">
          {/* Left Column - Add Vitals Form */}
          <div className="left-column">
            <div className="form-card">
              <div className="card-header">
                <div className="card-header-main">
                  <h3 className="card-title">Add New Vitals</h3>
                  <div className="card-badge">Essential Metrics</div>
                </div>
                <p className="card-subtitle">
                  Record your daily health measurements for better monitoring
                </p>
              </div>

              <form onSubmit={simulateSubmit} className="vitals-form">
                <div className="form-grid">
                  {/* Blood Pressure */}
                  <div className="form-group">
                    <label className="form-label">
                      Blood Pressure
                      <span className="label-hint">(Systolic/Diastolic)</span>
                    </label>
                    <div className="input-wrapper">
                      <input
                        type="text"
                        placeholder="120/80"
                        value={vitals.bp}
                        onChange={(e) => handleInputChange('bp', e.target.value)}
                        className="form-input"
                        required
                      />
                      {vitals.bp && (
                        <div className={`status-indicator ${getBpStatus(vitals.bp)}`}>
                          {getStatusText(getBpStatus(vitals.bp))}
                        </div>
                      )}
                    </div>
                    <div className="input-guide">
                      Normal: 120/80 mmHg or below
                    </div>
                  </div>

                  {/* Blood Sugar */}
                  <div className="form-group">
                    <label className="form-label">
                      Blood Sugar
                      <span className="label-hint">(mg/dL)</span>
                    </label>
                    <div className="input-wrapper">
                      <input
                        type="number"
                        placeholder="98"
                        value={vitals.sugar}
                        onChange={(e) => handleInputChange('sugar', e.target.value)}
                        className="form-input"
                        required
                      />
                      {vitals.sugar && (
                        <div className={`status-indicator ${getSugarStatus(vitals.sugar)}`}>
                          {getStatusText(getSugarStatus(vitals.sugar))}
                        </div>
                      )}
                    </div>
                    <div className="input-guide">
                      Normal fasting: 70-100 mg/dL
                    </div>
                  </div>

                  {/* Weight */}
                  <div className="form-group">
                    <label className="form-label">
                      Weight
                      <span className="label-hint">(kg)</span>
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      placeholder="70.5"
                      value={vitals.weight}
                      onChange={(e) => handleInputChange('weight', e.target.value)}
                      className="form-input"
                      required
                    />
                    <div className="input-guide">
                      Enter your current weight in kilograms
                    </div>
                  </div>

                  {/* Date */}
                  <div className="form-group">
                    <label className="form-label">Date of Measurement</label>
                    <input
                      type="date"
                      value={vitals.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                {/* Submit Progress */}
                {isSubmitting && (
                  <div className="submit-progress">
                    <div className="progress-header">
                      <span className="progress-text">Saving vitals...</span>
                      <span className="progress-percent">{submitProgress}%</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ width: `${submitProgress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="form-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => navigate('/dashboard')}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={`btn-primary ${isSubmitting ? 'submitting' : ''}`}
                    disabled={isSubmitting || !vitals.bp || !vitals.sugar || !vitals.weight || !vitals.date}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="btn-spinner"></div>
                        Saving... {submitProgress}%
                      </>
                    ) : (
                      <>
                        <span className="btn-icon">💾</span>
                        Save Vitals
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Health Tips Card */}
            <div className="tips-card">
              <div className="card-header">
                <h3 className="card-title">💡 Measurement Tips</h3>
              </div>
              <div className="tips-list">
                <div className="tip-item">
                  <span className="tip-icon">🕒</span>
                  <div className="tip-content">
                    <span className="tip-title">Best Time</span>
                    <span className="tip-description">Measure BP in the morning before medication</span>
                  </div>
                </div>
                <div className="tip-item">
                  <span className="tip-icon">🪑</span>
                  <div className="tip-content">
                    <span className="tip-title">Proper Position</span>
                    <span className="tip-description">Sit quietly for 5 minutes before measurement</span>
                  </div>
                </div>
                <div className="tip-item">
                  <span className="tip-icon">⚖️</span>
                  <div className="tip-content">
                    <span className="tip-title">Consistent Timing</span>
                    <span className="tip-description">Weigh yourself at the same time daily</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Recent Vitals & Analytics */}
          <div className="right-column">
            {/* Recent Vitals Card */}
            <div className="recent-card">
              <div className="card-header">
                <div className="card-header-main">
                  <h3 className="card-title">Recent Vitals</h3>
                  <div className="card-badge">{recentVitals.length} records</div>
                </div>
                <p className="card-subtitle">
                  Your latest health measurements and trends
                </p>
              </div>

              <div className="vitals-list">
                {recentVitals.map((record) => (
                  <div key={record.id} className="vital-record">
                    <div className="record-header">
                      <div className="record-date">{record.date}</div>
                      {record.isLatest && (
                        <div className="latest-badge">Latest</div>
                      )}
                    </div>
                    
                    <div className="record-metrics">
                      <div className="metric">
                        <span className="metric-label">BP</span>
                        <span className="metric-value">{record.bp}</span>
                        <div className={`metric-status ${record.status}`}>
                          <div className={`status-dot ${getStatusColor(record.status)}`}></div>
                          {getStatusText(record.status)}
                        </div>
                      </div>
                      
                      <div className="metric">
                        <span className="metric-label">Sugar</span>
                        <span className="metric-value">{record.sugar} mg/dL</span>
                      </div>
                      
                      <div className="metric">
                        <span className="metric-label">Weight</span>
                        <span className="metric-value">{record.weight} kg</span>
                      </div>
                    </div>
                    
                    <div className="record-actions">
                      <button className="action-btn">View Details</button>
                      <button className="action-btn">Export</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Health Summary Card */}
            <div className="summary-card">
              <div className="card-header">
                <h3 className="card-title">Health Summary</h3>
              </div>
              
              <div className="summary-content">
                <div className="summary-stats">
                  <div className="stat">
                    <div className="stat-value">3</div>
                    <div className="stat-label">Records This Week</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">120/80</div>
                    <div className="stat-label">Average BP</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">70kg</div>
                    <div className="stat-label">Current Weight</div>
                  </div>
                </div>
                
                <div className="trend-indicator">
                  <div className="trend-header">
                    <span className="trend-title">Overall Trend</span>
                    <span className="trend-status positive">Stable</span>
                  </div>
                  <div className="trend-bar">
                    <div className="trend-fill positive" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="actions-card">
              <div className="card-header">
                <h3 className="card-title">Quick Actions</h3>
              </div>
              
              <div className="actions-grid">
                <button className="action-card">
                  <span className="action-icon">📊</span>
                  <span className="action-label">View Trends</span>
                </button>
                <button className="action-card">
                  <span className="action-icon">📤</span>
                  <span className="action-label">Export Data</span>
                </button>
                <button className="action-card">
                  <span className="action-icon">👨‍⚕️</span>
                  <span className="action-label">Share with Doctor</span>
                </button>
                <button className="action-card">
                  <span className="action-icon">🔔</span>
                  <span className="action-label">Set Reminders</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .add-vitals-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
          color: white;
        }

        /* Header */
        .vitals-header {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          padding: 2rem 0 1.5rem;
        }

        .header-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .breadcrumb {
          font-size: 0.875rem;
          color: #94a3b8;
          margin-bottom: 0.5rem;
        }

        .page-title {
          font-size: 2.25rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          background: linear-gradient(135deg, #10b981, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .page-subtitle {
          color: #94a3b8;
          font-size: 1.125rem;
          line-height: 1.6;
        }

        .header-features {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .feature-pill {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          font-size: 0.875rem;
          color: #e2e8f0;
        }

        /* Main Content */
        .vitals-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        .content-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }

        /* Cards */
        .form-card,
        .tips-card,
        .recent-card,
        .summary-card,
        .actions-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 2rem;
          margin-bottom: 2rem;
          transition: all 0.3s ease;
        }

        .form-card:hover,
        .recent-card:hover {
          border-color: rgba(255, 255, 255, 0.12);
          transform: translateY(-2px);
        }

        .card-header {
          margin-bottom: 1.5rem;
        }

        .card-header-main {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .card-title {
          font-size: 1.375rem;
          font-weight: 600;
          color: white;
        }

        .card-badge {
          background: linear-gradient(135deg, #10b981, #3b82f6);
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.875rem;
          font-weight: 600;
        }

        .card-subtitle {
          color: #94a3b8;
          font-size: 0.9rem;
          line-height: 1.5;
        }

        /* Form Styles */
        .vitals-form {
          display: grid;
          gap: 2rem;
        }

        .form-grid {
          display: grid;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .form-label {
          font-size: 0.9rem;
          font-weight: 600;
          color: white;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .label-hint {
          font-size: 0.8rem;
          color: #94a3b8;
          font-weight: normal;
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .form-input {
          flex: 1;
          padding: 0.875rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          color: white;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .form-input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
          background: rgba(255, 255, 255, 0.08);
        }

        .input-guide {
          font-size: 0.8rem;
          color: #94a3b8;
        }

        /* Status Indicators */
        .status-indicator {
          padding: 0.375rem 0.75rem;
          border-radius: 8px;
          font-size: 0.75rem;
          font-weight: 600;
          white-space: nowrap;
        }

        .status-indicator.normal {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.2);
        }

        .status-indicator.elevated {
          background: rgba(245, 158, 11, 0.1);
          color: #f59e0b;
          border: 1px solid rgba(245, 158, 11, 0.2);
        }

        .status-indicator.high {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.2);
        }

        /* Submit Progress */
        .submit-progress {
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .progress-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }

        .progress-text {
          font-size: 0.9rem;
          color: #94a3b8;
        }

        .progress-percent {
          font-size: 0.9rem;
          font-weight: 600;
          color: #10b981;
        }

        .progress-bar {
          height: 8px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(135deg, #10b981, #3b82f6);
          border-radius: 4px;
          transition: width 0.3s ease;
          box-shadow: 0 2px 8px rgba(16, 185, 129, 0.3);
        }

        /* Form Actions */
        .form-actions {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 1rem;
        }

        .btn-primary,
        .btn-secondary {
          padding: 1rem 1.5rem;
          border: none;
          border-radius: 12px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .btn-primary {
          background: linear-gradient(135deg, #10b981, #3b82f6);
          color: white;
          box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
        }

        .btn-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(16, 185, 129, 0.4);
        }

        .btn-primary:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }

        .btn-secondary {
          background: rgba(255, 255, 255, 0.05);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .btn-secondary:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .btn-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid transparent;
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        /* Tips Card */
        .tips-list {
          display: grid;
          gap: 1rem;
        }

        .tip-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .tip-icon {
          font-size: 1.25rem;
          flex-shrink: 0;
        }

        .tip-content {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .tip-title {
          font-size: 0.9rem;
          font-weight: 600;
          color: white;
        }

        .tip-description {
          font-size: 0.8rem;
          color: #94a3b8;
          line-height: 1.4;
        }

        /* Recent Vitals List */
        .vitals-list {
          display: grid;
          gap: 1rem;
        }

        .vital-record {
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          transition: all 0.3s ease;
        }

        .vital-record:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.12);
        }

        .record-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .record-date {
          font-size: 0.9rem;
          font-weight: 600;
          color: white;
        }

        .latest-badge {
          background: linear-gradient(135deg, #10b981, #3b82f6);
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .record-metrics {
          display: grid;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .metric {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 8px;
        }

        .metric-label {
          font-size: 0.8rem;
          color: #94a3b8;
        }

        .metric-value {
          font-size: 0.9rem;
          font-weight: 600;
          color: white;
        }

        .metric-status {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          color: #94a3b8;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .record-actions {
          display: flex;
          gap: 0.75rem;
        }

        .action-btn {
          padding: 0.5rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          color: #94a3b8;
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .action-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }

        /* Summary Card */
        .summary-content {
          display: grid;
          gap: 1.5rem;
        }

        .summary-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        .stat {
          text-align: center;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 12px;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: white;
          margin-bottom: 0.25rem;
        }

        .stat-label {
          font-size: 0.8rem;
          color: #94a3b8;
        }

        .trend-indicator {
          padding: 1rem;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 12px;
        }

        .trend-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }

        .trend-title {
          font-size: 0.9rem;
          font-weight: 600;
          color: white;
        }

        .trend-status {
          font-size: 0.8rem;
          font-weight: 600;
          padding: 0.25rem 0.5rem;
          border-radius: 6px;
        }

        .trend-status.positive {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }

        .trend-bar {
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
          overflow: hidden;
        }

        .trend-fill {
          height: 100%;
          border-radius: 3px;
          transition: width 0.3s ease;
        }

        .trend-fill.positive {
          background: linear-gradient(135deg, #10b981, #3b82f6);
        }

        /* Quick Actions */
        .actions-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }

        .action-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          padding: 1.5rem 1rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .action-card:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.12);
          transform: translateY(-2px);
        }

        .action-icon {
          font-size: 1.5rem;
        }

        .action-label {
          font-size: 0.8rem;
          font-weight: 500;
          text-align: center;
        }

        /* Animations */
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .content-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .vitals-content {
            padding: 1rem;
          }
          
          .header-content {
            flex-direction: column;
            gap: 1.5rem;
            text-align: center;
          }
          
          .form-actions {
            grid-template-columns: 1fr;
          }
          
          .summary-stats {
            grid-template-columns: 1fr;
          }
          
          .actions-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default AddVitals;