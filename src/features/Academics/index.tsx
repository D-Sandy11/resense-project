import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import GeneralSessionsContainer from "./TimeTable/GeneralSessions/containers";

import CourseManagement from "@/features/Academics/CourseManagement/index";
import QuestionBank from "@/features/Academics/QuestionBank/containers/index.tsx";
import Tools from "@/features/Academics/EvaluationTools/Tools/index";

import { AntdFlex } from "@/core/AntdWrappers";

import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";
import ProgramManagement from "@/features/Academics/ProgramManagement";

const { COURSE_MANAGEMENT, QUESTION_BANK, EVALUATION_TOOLS, TIME_TABLES, PROGRAM_MANAGEMENT } = ACADEMICS_ROUTES;

const Academics = () => {
  return (
    <AntdFlex className="flex-1 ovf-y" gap={12}>
      <Routes>
        <Route path={TIME_TABLES} element={<GeneralSessionsContainer />} />
        <Route path={COURSE_MANAGEMENT} element={<CourseManagement />} />
        <Route path={EVALUATION_TOOLS} element={<Tools />} />
        <Route path="*" element={<Navigate to={COURSE_MANAGEMENT} replace />} />
        <Route path={QUESTION_BANK} element={<QuestionBank />} />
        <Route path={PROGRAM_MANAGEMENT} element={<ProgramManagement />} />
      </Routes>
      <Outlet />
    </AntdFlex>
  );
};

export default Academics;
