import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import EmployeeMasters from "@/features/Employees/EmployeesSettings/Masters/index";

import { AntdFlex } from "@/core/AntdWrappers";

import { EMPLOYEES_ROUTES } from "@/utils/constants/routeConstants";

const { MASTER } = EMPLOYEES_ROUTES;

const EmployeesSettings = () => {
  return (
    <AntdFlex className="flex-1 ovf-y pt-1 px-0.5" gap={12}>
      <AntdFlex className="flex-1 ovf-y">
        <Routes>
          <Route index element={<Navigate to={MASTER} replace />} />
          <Route path={MASTER} element={<EmployeeMasters />} />
          {/* TODO */}
          {/* <Route path={FORM_FIELDS} element={<EmployeeFormFields />} /> */}
          <Route path="*" element={<Navigate to={MASTER} replace />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default EmployeesSettings;
