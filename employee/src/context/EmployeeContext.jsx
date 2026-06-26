import { createContext, useState } from "react";

export const EmployeeContext = createContext();

function EmployeeProvider({ children }) {
  const [employee, setEmployee] = useState({
    name: "",
    department: "",
    role: "",
    status: "Active",
  });

  return (
    <EmployeeContext.Provider
      value={{ employee, setEmployee }}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

export default EmployeeProvider;