import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { 
      path: '/dashboard', 
      label: 'Dashboard', 
      urdu: 'ڈیش بورڈ', 
      icon: '📊',
      description: 'Your health overview'
    },
    { 
      path: '/upload', 
      label: 'Upload Report', 
      urdu: 'رپورٹ اپ لوڈ', 
      icon: '📄',
      description: 'Upload medical reports'
    },
    { 
      path: '/vitals', 
      label: 'Vitals', 
      urdu: 'حیاتیات', 
      icon: '❤️',
      description: 'Track health metrics'
    },
    { 
      path: '/timeline', 
      label: 'Timeline', 
      urdu: 'ٹائم لائن', 
      icon: '📅',
      description: 'Health journey'
    },
    { 
      path: '/settings', 
      label: 'Settings', 
      urdu: 'ترتیبات', 
      icon: '⚙️',
      description: 'Customize app'
    }
  ];

  const userMenuItems = [
    { label: 'My Profile', urdu: 'میری پروفائل', icon: '👤', action: () => navigate('/profile') },
    { label: 'Health Goals', urdu: 'صحت کے مقاصد', icon: '🎯', action: () => navigate('/goals') },
    { label: 'Medical History', urdu: 'طبی تاریخ', icon: '📋', action: () => navigate('/history') },
    { label: 'Family Access', urdu: 'خاندانی رسائی', icon: '👨‍👩‍👧‍👦', action: () => navigate('/family') },
    { label: 'Subscription', urdu: 'سبسکرپشن', icon: '💎', action: () => navigate('/premium') }
  ];

  const isActive = (path) => location.pathname === path;

  const notificationItems = [
    { id: 1, message: 'New report analysis ready', time: '2 min ago', unread: true, type: 'report' },
    { id: 2, message: 'Time to log your vitals', time: '1 hour ago', unread: true, type: 'reminder' },
    { id: 3, message: 'Weekly health summary available', time: '2 hours ago', unread: false, type: 'summary' }
  ];

  return (
    <>
      <header className={`header-enhanced ${isScrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          {/* Logo Section */}
          <div 
            className="logo-section"
            onClick={() => navigate('/dashboard')}
            role="button"
            tabIndex={0}
          >
            <div className="logo-main">
              <div className="logo-icon-enhanced">
                <div className="logo-inner">
                  <span className="logo-pulse">❤️</span>
                </div>
                <div className="logo-glow"></div>
              </div>
              <div className="logo-text-enhanced">
                <h1 className="logo-title">HealthMate</h1>
                <p className="logo-subtitle">Sehat ka Smart Dost</p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="nav-enhanced">
            <ul className="nav-list">
              {navItems.map((item) => (
                <li key={item.path} className="nav-item-enhanced">
                  <button
                    className={`nav-link-enhanced ${isActive(item.path) ? 'active' : ''}`}
                    onClick={() => navigate(item.path)}
                    onMouseEnter={() => setActiveDropdown(item.path)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <span className="nav-icon">{item.icon}</span>
                    <span className="nav-text">
                      <span className="nav-label">{item.label}</span>
                      <span className="nav-urdu">{item.urdu}</span>
                    </span>
                    <div className="nav-indicator"></div>
                  </button>
                  
                  {/* Hover Dropdown */}
                  <div className={`nav-dropdown ${activeDropdown === item.path ? 'active' : ''}`}>
                    <div className="dropdown-content">
                      <div className="dropdown-icon">{item.icon}</div>
                      <div>
                        <h3>{item.label}</h3>
                        <p>{item.description}</p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Actions */}
          <div className="header-actions">
            {/* Search Bar */}
            <div className="search-container">
              <div className="search-box">
                <span className="search-icon">🔍</span>
                <input 
                  type="text" 
                  placeholder="Search reports, vitals..." 
                  className="search-input"
                />
                <div className="search-shortcut">⌘K</div>
              </div>
            </div>

            {/* Notifications */}
            <div className="action-group">
              <div className="notification-container">
                <button 
                  className="action-btn notification-btn"
                  onClick={() => setActiveDropdown(activeDropdown === 'notifications' ? null : 'notifications')}
                >
                  <span className="action-icon">🔔</span>
                  <span className="notification-badge">3</span>
                </button>

                {/* Notifications Dropdown */}
                {activeDropdown === 'notifications' && (
                  <div className="dropdown-panel notification-panel">
                    <div className="dropdown-header">
                      <h3>Notifications - اطلاعات</h3>
                      <button className="mark-all-read">Mark all read</button>
                    </div>
                    <div className="notification-list">
                      {notificationItems.map(notification => (
                        <div key={notification.id} className={`notification-item ${notification.unread ? 'unread' : ''}`}>
                          <div className="notification-icon">
                            {notification.type === 'report' ? '📄' : 
                             notification.type === 'reminder' ? '⏰' : '📊'}
                          </div>
                          <div className="notification-content">
                            <p className="notification-message">{notification.message}</p>
                            <span className="notification-time">{notification.time}</span>
                          </div>
                          {notification.unread && <div className="unread-dot"></div>}
                        </div>
                      ))}
                    </div>
                    <div className="dropdown-footer">
                      <button className="view-all-btn">View all notifications</button>
                    </div>
                  </div>
                )}
              </div>

              {/* User Menu */}
              <div className="user-menu-container">
                <button 
                  className="user-avatar-btn"
                  onClick={() => setActiveDropdown(activeDropdown === 'user' ? null : 'user')}
                >
                  <div className="user-avatar">
                    <div className="avatar-image">
                      <span>U</span>
                    </div>
                    <div className="avatar-status"></div>
                  </div>
                  <span className="user-name">User</span>
                  <span className="dropdown-arrow">⌄</span>
                </button>

                {/* User Dropdown */}
                {activeDropdown === 'user' && (
                  <div className="dropdown-panel user-panel">
                    <div className="user-info">
                      <div className="user-avatar-large">
                        <span>U</span>
                      </div>
                      <div className="user-details">
                        <h3>User Name</h3>
                        <p>user@healthmate.com</p>
                        <div className="user-plan">
                          <span className="plan-badge">Premium</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="dropdown-divider"></div>
                    
                    <div className="dropdown-menu">
                      {userMenuItems.map((item, index) => (
                        <button 
                          key={index}
                          className="dropdown-item"
                          onClick={item.action}
                        >
                          <span className="item-icon">{item.icon}</span>
                          <div className="item-content">
                            <span className="item-label">{item.label}</span>
                            <span className="item-urdu">{item.urdu}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                    
                    <div className="dropdown-divider"></div>
                    
                    <div className="dropdown-menu">
                      <button className="dropdown-item">
                        <span className="item-icon">🛠️</span>
                        <div className="item-content">
                          <span className="item-label">Settings</span>
                          <span className="item-urdu">ترتیبات</span>
                        </div>
                      </button>
                      <button className="dropdown-item">
                        <span className="item-icon">🌙</span>
                        <div className="item-content">
                          <span className="item-label">Dark Mode</span>
                          <span className="item-urdu">ڈارک موڈ</span>
                        </div>
                      </button>
                      <button className="dropdown-item logout-btn">
                        <span className="item-icon">🚪</span>
                        <div className="item-content">
                          <span className="item-label">Logout</span>
                          <span className="item-urdu">لاگ آؤٹ</span>
                        </div>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Action */}
              <button className="quick-action-btn">
                <span className="action-plus">+</span>
                <span className="action-text">New</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className={`menu-icon ${isMenuOpen ? 'open' : ''}`}>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
          <div className="mobile-nav-content">
            <div className="mobile-user-info">
              <div className="mobile-user-avatar">
                <span>U</span>
              </div>
              <div>
                <h3>User Name</h3>
                <p>user@healthmate.com</p>
              </div>
            </div>

            <div className="mobile-nav-list">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  className={`mobile-nav-item ${isActive(item.path) ? 'active' : ''}`}
                  onClick={() => {
                    navigate(item.path);
                    setIsMenuOpen(false);
                  }}
                >
                  <span className="mobile-nav-icon">{item.icon}</span>
                  <div className="mobile-nav-text">
                    <span className="mobile-nav-label">{item.label}</span>
                    <span className="mobile-nav-urdu">{item.urdu}</span>
                  </div>
                  {isActive(item.path) && <div className="mobile-nav-indicator"></div>}
                </button>
              ))}
            </div>

            <div className="mobile-nav-footer">
              <button className="mobile-nav-action">
                <span>🌙</span>
                <span>Dark Mode</span>
              </button>
              <button className="mobile-nav-action logout">
                <span>🚪</span>
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Overlay for mobile menu */}
      {isMenuOpen && (
        <div 
          className="mobile-overlay"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}

      <style jsx>{`
        .header-enhanced {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .header-enhanced.scrolled {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(30px);
          border-bottom-color: rgba(0, 0, 0, 0.1);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .header-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0.75rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
        }

        /* Logo Section */
        .logo-section {
          flex-shrink: 0;
          cursor: pointer;
        }

        .logo-main {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .logo-icon-enhanced {
          position: relative;
          width: 3rem;
          height: 3rem;
        }

        .logo-inner {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #10b981, #3b82f6, #8b5cf6);
          border-radius: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          color: white;
          position: relative;
          z-index: 2;
          box-shadow: 0 8px 32px rgba(16, 185, 129, 0.3);
          transition: all 0.3s ease;
        }

        .logo-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 120%;
          height: 120%;
          background: linear-gradient(135deg, #10b981, #3b82f6, #8b5cf6);
          border-radius: 1.5rem;
          filter: blur(12px);
          opacity: 0.4;
          animation: pulse-glow 2s ease-in-out infinite alternate;
        }

        @keyframes pulse-glow {
          0% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
          100% { opacity: 0.6; transform: translate(-50%, -50%) scale(1.05); }
        }

        .logo-pulse {
          animation: heartbeat 1.5s ease-in-out infinite;
        }

        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }

        .logo-text-enhanced h1 {
          font-size: 1.5rem;
          font-weight: 800;
          background: linear-gradient(135deg, #1e293b, #10b981);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.2;
        }

        .logo-text-enhanced p {
          font-size: 0.75rem;
          color: #64748b;
          font-weight: 500;
        }

        /* Navigation */
        .nav-enhanced {
          flex: 1;
          display: none;
        }

        @media (min-width: 1024px) {
          .nav-enhanced {
            display: block;
          }
        }

        .nav-list {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-item-enhanced {
          position: relative;
        }

        .nav-link-enhanced {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          background: transparent;
          border: none;
          border-radius: 0.75rem;
          color: #64748b;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.3s ease;
          position: relative;
          cursor: pointer;
        }

        .nav-link-enhanced:hover {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
          transform: translateY(-1px);
        }

        .nav-link-enhanced.active {
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
        }

        .nav-icon {
          font-size: 1.125rem;
        }

        .nav-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          line-height: 1.2;
        }

        .nav-label {
          font-size: 0.875rem;
          font-weight: 600;
        }

        .nav-urdu {
          font-size: 0.7rem;
          opacity: 0.7;
        }

        .nav-indicator {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #10b981, #3b82f6);
          transition: width 0.3s ease;
        }

        .nav-link-enhanced.active .nav-indicator {
          width: 80%;
        }

        /* Navigation Dropdown */
        .nav-dropdown {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%) translateY(10px);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          z-index: 1000;
        }

        .nav-dropdown.active {
          opacity: 1;
          visibility: visible;
          transform: translateX(-50%) translateY(0);
        }

        .dropdown-content {
          background: white;
          border-radius: 1rem;
          padding: 1rem;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          border: 1px solid rgba(0, 0, 0, 0.1);
          display: flex;
          align-items: center;
          gap: 0.75rem;
          min-width: 200px;
        }

        .dropdown-icon {
          font-size: 1.5rem;
          background: rgba(16, 185, 129, 0.1);
          padding: 0.5rem;
          border-radius: 0.75rem;
        }

        .dropdown-content h3 {
          margin: 0;
          font-size: 0.875rem;
          font-weight: 600;
          color: #1e293b;
        }

        .dropdown-content p {
          margin: 0.25rem 0 0 0;
          font-size: 0.75rem;
          color: #64748b;
        }

        /* Header Actions */
        .header-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        /* Search */
        .search-container {
          display: none;
        }

        @media (min-width: 768px) {
          .search-container {
            display: block;
          }
        }

        .search-box {
          position: relative;
          display: flex;
          align-items: center;
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 0.75rem;
          padding: 0.5rem 0.75rem;
          transition: all 0.3s ease;
        }

        .search-box:focus-within {
          border-color: #10b981;
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
        }

        .search-icon {
          margin-right: 0.5rem;
          opacity: 0.5;
        }

        .search-input {
          border: none;
          background: transparent;
          outline: none;
          width: 200px;
          font-size: 0.875rem;
        }

        .search-input::placeholder {
          color: #94a3b8;
        }

        .search-shortcut {
          font-size: 0.75rem;
          background: rgba(0, 0, 0, 0.05);
          padding: 0.25rem 0.5rem;
          border-radius: 0.375rem;
          color: #64748b;
        }

        /* Action Group */
        .action-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .action-btn {
          position: relative;
          background: transparent;
          border: none;
          padding: 0.5rem;
          border-radius: 0.75rem;
          cursor: pointer;
          transition: all 0.3s ease;
          color: #64748b;
        }

        .action-btn:hover {
          background: rgba(0, 0, 0, 0.05);
          color: #1e293b;
        }

        .action-icon {
          font-size: 1.25rem;
        }

        .notification-badge {
          position: absolute;
          top: -2px;
          right: -2px;
          background: #ef4444;
          color: white;
          font-size: 0.625rem;
          font-weight: 600;
          padding: 0.125rem 0.375rem;
          border-radius: 10px;
          min-width: 1.25rem;
          text-align: center;
        }

        /* User Menu */
        .user-menu-container {
          position: relative;
        }

        .user-avatar-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: transparent;
          border: none;
          padding: 0.5rem;
          border-radius: 0.75rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .user-avatar-btn:hover {
          background: rgba(0, 0, 0, 0.05);
        }

        .user-avatar {
          position: relative;
        }

        .avatar-image {
          width: 2.5rem;
          height: 2.5rem;
          background: linear-gradient(135deg, #10b981, #3b82f6);
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 1rem;
        }

        .avatar-status {
          position: absolute;
          bottom: -2px;
          right: -2px;
          width: 12px;
          height: 12px;
          background: #10b981;
          border: 2px solid white;
          border-radius: 50%;
        }

        .user-name {
          font-weight: 600;
          color: #1e293b;
          display: none;
        }

        @media (min-width: 768px) {
          .user-name {
            display: block;
          }
        }

        .dropdown-arrow {
          font-size: 1.125rem;
          transition: transform 0.3s ease;
        }

        .user-menu-container:hover .dropdown-arrow {
          transform: rotate(180deg);
        }

        /* Quick Action Button */
        .quick-action-btn {
          display: none;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #10b981, #3b82f6);
          border: none;
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
        }

        @media (min-width: 768px) {
          .quick-action-btn {
            display: flex;
          }
        }

        .quick-action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4);
        }

        .action-plus {
          font-size: 1.125rem;
        }

        .action-text {
          font-size: 0.875rem;
        }

        /* Dropdown Panels */
        .dropdown-panel {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: 0.5rem;
          background: white;
          border-radius: 1rem;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          border: 1px solid rgba(0, 0, 0, 0.1);
          min-width: 320px;
          z-index: 1001;
          animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Notifications Panel */
        .notification-panel {
          right: -1rem;
        }

        .dropdown-header {
          padding: 1.25rem 1.5rem 0.75rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .dropdown-header h3 {
          margin: 0;
          font-size: 1rem;
          font-weight: 600;
          color: #1e293b;
        }

        .mark-all-read {
          background: none;
          border: none;
          color: #10b981;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
        }

        .notification-list {
          max-height: 300px;
          overflow-y: auto;
        }

        .notification-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
          position: relative;
          transition: background 0.2s ease;
        }

        .notification-item:hover {
          background: rgba(0, 0, 0, 0.02);
        }

        .notification-item.unread {
          background: rgba(16, 185, 129, 0.03);
        }

        .notification-icon {
          font-size: 1.125rem;
          margin-top: 0.125rem;
        }

        .notification-content {
          flex: 1;
        }

        .notification-message {
          margin: 0 0 0.25rem 0;
          font-size: 0.875rem;
          color: #1e293b;
        }

        .notification-time {
          font-size: 0.75rem;
          color: #64748b;
        }

        .unread-dot {
          width: 8px;
          height: 8px;
          background: #10b981;
          border-radius: 50%;
          margin-top: 0.5rem;
        }

        .dropdown-footer {
          padding: 1rem 1.5rem;
        }

        .view-all-btn {
          width: 100%;
          background: rgba(0, 0, 0, 0.02);
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 0.75rem;
          padding: 0.75rem;
          color: #64748b;
          font-size: 0.875rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .view-all-btn:hover {
          background: rgba(0, 0, 0, 0.05);
        }

        /* User Panel */
        .user-panel {
          right: 0;
        }

        .user-info {
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .user-avatar-large {
          width: 3rem;
          height: 3rem;
          background: linear-gradient(135deg, #10b981, #3b82f6);
          border-radius: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 1.25rem;
        }

        .user-details h3 {
          margin: 0 0 0.25rem 0;
          font-size: 1rem;
          font-weight: 600;
          color: #1e293b;
        }

        .user-details p {
          margin: 0 0 0.5rem 0;
          font-size: 0.875rem;
          color: #64748b;
        }

        .plan-badge {
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: white;
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.25rem 0.5rem;
          border-radius: 0.375rem;
        }

        .dropdown-divider {
          height: 1px;
          background: rgba(0, 0, 0, 0.1);
          margin: 0.5rem 0;
        }

        .dropdown-menu {
          padding: 0.5rem;
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          background: none;
          border: none;
          padding: 0.75rem;
          border-radius: 0.75rem;
          cursor: pointer;
          transition: background 0.2s ease;
          text-align: left;
        }

        .dropdown-item:hover {
          background: rgba(0, 0, 0, 0.05);
        }

        .dropdown-item.logout-btn {
          color: #ef4444;
        }

        .item-icon {
          font-size: 1.125rem;
          width: 1.5rem;
        }

        .item-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          line-height: 1.2;
        }

        .item-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: inherit;
        }

        .item-urdu {
          font-size: 0.75rem;
          opacity: 0.7;
        }

        /* Mobile Menu Button */
        .mobile-menu-btn {
          display: block;
          background: none;
          border: none;
          padding: 0.5rem;
          cursor: pointer;
        }

        @media (min-width: 1024px) {
          .mobile-menu-btn {
            display: none;
          }
        }

        .menu-icon {
          display: flex;
          flex-direction: column;
          gap: 4px;
          width: 20px;
        }

        .menu-icon span {
          height: 2px;
          background: #1e293b;
          transition: all 0.3s ease;
          border-radius: 1px;
        }

        .menu-icon span:nth-child(1) {
          width: 100%;
        }

        .menu-icon span:nth-child(2) {
          width: 100%;
        }

        .menu-icon span:nth-child(3) {
          width: 100%;
        }

        .menu-icon.open span:nth-child(1) {
          transform: rotate(45deg) translate(6px, 6px);
        }

        .menu-icon.open span:nth-child(2) {
          opacity: 0;
        }

        .menu-icon.open span:nth-child(3) {
          transform: rotate(-45deg) translate(6px, -6px);
        }

        /* Mobile Navigation */
        .mobile-nav {
          position: fixed;
          top: 0;
          right: -100%;
          width: 320px;
          height: 100vh;
          background: white;
          z-index: 1002;
          transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: -20px 0 40px rgba(0, 0, 0, 0.1);
        }

        .mobile-nav.open {
          right: 0;
        }

        .mobile-nav-content {
          height: 100%;
          display: flex;
          flex-direction: column;
          padding: 2rem 1.5rem;
        }

        .mobile-user-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          margin-bottom: 1.5rem;
        }

        .mobile-user-avatar {
          width: 3rem;
          height: 3rem;
          background: linear-gradient(135deg, #10b981, #3b82f6);
          border-radius: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 1.25rem;
        }

        .mobile-user-info h3 {
          margin: 0 0 0.25rem 0;
          font-size: 1rem;
          font-weight: 600;
          color: #1e293b;
        }

        .mobile-user-info p {
          margin: 0;
          font-size: 0.875rem;
          color: #64748b;
        }

        .mobile-nav-list {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .mobile-nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: none;
          border: none;
          padding: 1rem;
          border-radius: 0.75rem;
          cursor: pointer;
          transition: background 0.2s ease;
          position: relative;
        }

        .mobile-nav-item:hover,
        .mobile-nav-item.active {
          background: rgba(16, 185, 129, 0.1);
        }

        .mobile-nav-icon {
          font-size: 1.25rem;
          width: 1.5rem;
        }

        .mobile-nav-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          line-height: 1.2;
        }

        .mobile-nav-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: #1e293b;
        }

        .mobile-nav-urdu {
          font-size: 0.75rem;
          color: #64748b;
        }

        .mobile-nav-indicator {
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 3px;
          height: 60%;
          background: linear-gradient(135deg, #10b981, #3b82f6);
          border-radius: 0 2px 2px 0;
        }

        .mobile-nav-footer {
          border-top: 1px solid rgba(0, 0, 0, 0.1);
          padding-top: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .mobile-nav-action {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: none;
          border: none;
          padding: 0.75rem;
          border-radius: 0.75rem;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .mobile-nav-action:hover {
          background: rgba(0, 0, 0, 0.05);
        }

        .mobile-nav-action.logout {
          color: #ef4444;
        }

        /* Mobile Overlay */
        .mobile-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1001;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </>
  );
};

export default Header;