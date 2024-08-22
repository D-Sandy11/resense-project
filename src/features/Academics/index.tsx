import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import CourseManagement from "@/features/Academics/CourseManagement/index";

import { AntdFlex } from "@/core/AntdWrappers";

import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";
import QuestionBank from "./QuestionBank/containers";

const { COURSE_MANAGEMENT, QUESTION_BANK } = ACADEMICS_ROUTES;

const Academics = () => {
  return (
    <AntdFlex className="flex-1 ovf-y pt-1 px-0.5" gap={12}>
      <AntdFlex className="flex-1 ovf-y">
        <Routes>
          <Route path={COURSE_MANAGEMENT} element={<CourseManagement />} />
          <Route path="*" element={<Navigate to={COURSE_MANAGEMENT} replace />} />
          <Route path={QUESTION_BANK} element={<QuestionBank />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default Academics;
