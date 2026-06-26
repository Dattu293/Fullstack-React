import EmployeeForm from "./EmployeeForm";
import EmployeeDetails from "./EmployeeDetails";
import EmployeeStatus from "./EmployeeStatus";
import EmployeeControls from "./EmployeeControls";

function Dashboard() {
  return (
    <div className="container">
      <h1>Employee Dashboard</h1>
      <EmployeeForm />
      <EmployeeDetails />
      <EmployeeStatus />
      <EmployeeControls />
    </div>
  );
}
export default Dashboard;