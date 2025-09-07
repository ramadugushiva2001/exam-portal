import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  UserCheck, 
  ClipboardCheck, 
  MessageSquarePlus,
  TrendingUp,
  Bell,
  User,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import plantechxLogo from '../assets/plantechx-logo.png';

const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/faculty-dashboard' },
    { name: 'Tests', icon: FileText, path: '/tests' },
    { name: 'Assign Tests', icon: UserCheck, path: '/assign-tests' },
    { name: 'Evaluation', icon: ClipboardCheck, path: '/evaluation' },
    { name: 'Test Request', icon: MessageSquarePlus, path: '/test-request' },
    { name: 'Student Progress', icon: TrendingUp, path: '/student-progress' },
    { name: 'Announcements', icon: Bell, path: '/announcements' },
    { name: 'Profile', icon: User, path: '/profile' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getLinkClassName = ({ isActive }: { isActive: boolean }) =>
    `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
      isActive
        ? 'bg-primary text-primary-foreground shadow-md'
        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
    }`;

  return (
    <>
      {/* Mobile overlay */}
      {!isCollapsed && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsCollapsed(true)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed left-0 top-0 h-full bg-card border-r border-border z-50 transition-all duration-300
        ${isCollapsed ? '-translate-x-full lg:w-16' : 'w-72 lg:w-64'}
        lg:translate-x-0 shadow-lg
      `}>
         {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className={`flex items-center ${isCollapsed ? 'lg:justify-center' : 'space-x-3'}`}>
            {!isCollapsed && (
              <img 
                src={plantechxLogo} 
                alt="PlantechX" 
                className="h-8 object-contain"
              />
            )}
            {isCollapsed && (
              <img 
                src={plantechxLogo} 
                alt="PlantechX" 
                className="w-8 h-8 object-contain"
              />
            )}
          </div>
          
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={getLinkClassName}
              onClick={() => window.innerWidth < 1024 && setIsCollapsed(true)}
            >
              <item.icon className={`w-5 h-5 ${isCollapsed ? 'lg:mx-auto' : 'mr-3'}`} />
              {!isCollapsed && <span>{item.name}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-border">
          <button
            onClick={handleLogout}
            className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 text-destructive hover:bg-destructive/10 ${
              isCollapsed ? 'lg:justify-center' : ''
            }`}
          >
            <LogOut className={`w-5 h-5 ${isCollapsed ? 'lg:mx-auto' : 'mr-3'}`} />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Mobile menu button */}
      <button
        onClick={() => setIsCollapsed(false)}
        className={`lg:hidden fixed top-4 left-4 z-30 p-2 bg-card border border-border rounded-lg shadow-md transition-transform ${
          isCollapsed ? 'translate-x-0' : '-translate-x-20'
        }`}
      >
        <Menu className="w-5 h-5" />
      </button>
    </>
  );
};

export default Sidebar;