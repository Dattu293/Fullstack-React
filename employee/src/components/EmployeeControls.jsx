import { useContext } from "react";
import { EmployeeContext } from "../context/EmployeeContext";

function EmployeeControls() {
  const { employee, setEmployee } =useContext(EmployeeContext);
  const toggleStatus = () => {
    setEmployee({...employee,status:employee.status === "Active"? "Inactive": "Active",});
  };

  return (
    <div className="card">
      <h2>Controls</h2>
      <button onClick={toggleStatus}>
        Toggle Status
      </button>
    </div>
  );
}
export default EmployeeControls;