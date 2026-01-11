import { useState } from "react";
import { getEmployees, saveEmployees } from "../utils/storage";

export default function useEmployees() {
  const [employees, setEmployees] = useState(getEmployees());

  const updateEmployees = (data) => {
    setEmployees(data);
    saveEmployees(data);
  };

  return { employees, updateEmployees };
}
