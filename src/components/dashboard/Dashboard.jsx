import { logout } from "../../utils/auth";
import useEmployees from "../../hooks/useEmployees";
import EmployeeForm from "../employee/EmployeeForm";
import EmployeeList from "../employee/EmployeeList";
import { useState } from "react";

export default function Dashboard({ setLoggedIn }) {
  const { employees, updateEmployees } = useEmployees();
  const [editEmp, setEditEmp] = useState(null);

  return (
    <div className="container">
      <button onClick={() => { logout(); setLoggedIn(false); }}>Logout</button>

      <h3>Total Employees: {employees.length}</h3>

      <EmployeeForm
        employees={employees}
        setEmployees={updateEmployees}
        editEmp={editEmp}
        setEditEmp={setEditEmp}
      />

      <EmployeeList
        employees={employees}
        setEmployees={updateEmployees}
        setEditEmp={setEditEmp}
      />
    </div>
  );
}
