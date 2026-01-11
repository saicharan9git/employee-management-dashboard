import { useEffect, useState } from "react";

const empty = {
  name: "",
  gender: "",
  dob: "",
  state: "",
  active: true,
  image: ""
};

export default function EmployeeForm({ employees, setEmployees, editEmp, setEditEmp }) {
  const [emp, setEmp] = useState(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editEmp) setEmp(editEmp);
  }, [editEmp]);

  const validate = () => {
    if (!emp.name.trim()) return "Full Name is required";
    if (!emp.gender) return "Gender is required";
    if (!emp.dob) return "Date of Birth is required";
    if (!emp.state) return "State is required";
    if (!emp.image) return "Profile Image is required";
    return "";
  };

  const save = () => {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    const list = editEmp
      ? employees.map(e => e.id === emp.id ? emp : e)
      : [...employees, { ...emp, id: Date.now() }];

    setEmployees(list);
    setEmp(empty);
    setEditEmp(null);
    setError("");
  };

  return (
    <div>
      <h4>{editEmp ? "Edit" : "Add"} Employee</h4>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="Full Name"
        value={emp.name}
        onChange={e => setEmp({ ...emp, name: e.target.value })}
      />

      <select
        value={emp.gender}
        onChange={e => setEmp({ ...emp, gender: e.target.value })}
      >
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <input
        type="date"
        value={emp.dob}
        onChange={e => setEmp({ ...emp, dob: e.target.value })}
      />

      <select
        value={emp.state}
        onChange={e => setEmp({ ...emp, state: e.target.value })}
      >
        <option value="">Select State</option>
        <option>Karnataka</option>
        <option>Tamil Nadu</option>
        <option>Kerala</option>
      </select>

      {/* Profile Image Upload */}
      <label>Upload Profile</label>
      <input
        type="file"
        accept="image/*"
        onChange={e => {
          const file = e.target.files[0];
          if (!file) return;

          const reader = new FileReader();
          reader.onload = () => setEmp({ ...emp, image: reader.result });
          reader.readAsDataURL(file);
        }}
      />

      {/* Image Preview */}
      {emp.image && (
        <div>
          <p>Image Preview:</p>
          <img src={emp.image} alt="Preview" width="80" />
        </div>
      )}

      <label>
        <input
          type="checkbox"
          checked={emp.active}
          onChange={e => setEmp({ ...emp, active: e.target.checked })}
        />
        Active
      </label>

      <button onClick={save}>Save</button>
    </div>
  );
}
