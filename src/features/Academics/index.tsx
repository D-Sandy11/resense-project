import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import CourseManagement from "@/features/Academics/CourseManagement/index";
import QuestionBank from "@/features/Academics/QuestionBank/containers/index.tsx";
import DifficultyLevelContainer from "@/features/Academics/QuestionBank/DifficultyLevel/containers/index.tsx";
import Tools from "@/features/Academics/EvaluationTools/Tools/index";

import { AntdFlex } from "@/core/AntdWrappers";

import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";

const { COURSE_MANAGEMENT, QUESTION_BANK, DIFFICULTY_LEVEL, EVALUATION_TOOLS } = ACADEMICS_ROUTES;

const Academics = () => {
  return (
    <AntdFlex className="flex-1 ovf-y p-1" gap={12}>
      <AntdFlex className="flex-1 ovf-y">
        <Routes>
          <Route path={COURSE_MANAGEMENT} element={<CourseManagement />} />
          <Route path={EVALUATION_TOOLS} element={<Tools />} />
          <Route path="*" element={<Navigate to={COURSE_MANAGEMENT} replace />} />
          <Route path={QUESTION_BANK} element={<QuestionBank />} />
          <Route path={DIFFICULTY_LEVEL} element={<DifficultyLevelContainer />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default Academics;
