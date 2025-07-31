import React, { useState, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const sampleEmployees = [
      {
        id: 'EMP-2023-056',
        formA_number: 'ALPL131',
        establishment_name: 'Utkal C Coal Mine',
        sl_no: '001',
        employee_register: 'EMP-001',
        gender: 'Male',
        father_spouse_name: 'Paramananda Pandey',
        education: 'High School',
        date_of_joining: '2023-01-01',
        employment_type: 'Contractual',
        mobile: '8932856726',
        lwf: 'LWF-001',
        esic_ip: 'ESIC-001',
        bank_account_no: '123456789012',
        bank_name: 'State Bank of India',
        date_of_exit: '',
        permanent_address: 'AT/PO-HALDI,BALLIA,UTTARPRADESH',
        date_of_first_appointment: '2023-01-01',
        token_number: 'TKN-001',
        yt_certificate_date: '2023-01-10',
        first_name: 'Suraj',
        last_name: 'Pandey',
        nationality: 'Indian',
        date_of_birth: '1990-05-15',
        designation: 'Dumper Operator',
        category_address: 'Category C',
        uan: 'UAN001',
        pan_number: 'ABCDE1234F',
        aadhar_number: '123412341234',
        ifsc_code: 'SBIN0001234',
        service_book: 'SB-001',
        present_address: 'Central Colony, Utkal C Coal Mine',
        reason_of_exit: '',
        identification_mark: 'Mole on left cheek',
        imz_pme_date: '2023-02-01',
        place_of_employment: 'Utkal C Coal Mine',
        nominee_name: 'Radha Devi',
        nominee_mobile: '9876543210',
        nominee_address: 'AT/PO-HALDI,BALLIA,UTTARPRADESH',
        blood_group: 'A+',
        nit_number: 'NIT-001',
        status: 'Active',
        photo: '',
        relationship: 'Wife'
      },
      {
        id: 'EMP-2023-042',
        formA_number: 'ALPL129',
        establishment_name: 'Utkal B1 Mine',
        sl_no: '002',
        employee_register: 'EMP-002',
        gender: 'Male',
        father_spouse_name: 'Ram Kumar',
        education: 'Diploma in Mining',
        date_of_joining: '2023-02-15',
        employment_type: 'Contractual',
        mobile: '7890123456',
        lwf: 'LWF-002',
        esic_ip: 'ESIC-002',
        bank_account_no: '234567890123',
        bank_name: 'Punjab National Bank',
        date_of_exit: '',
        permanent_address: 'AT/PO-Barbil, Odisha',
        date_of_first_appointment: '2023-02-15',
        token_number: 'TKN-002',
        yt_certificate_date: '2023-02-20',
        first_name: 'Rajesh',
        last_name: 'Kumar',
        nationality: 'Indian',
        date_of_birth: '1988-11-22',
        designation: 'Safety Officer',
        category_address: 'Category B',
        uan: 'UAN002',
        pan_number: 'BCDEF2345G',
        aadhar_number: '234523452345',
        ifsc_code: 'PNB0001234',
        service_book: 'SB-002',
        present_address: 'Staff Quarters, Utkal B1 Mine',
        reason_of_exit: '',
        identification_mark: 'Scar on right hand',
        imz_pme_date: '2023-03-10',
        place_of_employment: 'Utkal B1 Mine',
        nominee_name: 'Sunita Devi',
        nominee_mobile: '8765432109',
        nominee_address: 'AT/PO-Barbil, Odisha',
        blood_group: 'B+',
        nit_number: 'NIT-002',
        status: 'Active',
        photo: '',
        relationship: 'Wife'
      }
    ];
    setEmployees(sampleEmployees);
  }, []);

  const handleLogin = (success) => {
    setIsLoggedIn(success);
  };

  const addEmployee = (employee) => {
    const newEmployee = {
      ...employee,
      id: `EMP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Active'
    };
    setEmployees(prev => [...prev, newEmployee]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {!isLoggedIn ? (
        <LoginPage onLogin={handleLogin} />
      ) : (
        <Dashboard employees={employees} onAddEmployee={addEmployee} />
      )}
    </div>
  );
}

export default App;