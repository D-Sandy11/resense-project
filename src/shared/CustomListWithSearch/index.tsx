import React from "react";
import { AntdMenu, AntdDivider, AntdInput, AntdTypography, AntdFlex } from "@/core/AntdWrappers";
import { IAcademicYear } from "@/features/Settings/settings";

interface AcademicYearListProps {
  academicYears: IAcademicYear[];
  title: string;
  onYearClick: (id: string) => void;
}

const CustomListWithSearch: React.FC<AcademicYearListProps> = ({ academicYears, title, onYearClick }) => {
  const handleYearClick = (id: string) => {
    onYearClick(id);
  };

  return (
    <AntdFlex vertical>
      <AntdFlex vertical={true} style={{ padding: 10, border: "1px solid #ccc", height: "100%" }}>
        <AntdInput placeholder="Search" style={{ marginBottom: 16 }} />
        <AntdMenu mode="inline" style={{ borderRight: 0 }}>
          <AntdTypography.Title level={5} style={{ margin: 0 }}>
            {title}
          </AntdTypography.Title>
          {academicYears.map((year, index) => (
            <React.Fragment key={year.key}>
              <AntdMenu.Item key={year.key} onClick={() => handleYearClick(year.key)}>
                {year.academicYear}
              </AntdMenu.Item>
              {index < academicYears.length - 1 && <AntdDivider style={{ margin: 0 }} />}
            </React.Fragment>
          ))}
        </AntdMenu>
      </AntdFlex>
    </AntdFlex>
  );
};

export default CustomListWithSearch;
