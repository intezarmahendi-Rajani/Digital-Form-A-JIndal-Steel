import React from 'react';
import { ArrowLeft, Download, QrCode, User } from 'lucide-react';

const GenerateIDCard = ({ employee, onBack }) => {
  if (!employee) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No employee selected for ID card generation</p>
        <button
          onClick={onBack}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          Back to Search
        </button>
      </div>
    );
  }

  const handleGeneratePDF = () => {
    // In a real application, you would use a PDF generation library
    alert('PDF generated successfully! In a real application, this would download the PDF.');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900">Employee ID Card</h2>
        <div className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold">
          JSPL
        </div>
      </div>

      {/* ID Card */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden max-w-4xl mx-auto">
        <div className="bg-blue-600 text-white px-8 py-6 text-center">
          <h2 className="text-2xl font-bold mb-2">Utkal C Coal Mine of JSPL</h2>
          <h3 className="text-lg mb-1">EMPLOYEE REGISTER FORM A</h3>
          <h4 className="text-sm opacity-90">(See Rule 2(1) Part A and Part B)</h4>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Photo and QR Code Section */}
            <div className="lg:col-span-1 space-y-6">
              <div className="text-center">
                <div className="w-40 h-48 bg-gray-100 border-2 border-gray-300 rounded-lg mx-auto flex items-center justify-center">
                  {employee.photo ? (
                    <img
                      src={employee.photo}
                      alt="Employee"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <div className="text-center">
                      <User className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">Employee Photo</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-center">
                <div className="w-32 h-32 bg-gray-100 border border-gray-300 rounded-lg mx-auto flex items-center justify-center">
                  <QrCode className="w-16 h-16 text-gray-400" />
                </div>
                <p className="text-xs text-gray-500 mt-2">QR Code</p>
              </div>
            </div>

            {/* Employee Details */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      Employee ID
                    </label>
                    <p className="text-lg font-medium">{employee.id}</p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      Full Name
                    </label>
                    <p className="text-lg font-medium">
                      {employee.first_name} {employee.last_name}
                    </p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      Designation
                    </label>
                    <p className="text-lg font-medium">{employee.designation}</p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      S/W/D
                    </label>
                    <p className="text-lg font-medium">{employee.father_spouse_name}</p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      A Form
                    </label>
                    <p className="text-lg font-medium">{employee.formA_number}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      Blood Group
                    </label>
                    <p className="text-lg font-medium">{employee.blood_group}</p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      Mobile
                    </label>
                    <p className="text-lg font-medium">{employee.mobile}</p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      Date of Joining
                    </label>
                    <p className="text-lg font-medium">
                      {new Date(employee.date_of_joining).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      Mine Location
                    </label>
                    <p className="text-lg font-medium">{employee.place_of_employment}</p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      Status
                    </label>
                    <span
                      className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                        employee.status === 'Active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {employee.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-gray-50 p-3 rounded-lg">
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Address
                </label>
                <p className="text-base">{employee.permanent_address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer with Signatures */}
        <div className="bg-gray-50 px-8 py-6 border-t border-gray-200">
          <div className="flex justify-between">
            <div className="text-center">
              <div className="w-40 border-t-2 border-gray-400 pt-2">
                <p className="text-sm font-medium">Signature of Contractor</p>
              </div>
            </div>
            <div className="text-center">
              <div className="w-40 border-t-2 border-gray-400 pt-2">
                <p className="text-sm font-medium">Signature of Employee</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={handleGeneratePDF}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors"
        >
          <Download className="w-5 h-5" />
          <span>Generate PDF with QR Code</span>
        </button>
        <button
          onClick={onBack}
          className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Search</span>
        </button>
      </div>
    </div>
  );
};

export default GenerateIDCard;