import React from "react";
import { useParams } from "react-router-dom";
import { createContext } from "react";

import EmployeeDetailsComponent from "@/features/Employees/EmployeesRecords/EmployeeDetails/component";
import { useFetchEmployeeBasicDetailsQuery } from "@/features/Employees/EmployeesRecords/EmployeeDetails/api";
import { IEmployeeApiResponseAttributes } from "../EmployeeDetails";

// Create the context
// eslint-disable-next-line react-refresh/only-export-components
export const EmployeeDetailsContext = createContext<IEmployeeApiResponseAttributes | undefined>(undefined);

const EmployeeDetailsContainer: React.FC = () => {
  // Main container where the employee details with ( <= (back button)) will be present
  const { uid } = useParams<{ uid: string }>();

  const { data: employeeBasicDetailsData } = useFetchEmployeeBasicDetailsQuery({ employeeUId: uid || "" });

  // Use the fetched data or fallback to default values
  const employeeBasicDetails = employeeBasicDetailsData?.data?.attributes;

  return (
    <EmployeeDetailsContext.Provider value={employeeBasicDetails}>
      <EmployeeDetailsComponent />
    </EmployeeDetailsContext.Provider>
  );
};

export default EmployeeDetailsContainer;
