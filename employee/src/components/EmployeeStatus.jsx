import { useContext } from "react";
import { EmployeeContext } from "../context/EmployeeContext";
function EmployeeStatus() {
  const { employee } = useContext(EmployeeContext);
  return (
    <div className="card">
      <h2>Status</h2>
      <h3>{employee.status}</h3>
    </div>
  );
}
export default EmployeeStatus;