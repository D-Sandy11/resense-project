import { Navigate, Outlet, Route, Routes } from "react-router-dom";

import { AntdFlex } from "@/core/AntdWrappers";

import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";
import ToolsRoutes from "@/features/Academics/EvaluationTools/Tools/index";

const { EVALUATION_TOOLS, TOOLS } = ACADEMICS_ROUTES;

const EvaluationTools = () => {
  return (
    <AntdFlex className="flex-1 ovf-y pt-0.25 px-0.75" gap={12}>
      <AntdFlex className="flex-1 ovf-y">
        <Routes>
          <Route index element={<Navigate to={EVALUATION_TOOLS} replace />} />
          <Route path={TOOLS} element={<ToolsRoutes />} />
          <Route path="*" element={<Navigate to={EVALUATION_TOOLS} replace />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default EvaluationTools;
