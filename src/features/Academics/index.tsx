import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import { AntdFlex } from "@/core/AntdWrappers";

import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";
import CourseManagement from "./CourseManagement;";

const { COURSE_MANAGEMENT } = ACADEMICS_ROUTES;

const Academics = () => {
  return (
    <AntdFlex className="flex-1 ovf-y pt-1 px-0.5" gap={12}>
      <AntdFlex className="flex-1 ovf-y">
        <Routes>
          {/* <Route index element={<Navigate to={EMPLOYEE_RECORDS} replace />} /> */}
          <Route path={COURSE_MANAGEMENT} element={<CourseManagement />} />
          {/* TODO */}
          {/* <Route path={EMPLOYEE_RECORDS} element={<EmployeeRecords />} /> */}
          <Route path="*" element={<Navigate to={COURSE_MANAGEMENT} replace />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default Academics;
