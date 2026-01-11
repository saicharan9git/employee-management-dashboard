import { useState } from "react";

export default function EmployeeList({ employees, setEmployees, setEditEmp }) {
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("");
  const [status, setStatus] = useState("");

  const del = (id) => {
    if (window.confirm("Delete employee?")) {
      setEmployees(employees.filter(e => e.id !== id));
    }
  };

  const printRow = (emp) => {
    const w = window.open("", "", "width=600,height=400");
    w.document.write(`
      <h3>Employee Details</h3>
      <p>Name: ${emp.name}</p>
      <p>Gender: ${emp.gender}</p>
      <p>DOB: ${emp.dob}</p>
      <p>State: ${emp.state}</p>
      <p>Status: ${emp.active ? "Active" : "Inactive"}</p>
    `);
    w.print();
    w.close();
  };

  // ✅ Combined filtering
  const filteredEmployees = employees.filter(emp => {
    return (
      emp.name.toLowerCase().includes(search.toLowerCase()) &&
      (gender ? emp.gender === gender : true) &&
      (status
        ? status === "active"
          ? emp.active
          : !emp.active
        : true)
    );
  });

  return (
    <>
      <h4>Employee List</h4>

      {/* Search & Filters */}
      <input
        placeholder="Search by name"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select value={gender} onChange={e => setGender(e.target.value)}>
        <option value="">All Genders</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <select value={status} onChange={e => setStatus(e.target.value)}>
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Gender</th>
            <th>DOB</th>
            <th>State</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.length === 0 && (
            <tr>
              <td colSpan="8" className="empty">
  No employees match your search
</td>
            </tr>
          )}

          {filteredEmployees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.image && <img src={emp.image} width="35" />}</td>
              <td>{emp.name}</td>
              <td>{emp.gender}</td>
              <td>{emp.dob}</td>
              <td>{emp.state}</td>
              <td>{emp.active ? "Active" : "Inactive"}</td>
              <td>
                <button onClick={() => setEditEmp(emp)}>Edit</button>
                <button onClick={() => del(emp.id)}>Delete</button>
                <button onClick={() => printRow(emp)}>Print</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
