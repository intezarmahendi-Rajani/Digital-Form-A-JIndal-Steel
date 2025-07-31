import React from 'react';
import { FileText, Download, Eye, Trash2 } from 'lucide-react';

const ManageDocuments = () => {
  const documents = [
    {
      id: 1,
      name: 'Employee Safety Guidelines.pdf',
      type: 'Safety Manual',
      size: '2.4 MB',
      uploadDate: '2023-12-01',
      category: 'Safety'
    },
    {
      id: 2,
      name: 'Mining Operations Handbook.pdf',
      type: 'Operations Manual',
      size: '5.2 MB',
      uploadDate: '2023-11-28',
      category: 'Operations'
    },
    {
      id: 3,
      name: 'Emergency Procedures.pdf',
      type: 'Emergency Protocol',
      size: '1.8 MB',
      uploadDate: '2023-11-25',
      category: 'Safety'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900">Manage Documents</h2>
        <div className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold">
          JSPL
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Document Library</h3>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
              Upload Document
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid gap-4">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-8 h-8 text-blue-600" />
                    <div>
                      <h4 className="font-medium text-gray-900">{doc.name}</h4>
                      <p className="text-sm text-gray-500">
                        {doc.type} • {doc.size} • {doc.uploadDate}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                      {doc.category}
                    </span>
                    <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-green-600 transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageDocuments;