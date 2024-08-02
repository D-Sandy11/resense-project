import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import CourseManagement from "@/features/Academics/CourseManagement/index";

import { AntdFlex } from "@/core/AntdWrappers";

import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";

const { COURSE_MANAGEMENT } = ACADEMICS_ROUTES;

const Academics = () => {
  return (
    <AntdFlex className="flex-1 ovf-y pt-1 px-0.5" gap={12}>
      <AntdFlex className="flex-1 ovf-y">
        <Routes>
          <Route path={COURSE_MANAGEMENT} element={<CourseManagement />} />
          <Route path="*" element={<Navigate to={COURSE_MANAGEMENT} replace />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default Academics;
