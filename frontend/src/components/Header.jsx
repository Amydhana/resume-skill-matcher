import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import profileIcon from '../assets/profile-icon.jpg'; // Fallback for dropdown
import clsx from 'clsx';
import ProfileDropdown from './ProfileDropdown';

const statusColor = (online) => (online ? "bg-green-400" : "bg-red-400");

const getInitials = (name) => {
  if (!name) return "??";
  const parts = name.trim().split(' ').filter(Boolean);
  if (parts.length === 0) return "??";
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[1][0]).toUpperCase();
};

const Logo = ({ isDark }) => (
  <div className="flex items-center space-x-3">
    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
        />
      </svg>
    </div>
    <div>
      <h1 className={clsx("text-2xl font-bold", isDark ? 'text-white' : 'text-gray-900')}>
        SkillMatcher AI
      </h1>
      <p className={clsx("text-sm", isDark ? 'text-gray-300' : 'text-gray-600')}>
        Intelligent Resume & Job Skill Analysis
      </p>
    </div>
  </div>
);

const ThemeToggle = ({ isDark, toggleTheme }) => (
  <div className="flex items-center space-x-2">
    <span className={clsx("text-sm font-medium", isDark ? 'text-gray-300' : 'text-gray-600')}>
      {isDark ? 'Dark' : 'Light'}
    </span>
    <button
      onClick={toggleTheme}
      className={clsx(
        'relative w-14 h-7 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
        isDark ? 'bg-blue-600' : 'bg-gray-300'
      )}
    >
      <div
        className={clsx(
          'absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow transition-transform flex items-center justify-center',
          isDark ? 'translate-x-7' : 'translate-x-0'
        )}
      >
        {isDark ? (
          <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg className="w-3 h-3 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        )}
      </div>
    </button>
  </div>
);

const UserAvatar = ({ user, isDark, isOpen }) => {
  const initials = getInitials(user?.name);

  const commonClasses = "w-9 h-9 rounded-full border duration-300 group-hover:ring-2 group-hover:ring-blue-300";
  const openClasses = isOpen ? 'ring-2 ring-blue-400' : '';

  if (user?.avatar) {
    return (
      <img
        src={user.avatar}
        alt="profile"
        className={clsx(
          commonClasses,
          'border-blue-300 shadow bg-white object-cover',
          openClasses
        )}
      />
    );
  }

  return (
    <div
      className={clsx(
        commonClasses,
        "flex items-center justify-center font-semibold text-sm text-white",
        isDark 
          ? 'bg-blue-700 border-blue-500' 
          : 'bg-blue-600 border-blue-300',
        openClasses
      )}
    >
      {initials}
    </div>
  );
};

const UserProfile = ({ user, userOnline, isDark }) => {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();

  const handleLogout = () => {
    setUser(null);
    setMenuOpen(false);
    navigate("/");
  };

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-400 px-1 group"
        onClick={() => setMenuOpen(v => !v)}
        aria-label="Open user profile menu"
        aria-expanded={menuOpen}
      >
        <span className="relative">
          <UserAvatar user={user} isDark={isDark} isOpen={menuOpen} />
          <span className={clsx(
            "absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full border-2",
            isDark ? 'border-gray-900' : 'border-white',
            statusColor(userOnline)
          )} />
        </span>
      </button>
      <ProfileDropdown
        menuOpen={menuOpen}
        user={user}
        userOnline={userOnline}
        onLogout={handleLogout}
        onClose={() => setMenuOpen(false)}
      />
    </div>
  );
};

const SignInButton = () => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate('/login')}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow"
    >
      Sign In
    </button>
  );
};

const Header = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAuth(); 
  const userOnline = user?.isOnline ?? true;

  return (
    <header className={clsx(
      isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200',
      'shadow-sm border-b transition-colors'
    )}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Logo isDark={isDark} />
          {/* Nav + Theme + Auth/Profile */}
          <nav className="flex items-center space-x-6">
            <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
            <div className="hidden md:flex items-center space-x-6">
              <Link to="/" className={isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}>Home</Link>
              <Link to="/features" className={isDark ? 'text-blue-500 hover:text-white' : 'text-blue-700 hover:text-blue-900'}>Features</Link>
              <Link to="/about" className={isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}>About</Link>
              {user ? (
                <UserProfile 
                  user={user} 
                  userOnline={userOnline} 
                  isDark={isDark} 
                />
              ) : (
                <SignInButton />
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
