import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import EmployeeMasters from "@/features/Employees/EmployeesSettings/Masters/index";
import FormFields from "@/features/Employees/EmployeesSettings/FormFields/containers/index";

import { AntdFlex } from "@/core/AntdWrappers";

import { EMPLOYEES_ROUTES } from "@/utils/constants/routeConstants";

const { MASTER, FORM_FIELDS } = EMPLOYEES_ROUTES;

const EmployeesSettings = () => {
  return (
    <AntdFlex className="flex-1 ovf-y pt-0.25 px-0.75" gap={12}>
      <AntdFlex className="flex-1 ovf-y">
        <Routes>
          <Route index element={<Navigate to={MASTER} replace />} />
          <Route path={MASTER} element={<EmployeeMasters />} />
          <Route path={FORM_FIELDS} element={<FormFields />} />
          <Route path="*" element={<Navigate to={MASTER} replace />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default EmployeesSettings;
