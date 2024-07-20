import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import EmployeesSettings from "@/features/Employees/EmployeesSettings";
import EmployeeRecords from "@/features/Employees/EmployeesRecords/containers";
import EmployeeLogins from "@/features/Employees/EmployeeLogins/containers";

import { AntdFlex } from "@/core/AntdWrappers";

import { EMPLOYEES_ROUTES } from "@/utils/constants/routeConstants";

const { EMPLOYEE_RECORDS, EMPLOYEE_SETTINGS, EMPLOYEE_LOGINS } = EMPLOYEES_ROUTES;

const Employees = () => {
  return (
    <AntdFlex className="flex-1 ovf-y py-1 px-0.5" gap={12}>
      <AntdFlex className="flex-1 ovf-y">
        <Routes>
          <Route index element={<Navigate to={EMPLOYEE_RECORDS} replace />} />
          <Route path={EMPLOYEE_SETTINGS} element={<EmployeesSettings />} />
          <Route path={EMPLOYEE_RECORDS} element={<EmployeeRecords />} />
          <Route path={EMPLOYEE_LOGINS} element={<EmployeeLogins />} />
          <Route path="*" element={<Navigate to={EMPLOYEE_RECORDS} replace />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default Employees;
