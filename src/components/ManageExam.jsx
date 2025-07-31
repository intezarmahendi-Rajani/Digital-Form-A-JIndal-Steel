import React from 'react';
import { BookOpen, Plus, Edit, Users } from 'lucide-react';

const ManageExam = () => {
  const exams = [
    {
      id: 1,
      title: 'Mining Safety Certification',
      description: 'Comprehensive safety exam for all mining personnel',
      duration: '60 minutes',
      questions: 50,
      participants: 42,
      status: 'Active'
    },
    {
      id: 2,
      title: 'Equipment Operation Test',
      description: 'Test for heavy equipment operators',
      duration: '45 minutes',
      questions: 35,
      participants: 18,
      status: 'Draft'
    },
    {
      id: 3,
      title: 'Emergency Response Quiz',
      description: 'Quick assessment of emergency procedures',
      duration: '30 minutes',
      questions: 25,
      participants: 67,
      status: 'Completed'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900">Manage Exam</h2>
        <div className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold">
          JSPL
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Examination Center</h3>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
              <Plus className="w-4 h-4" />
              <span>Create New Exam</span>
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid gap-6">
            {exams.map((exam) => (
              <div
                key={exam.id}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3">
                    <BookOpen className="w-8 h-8 text-blue-600 mt-1" />
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">
                        {exam.title}
                      </h4>
                      <p className="text-gray-600 mb-3">{exam.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>Duration: {exam.duration}</span>
                        <span>Questions: {exam.questions}</span>
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{exam.participants} participants</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        exam.status === 'Active'
                          ? 'bg-green-100 text-green-800'
                          : exam.status === 'Draft'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {exam.status}
                    </span>
                    <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                    View Results
                  </button>
                  <button className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                    Edit Exam
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageExam;