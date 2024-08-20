import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import { AntdFlex } from "@/core/AntdWrappers";

import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";
import Tools from "@/features/Academics/EvaluationTools/Tools/containers/index";

const { TOOLS } = ACADEMICS_ROUTES;

const ToolsFolder = () => {
  return (
    <AntdFlex className="flex-1 ovf-y pt-0.25 px-0.75" gap={12}>
      <AntdFlex className="flex-1 ovf-y">
        <Routes>
          <Route index element={<Navigate to={TOOLS} replace />} />
          <Route path={TOOLS} element={<Tools />} />
          <Route path="*" element={<Navigate to={TOOLS} replace />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default ToolsFolder;
