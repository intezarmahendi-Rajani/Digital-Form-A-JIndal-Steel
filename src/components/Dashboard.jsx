import React, { useState } from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import DashboardHome from './DashboardHome';
import AddEmployee from './AddEmployee';
import ViewEmployees from './ViewEmployees';
import GenerateIDCard from './GenerateIDCard';
import UploadBulkData from './UploadBulkData';
import ManageDocuments from './ManageDocuments';
import ManageGallery from './ManageGallery';
import ManageExam from './ManageExam';
import ManageReport from './ManageReport';

const Dashboard = ({ employees, onAddEmployee }) => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardHome employees={employees} />;
      case 'addEmployee':
        return <AddEmployee onAddEmployee={onAddEmployee} />;
      case 'viewEmployees':
        return (
          <ViewEmployees 
            employees={employees} 
            onGenerateID={(employee) => {
              setSelectedEmployee(employee);
              setActiveSection('generateID');
            }}
          />
        );
      case 'generateID':
        return (
          <GenerateIDCard 
            employee={selectedEmployee} 
            onBack={() => setActiveSection('viewEmployees')}
          />
        );
      case 'uploadBulk':
        return <UploadBulkData />;
      case 'manageDoc':
        return <ManageDocuments />;
      case 'manageGallery':
        return <ManageGallery />;
      case 'manageExam':
        return <ManageExam />;
      case 'manageReport':
        return <ManageReport />;
      default:
        return <DashboardHome employees={employees} />;
    }
  };

  const getSectionTitle = () => {
    const titles = {
      dashboard: 'Dashboard',
      addEmployee: 'Add Employee Details',
      viewEmployees: 'View All Employees',
      generateID: 'Generate ID Card',
      uploadBulk: 'Upload Bulk Data',
      manageDoc: 'Manage Documents',
      manageGallery: 'Manage Gallery',
      manageExam: 'Manage Exam',
      manageReport: 'Manage Reports'
    };
    return titles[activeSection] || 'Dashboard';
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
        <TopBar
          title={getSectionTitle()}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />
        
        <main className="p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;