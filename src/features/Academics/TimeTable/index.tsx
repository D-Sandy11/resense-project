import { AntdFlex } from "@/core/AntdWrappers";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";

import { TIMETABLE_ROUTES } from "@/utils/constants/routeConstants";
import AcademicHolidaysContainer from "./AcademicHolidays/containers";

const { ACADEMIC_HOLIDAYS } = TIMETABLE_ROUTES;

const TimeTable = () => {
  return (
    <AntdFlex className="flex-1 ovf-y">
      <Routes>
        <Route index element={<Navigate to={ACADEMIC_HOLIDAYS} replace />} />
        <Route path={ACADEMIC_HOLIDAYS} element={<AcademicHolidaysContainer />} />
        <Route path="*" element={<Navigate to={ACADEMIC_HOLIDAYS} replace />} />
      </Routes>
      <Outlet />
    </AntdFlex>
  );
};

export default TimeTable;
