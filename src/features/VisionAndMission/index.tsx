import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import UniversityInstitute from "@/features/VisionAndMission/UniversityInstituteLevel/containers/index";
import Department from "@/features/VisionAndMission/DepartmentLevel/containers/index";

import { AntdFlex } from "@/core/AntdWrappers";

import { VISION_AND_MISSION_ROUTES } from "@/utils/constants/routeConstants";

const { UNIVERSITY_INSTITUTE, DEPARTMENT } = VISION_AND_MISSION_ROUTES;

const VisionAndMission = () => {
  return (
    <AntdFlex className="flex-1 ovf-y py-1 px-0.5" gap={12}>
      <AntdFlex vertical className="flex-1 ovf-y">
        <Routes>
          <Route index element={<Navigate to={UNIVERSITY_INSTITUTE} replace />} />
          <Route path={UNIVERSITY_INSTITUTE} element={<UniversityInstitute />} />
          <Route path={DEPARTMENT} element={<Department />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default VisionAndMission;
