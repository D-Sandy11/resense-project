import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import CurriculumScheme from "@/features/Academics/ProgramManagement/CurriculumScheme/container";

import { AntdFlex } from "@/core/AntdWrappers";

import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";

const { CURRICULUM_SCHEME } = ACADEMICS_ROUTES;

const ProgramManagement = () => {
  return (
    <AntdFlex className="flex-1 ovf-y" gap={12}>
      <AntdFlex className="flex-1 ovf-y">
        <Routes>
          <Route index element={<Navigate to={CURRICULUM_SCHEME} replace />} />
          <Route path={CURRICULUM_SCHEME} element={<CurriculumScheme />} />
          <Route path="*" element={<Navigate to={CURRICULUM_SCHEME} replace />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default ProgramManagement;
