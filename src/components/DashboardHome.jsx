import React from 'react';
import { Users, UserPlus, FileX, Shield, TrendingUp, Activity } from 'lucide-react';

const DashboardHome = ({ employees = [] }) => { // Default to empty array to prevent errors
  // Calculate stats based on the employees prop
  const activeEmployees = employees.filter(emp => emp.status === 'Active').length;
  const totalEmployees = employees.length;
  const newThisMonth = employees.filter(emp => {
    const joinDate = new Date(emp.date_of_joining);
    const currentDate = new Date();
    return joinDate.getMonth() === currentDate.getMonth() &&
           joinDate.getFullYear() === currentDate.getFullYear();
  }).length;

  const stats = [
    {
      title: 'Total Employees',
      value: totalEmployees,
      subtitle: `${activeEmployees} Active`,
      icon: Users,
      color: 'bg-blue-500',
      trend: '+5.2%'
    },
    {
      title: 'New This Month',
      value: newThisMonth,
      subtitle: 'New Contracts',
      icon: UserPlus,
      color: 'bg-green-500',
      trend: '+12.1%'
    },
    {
      title: 'Pending Documents',
      value: 12, // Example static value
      subtitle: 'Require Attention',
      icon: FileX,
      color: 'bg-red-500',
      trend: '-3.2%'
    },
    {
      title: 'Safety Compliance',
      value: '92%', // Example static value
      subtitle: 'Above Target',
      icon: Shield,
      color: 'bg-yellow-500',
      trend: '+2.1%'
    }
  ];

  // Get the 3 most recently added employees by reversing the array before slicing
  const recentEmployees = [...employees].reverse().slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Mine Dashboard</h2>
          <p className="text-gray-600 mt-2">Welcome back! Here's what's happening at your mine today.</p>
        </div>
        <div className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold">
          JSPL
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{stat.subtitle}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 font-medium">{stat.trend}</span>
                <span className="text-sm text-gray-500 ml-1">from last month</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Employee Growth</h3>
            <Activity className="w-5 h-5 text-gray-400" />
          </div>
          <div className="h-64 flex items-end justify-between space-x-2">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map((month) => {
              const height = Math.random() * 180 + 40; // Example random data
              return (
                <div key={month} className="flex flex-col items-center">
                  <div
                    className="w-8 bg-blue-500 rounded-t-md transition-all duration-500 hover:bg-blue-600"
                    style={{ height: `${height}px` }}
                  ></div>
                  <span className="text-xs text-gray-500 mt-2">{month}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Department Distribution</h3>
          <div className="space-y-4">
            {[
              { dept: 'Operations', count: 85, color: 'bg-blue-500' },
              { dept: 'Maintenance', count: 42, color: 'bg-red-500' },
              { dept: 'Safety', count: 28, color: 'bg-yellow-500' },
              { dept: 'Administration', count: 36, color: 'bg-green-500' },
              { dept: 'Logistics', count: 56, color: 'bg-purple-500' }
            ].map((item, index) => {
              const percentage = (item.count / 247) * 100;
              return (
                <div key={index}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">{item.dept}</span>
                    <span className="text-sm text-gray-500">{item.count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${item.color} transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Employees List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Employees</h3>
        <div className="space-y-4">
          {recentEmployees.length > 0 ? (
            recentEmployees.map((employee) => (
              <div
                key={employee.id} // Use a unique key like employee.id
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold">
                      {employee.first_name.charAt(0)}{employee.last_name.charAt(0)}
                    </div>
                    <div>
                      <span className="bg-blue-600 text-white px-3 py-1 rounded text-xs font-bold mr-2">
                        {employee.id}
                      </span>
                      <h4 className="font-semibold text-gray-900 inline">
                        {employee.first_name} {employee.last_name}
                      </h4>
                    </div>
                  </div>
                  <span className="text-red-600 font-medium">{employee.designation}</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500 block">A Form:</span>
                    <span className="font-medium">{employee.formA_number}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Mobile:</span>
                    <span className="font-medium">{employee.mobile}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Mine:</span>
                    <span className="font-medium">{employee.place_of_employment}</span>
                  </div>
                  <div className="flex justify-end">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Generate ID
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 py-4">No employees have been added yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;