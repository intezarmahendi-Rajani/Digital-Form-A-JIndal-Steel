import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserPlus, 
  List, 
  Upload, 
  Car as IdCard, 
  FileText, 
  Image, 
  BookOpen, 
  BarChart3, 
  Menu, // Removed Factory
  X 
} from 'lucide-react';

// Step 1: Import your logo
import jsplLogo from '../assets/R.jpeg'; // <-- IMPORTANT: Update the path to your logo file

const Sidebar = ({ activeSection, onSectionChange, isOpen, onToggle }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'manageEmployee', label: 'Manage Employee', icon: Users },
    { id: 'addEmployee', label: 'Add Employee Details', icon: UserPlus },
    { id: 'viewEmployees', label: 'View All Employees', icon: List },
    { id: 'uploadBulk', label: 'Upload Bulk Data', icon: Upload },
    { id: 'deepEstablish', label: 'Generate ID Card', icon: IdCard },
    { id: 'manageDoc', label: 'Manage Documents', icon: FileText },
    { id: 'manageGallery', label: 'Manage Gallery', icon: Image },
    { id: 'manageExam', label: 'Manage Exam', icon: BookOpen },
    { id: 'manageReport', label: 'Manage Reports', icon: BarChart3 }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out z-50 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <div className="flex items-center space-x-3">
            
            {/* Step 2: Replace the icon structure with your logo */}
            <img src={jsplLogo} alt="JSPL Logo" className="w-15 h-10 rounded-full object-cover" />

            <div>
              <h2 className="text-lg font-bold">JSPL</h2>
              <p className="text-xs text-slate-300">Mine Management</p>
            </div>
          </div>
          <button
            onClick={onToggle}
            className="lg:hidden p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id || 
              (item.id === 'manageEmployee' && activeSection === 'dashboard');
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'manageEmployee') {
                    onSectionChange('dashboard');
                  } else if (item.id === 'deepEstablish') {
                    onSectionChange('viewEmployees');
                  } else {
                    onSectionChange(item.id);
                  }
                  // Close sidebar on mobile after selection
                  if (window.innerWidth < 1024) {
                    onToggle();
                  }
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">JS</span>
            </div>
            <div>
              <p className="text-sm font-medium">JSPL Admin</p>
              <p className="text-xs text-slate-400">System Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;