import React, { useState } from 'react';
import './App.css';

function App() {
  const [employees, setEmployees] = useState([
    { id: 1, firstname: 'Harsh', lastname: 'Shah', position: 'Software Engineer', department: 'IT', salary: 75000 },
    { id: 2, firstname: 'Smith', lastname: 'Pacholi', position: 'Project Manager', department: 'Operations', salary: 85000 },
    { id: 3, firstname: 'Kedar', lastname: 'Thakor', position: 'Designer', department: 'Design', salary: 65000 }
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    position: '',
    department: '',
    salary: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddEmployee = () => {
    const newEmployee = {
      id: Date.now(),
      ...formData,
      salary: Number(formData.salary)
    };

    setEmployees(prev => [...prev, newEmployee]);
    setFormData({ firstname: '', lastname: '', position: '', department: '', salary: '' });
    setIsAdding(false);
  };

  const handleEditEmployee = (emp) => {
    setEditingEmployee(emp);
    setFormData({
      firstname: emp.firstname,
      lastname: emp.lastname,
      position: emp.position,
      department: emp.department,
      salary: emp.salary
    });
  };

  const handleUpdateEmployee = () => {
    setEmployees(prev =>
      prev.map(emp =>
        emp.id === editingEmployee.id ? { ...emp, ...formData } : emp
      )
    );
    setEditingEmployee(null);
    setFormData({ firstname: '', lastname: '', position: '', department: '', salary: '' });
  };

  const handleDeleteEmployee = (id) => {
    setEmployees(prev => prev.filter(emp => emp.id !== id));
  };

  const filteredEmployees = employees.filter(emp =>
    `${emp.firstname} ${emp.lastname}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
   <div className="App">
  <header className="App-header">
    <h1>Employee Management System</h1>
  </header>

  <div className="controls">
    <button
      className="btn btn-primary"
      onClick={() => setIsAdding(true)}
    >
      Add Employee
    </button>
  </div>

  {(isAdding || editingEmployee) && (
    <div className="form-container">
      <input
        className="search-input"
        name="firstname"
        value={formData.firstname}
        onChange={handleInputChange}
        placeholder="First Name"
      />

      <input
        className="search-input"
        name="lastname"
        value={formData.lastname}
        onChange={handleInputChange}
        placeholder="Last Name"
      />

      <input
        className="search-input"
        name="position"
        value={formData.position}
        onChange={handleInputChange}
        placeholder="Position"
      />

      <input
        className="search-input"
        name="department"
        value={formData.department}
        onChange={handleInputChange}
        placeholder="Department"
      />

      <input
        className="search-input"
        name="salary"
        value={formData.salary}
        onChange={handleInputChange}
        placeholder="Salary"
      />

      <button
        className="btn btn-primary"
        onClick={isAdding ? handleAddEmployee : handleUpdateEmployee}
      >
        {isAdding ? "Add" : "Update"}
      </button>
    </div>
  )}

  <div className="employee-list">
    <input
      className="search-input"
      placeholder="Search..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />

    <table className="employee-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Position</th>
          <th>Department</th>
          <th>Salary</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {filteredEmployees.map(emp => (
          <tr key={emp.id}>
            <td>{emp.firstname} {emp.lastname}</td>
            <td>{emp.position}</td>
            <td>{emp.department}</td>
            <td>₹{emp.salary}</td>
            <td>
              <button
                className="btn btn-edit"
                onClick={() => handleEditEmployee(emp)}
              >
                Edit
              </button>

              <button
                className="btn btn-delete"
                onClick={() => handleDeleteEmployee(emp.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>
  );
}
export default App;
