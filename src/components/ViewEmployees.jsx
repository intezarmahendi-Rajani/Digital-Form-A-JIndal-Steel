import React, { useState } from 'react';
import { Search, FileText, Eye, Download } from 'lucide-react';

const ViewEmployees = ({ employees, onGenerateID }) => {
  const [searchFilters, setSearchFilters] = useState({
    name: '',
    id: '',
    designation: '',
    mine: '',
    status: ''
  });
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setSearchFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = () => {
    let filtered = employees;

    if (searchFilters.name) {
      filtered = filtered.filter(emp =>
        `${emp.first_name} ${emp.last_name}`.toLowerCase().includes(searchFilters.name.toLowerCase())
      );
    }

    if (searchFilters.id) {
      filtered = filtered.filter(emp =>
        emp.id.toLowerCase().includes(searchFilters.id.toLowerCase())
      );
    }

    if (searchFilters.designation) {
      filtered = filtered.filter(emp => emp.designation === searchFilters.designation);
    }

    if (searchFilters.mine) {
      filtered = filtered.filter(emp => emp.place_of_employment === searchFilters.mine);
    }

    if (searchFilters.status) {
      filtered = filtered.filter(emp => emp.status === searchFilters.status);
    }

    setFilteredEmployees(filtered);
    setShowResults(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900">Employee Records</h2>
        <div className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold">
          JSPL
        </div>
      </div>

      {/* Search Form */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Search className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Search Employees</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Employee Name
            </label>
            <input
              type="text"
              name="name"
              value={searchFilters.name}
              onChange={handleFilterChange}
              placeholder="Enter employee name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Employee ID
            </label>
            <input
              type="text"
              name="id"
              value={searchFilters.id}
              onChange={handleFilterChange}
              placeholder="Enter employee ID"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Designation
            </label>
            <select
              name="designation"
              value={searchFilters.designation}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Designations</option>
              <option value="Mine Supervisor">Mine Supervisor</option>
              <option value="Heavy Equipment Operator">Heavy Equipment Operator</option>
              <option value="Blasting Technician">Blasting Technician</option>
              <option value="Safety Officer">Safety Officer</option>
              <option value="Geologist">Geologist</option>
              <option value="Maintenance Engineer">Maintenance Engineer</option>
              <option value="Dumper Operator">Dumper Operator</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mine Location
            </label>
            <select
              name="mine"
              value={searchFilters.mine}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Mines</option>
              <option value="Utkal C Coal Mine">Utkal C Coal Mine</option>
              <option value="Utkal B1 Mine">Utkal B1 Mine</option>
              <option value="Utkal B2 Mine">Utkal B2 Mine</option>
              <option value="Tensa Mine">Tensa Mine</option>
              <option value="Kesia Mine">Kesia Mine</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              name="status"
              value={searchFilters.status}
              onChange={handleFilterChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleSearch}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>Search Employees</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Employee Records</h3>
          </div>
          {showResults && (
            <span className="text-sm text-gray-600">
              Showing {filteredEmployees.length} results
            </span>
          )}
        </div>

        <div className="p-6">
          {!showResults ? (
            <div className="text-center py-12">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Use the search form to find employees</p>
            </div>
          ) : filteredEmployees.length === 0 ? (
            <div className="text-center py-12">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No employees found matching your criteria</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead>
                  <tr className="bg-blue-600 text-white">
                    <th className="px-4 py-3 text-left font-semibold">Employee ID</th>
                    <th className="px-4 py-3 text-left font-semibold">Full Name</th>
                    <th className="px-4 py-3 text-left font-semibold">Designation</th>
                    <th className="px-4 py-3 text-left font-semibold">Mine Location</th>
                    <th className="px-4 py-3 text-left font-semibold">Status</th>
                    <th className="px-4 py-3 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((employee, index) => (
                    <tr
                      key={employee.id}
                      className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                      }`}
                    >
                      <td className="px-4 py-3 font-medium text-blue-600">{employee.id}</td>
                      <td className="px-4 py-3">
                        {employee.first_name} {employee.last_name}
                      </td>
                      <td className="px-4 py-3 text-gray-600">{employee.designation}</td>
                      <td className="px-4 py-3 text-gray-600">{employee.place_of_employment}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            employee.status === 'Active'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {employee.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => alert(`View details for ${employee.first_name} ${employee.last_name}`)}
                            className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onGenerateID(employee)}
                            className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg transition-colors"
                            title="Generate ID Card"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewEmployees;