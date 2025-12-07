import { useState } from "react";

function EmployeeForm() {
  const [form, setForm] = useState({
    name: "",
    designation: "",
    location: "",
    salary: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully! (No backend required)");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", width:"300px", gap:"10px" }}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="designation" placeholder="Designation" onChange={handleChange} required />
        <input name="location" placeholder="Location" onChange={handleChange} required />
        <input type="number" name="salary" placeholder="Salary" onChange={handleChange} required />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default EmployeeForm;
