import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  BarChart3, 
  Tag, 
  FileText, 
  Settings,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

const Navigation = ({ onToggle }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Tableau de Bord' },
    { path: '/gestiondescommandes', icon: ShoppingCart, label: 'Gestion des Commandes' },
    { path: '/statistique', icon: BarChart3, label: 'Statistiques' },
    { path: '/gestiondeprix', icon: Tag, label: 'Gestion de Prix' },
    { path: '/rapports', icon: FileText, label: 'Rapports' },
    { path: '/parametre', icon: Settings, label: 'Paramètres' },
  ];

  const shouldShowLabels = isExpanded || isHovered;
  const navWidth = shouldShowLabels ? 'w-64' : 'w-20';

  const handleToggle = () => {
    const newState = !isExpanded;
    setIsExpanded(newState);
    onToggle(newState);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    onToggle(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (!isExpanded) {
      onToggle(false);
    }
  };

  return (
    <nav 
      className={`
        fixed left-0 top-0 h-screen bg-white border-r border-gray-200 shadow-lg
        transition-all duration-300 ease-in-out z-50
        ${navWidth}
      `}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Toggle Button */}
      <button
        onClick={handleToggle}
        className="absolute -right-3 top-6 bg-white border border-gray-300 rounded-full p-1 
                   shadow-md hover:shadow-lg transition-shadow z-10"
      >
        {shouldShowLabels ? (
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        ) : (
          <ChevronRight className="w-4 h-4 text-gray-600" />
        )}
      </button>

      {/* Logo/Marque */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-center">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">LP</span>
          </div>
          {shouldShowLabels && (
            <div className="ml-3">
              <h2 className="text-lg font-bold text-gray-800">Logiciel Pro</h2>
              <p className="text-xs text-gray-500">Gestion commerciale</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Items */}
      <div className="py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center mx-2 px-3 py-3 rounded-lg
                transition-all duration-200
                ${isActive 
                  ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600' 
                  : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                }
              `}
              end
            >
              <Icon className={`w-6 h-6 ${shouldShowLabels ? 'mr-3' : 'mx-auto'}`} />
              {shouldShowLabels && (
                <span className="font-medium whitespace-nowrap">{item.label}</span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Bottom Info */}
      {shouldShowLabels && (
        <div className="absolute bottom-4 left-0 right-0 px-4">
          <div className="bg-blue-50 rounded-lg p-3">
            <p className="text-xs text-blue-800 font-medium">
              Navigation rentable
            </p>
            <p className="text-xs text-blue-600 mt-1">
              Survolez pour voir les labels
            </p>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;