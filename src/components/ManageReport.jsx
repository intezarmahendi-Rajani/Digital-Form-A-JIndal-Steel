import React from 'react';
import { BarChart3, Download, Calendar, TrendingUp } from 'lucide-react';

const ManageReport = () => {
  const reports = [
    {
      id: 1,
      title: 'Monthly Employee Report',
      description: 'Complete employee statistics and analysis',
      type: 'Employee',
      period: 'November 2023',
      generated: '2023-12-01',
      status: 'Ready'
    },
    {
      id: 2,
      title: 'Safety Compliance Report',
      description: 'Safety training and compliance metrics',
      type: 'Safety',
      period: 'Q4 2023',
      generated: '2023-11-30',
      status: 'Ready'
    },
    {
      id: 3,
      title: 'Training Progress Report',
      description: 'Employee training completion status',
      type: 'Training',
      period: 'November 2023',
      generated: '2023-11-28',
      status: 'Processing'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900">Manage Reports</h2>
        <div className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold">
          JSPL
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: 'Total Reports', value: '3', icon: BarChart3, color: 'blue' },
          { title: 'This Month', value: '3', icon: Calendar, color: 'green' },
          { title: 'Generated Today', value: '0', icon: TrendingUp, color: 'yellow' },
          { title: 'Pending', value: '1', icon: Download, color: 'red' }
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Available Reports</h3>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
              Generate New Report
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid gap-4">
            {reports.map((report) => (
              <div
                key={report.id}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <BarChart3 className="w-8 h-8 text-blue-600 mt-1" />
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">
                        {report.title}
                      </h4>
                      <p className="text-gray-600 mb-3">{report.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>Type: {report.type}</span>
                        <span>Period: {report.period}</span>
                        <span>Generated: {report.generated}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        report.status === 'Ready'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {report.status}
                    </span>
                    {report.status === 'Ready' && (
                      <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
                
                {report.status === 'Ready' && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex space-x-3">
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                        Download PDF
                      </button>
                      <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                        Download Excel
                      </button>
                      <button className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                        View Report
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageReport;