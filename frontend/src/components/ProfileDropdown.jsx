import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import DropdownItem from './DropdownItem'; // We will create this next

// Import icons (you'll need to install react-icons: npm install react-icons)
// Added FiGrid for the dashboard
import { FiGrid, FiUser, FiSettings, FiLogOut } from 'react-icons/fi';

// --- HELPER (Copied from Header.jsx) ---
// This logic is needed here to show the initials in the dropdown header.
// A good refactor would be to move this to a separate 'utils.js' file
// so both Header.jsx and ProfileDropdown.jsx can import it.
const getInitials = (name) => {
  if (!name) return "??";
  const parts = name.trim().split(' ').filter(Boolean);
  if (parts.length === 0) return "??";
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[1][0]).toUpperCase();
};

/**
 * The main dropdown component.
 * It is positioned absolutely relative to the UserProfile button.
 * It uses the 'menuOpen' prop to transition its opacity and scale.
 */
const ProfileDropdown = ({ menuOpen, user, onLogout, onClose }) => {
  const { isDark } = useTheme();
  const initials = getInitials(user?.name);

  // This wrapper function ensures the menu closes *before* logging out.
  const handleLogout = () => {
    onClose();
    onLogout();
  };

  return (
    <div
      className={clsx(
        "absolute right-0 mt-2 w-64 origin-top-right rounded-xl shadow-2xl focus:outline-none ring-1 ring-black ring-opacity-5 transition-all duration-150 ease-out z-50",
        isDark 
          ? 'bg-gray-800 border border-gray-700' 
          : 'bg-white',
        menuOpen
          ? 'opacity-100 scale-100'
          : 'opacity-0 scale-95 pointer-events-none' // 'pointer-events-none' is key to prevent clicks when hidden
      )}
      role="menu"
      aria-orientation="vertical"
      aria-labelledby="user-menu-button"
    >
      {/* 1. Dropdown Header: User Info */}
      <div className="flex items-center gap-3 p-4">
        {/* Avatar */}
        {user.avatar ? (
          <img
            src={user.avatar}
            alt="profile"
            className="w-10 h-10 rounded-full border-2 border-blue-300 object-cover"
          />
        ) : (
          <div
            className={clsx(
              "w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm text-white",
              isDark ? 'bg-blue-700 border-blue-500' : 'bg-blue-600 border-blue-300'
            )}
          >
            {initials}
          </div>
        )}
        {/* Name and Email */}
        <div className="flex-1 overflow-hidden">
          <p className={clsx("font-semibold truncate", isDark ? 'text-white' : 'text-gray-900')}>
            {user.name || 'User'}
          </p>
          <p className={clsx("text-sm truncate", isDark ? 'text-gray-400' : 'text-gray-600')}>
            {user.email || 'user@example.com'}
          </p>
        </div>
      </div>
      
      <hr className={isDark ? 'border-gray-700' : 'border-gray-200'} />

      {/* 2. Menu Items */}
      <div className="p-2" role="none">
        {/* --- ADDED DASHBOARD LINK --- */}
        <DropdownItem
          icon={<FiGrid size={16} />}
          to="/dashboard"
          onClick={onClose}
        >
          Dashboard
        </DropdownItem>
      
        <DropdownItem
          icon={<FiUser size={16} />}
          to="/profile"
          onClick={onClose}
        >
          My Profile
        </DropdownItem>
        
        <DropdownItem
          icon={<FiSettings size={16} />}
          to="/settings"
          onClick={onClose}
        >
          Settings
        </DropdownItem>
      </div>

      <hr className={isDark ? 'border-gray-700' : 'border-gray-200'} />
      
      {/* 3. Logout Button */}
      <div className="p-2" role="none">
        <DropdownItem
          icon={<FiLogOut size={16} />}
          onClick={handleLogout}
          isDestructive // This will make it red
        >
          Log Out
        </DropdownItem>
      </div>
    </div>
  );
};

export default ProfileDropdown;