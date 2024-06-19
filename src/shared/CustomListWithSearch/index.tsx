import React from "react";
import { AntdMenu, AntdDivider, AntdInput, Typography, AntdFlex } from "@/core/AntdWrappers";
import { IAcademicYear } from "@/features/Settings/settings";
import { SearchOutlined } from "@ant-design/icons";
const { Text } = Typography;

import { themeConfig } from "@/ThemeConfig";

import "./style.scss";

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
    <AntdFlex vertical className="rs-org-custom-search">
      <AntdFlex vertical={true} className="">
        <AntdFlex className="rs-org-custom-search-head flex-column">
          <AntdInput placeholder="Search" className="custom-serach-box" addonBefore={<SearchOutlined />} />
          <AntdFlex className="custom-menu-list-head py-0.25">
            <Text className="fs-3 m-0 wp100 text-center" style={{ color: themeConfig.token.secondaryGrey }}>
              {title}
            </Text>
          </AntdFlex>
        </AntdFlex>
        <AntdMenu mode="inline" style={{ borderRight: 0 }} className="rs-org-custom-menu-list h-100 ovf-y">
          {academicYears.map((year, index) => (
            <React.Fragment key={year.key}>
              <AntdMenu.Item
                key={year.key}
                onClick={() => handleYearClick(year.key)}
                className="rs-org-custom-menu-list-menu fs-3 text-center"
              >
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
