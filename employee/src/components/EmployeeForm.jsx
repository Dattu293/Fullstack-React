import { useContext } from "react";
import { EmployeeContext } from "../context/EmployeeContext";
function EmployeeForm() {
  const { employee, setEmployee } =
    useContext(EmployeeContext);
  const handleChange = (e) => {
    setEmployee({...employee,[e.target.name]: e.target.value,});
  };

  return (
    <div className="card">
      <h2>Employee Form</h2>
      <input type="text" name="name" placeholder="Enter Name" value={employee.name} onChange={handleChange} />
      <input type="text" name="department" placeholder="Enter Department" value={employee.department} onChange={handleChange} />
      <input type="text" name="role"placeholder="Enter Role" value={employee.role} onChange={handleChange} />
    </div>
  );
}
export default EmployeeForm;