import { AntdFlex } from "@/core/AntdWrappers";
import { Routes, Route, Outlet } from "react-router-dom";
import GeneralSessionsComponent from "./GeneralSessions/components";
import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";
const { GENERAL_SESSIONS } = ACADEMICS_ROUTES;

const TimeTable = () => {
  return (
    <AntdFlex className="flex-1 ovf-y" style={{ padding: "20px" }} gap={12}>
      <AntdFlex className="flex-1 ovf-y">
        <Routes>
          <Route path={GENERAL_SESSIONS} element={<GeneralSessionsComponent />} />
        </Routes>
        <Outlet />
      </AntdFlex>
    </AntdFlex>
  );
};

export default TimeTable;
