import { AntdFlex } from "@/core/AntdWrappers";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";

import { TIMETABLE_ROUTES } from "@/utils/constants/routeConstants";
import AcademicHolidaysContainer from "./AcademicHolidays/containers";
import GeneralSessionsContainer from "./GeneralSessions/containers";
import DayFormatSettingsContainer from "./DayFormatSettings/containers";

const { TIME_TABLES, ACADEMIC_HOLIDAYS, DAYFORMAT_SETTINGS } = TIMETABLE_ROUTES;

const TimeTable = () => {
  return (
    <AntdFlex className="flex-1 ovf-y">
      <Routes>
        <Route index element={<Navigate to={ACADEMIC_HOLIDAYS} replace />} />
        <Route path={ACADEMIC_HOLIDAYS} element={<AcademicHolidaysContainer />} />
        <Route path={TIME_TABLES} element={<GeneralSessionsContainer />} />
        <Route path={DAYFORMAT_SETTINGS} element={<DayFormatSettingsContainer />} />
        <Route path="*" element={<Navigate to={TIME_TABLES} replace />} />
      </Routes>
      <Outlet />
    </AntdFlex>
  );
};

export default TimeTable;
