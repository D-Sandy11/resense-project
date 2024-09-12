import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import CourseMaster from "@/features/Academics/CourseManagement/CourseMasters/index";

import { AntdFlex } from "@/core/AntdWrappers";

import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";

const { MASTER } = ACADEMICS_ROUTES;

const CourseManagement = () => {
  return (
    <AntdFlex className="flex-1 ovf-y" style={{ padding: "20px" }} gap={12}>
      <AntdFlex className="flex-1 ovf-y">
        <Routes>
          <Route index element={<Navigate to={MASTER} replace />} />
          <Route path={MASTER} element={<CourseMaster />} />
          <Route path="*" element={<Navigate to={MASTER} replace />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default CourseManagement;
