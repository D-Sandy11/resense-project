import React, { useState, useEffect } from "react";
import { AntdMenu, AntdDivider, AntdInput, AntdFlex, Typography } from "@/core/AntdWrappers";
import { SearchOutlined } from "@/core/AntdIconsWrappers";

const { Text } = Typography;

import { themeConfig } from "@/ThemeConfig";

import "@/shared/CustomListWithSearch/style.scss";

interface AcademicYearListProps {
  year: Array<{ value: string; label: string }>;
  title: string;
  onYearClick: (id: string) => void;
  defaultSelectedYear?: string;
}

const CustomListWithSearch: React.FC<AcademicYearListProps> = ({ year, title, onYearClick, defaultSelectedYear }) => {
  const academicYearsData = year.map((yr) => ({
    key: yr.value,
    academicYear: yr.label,
    academicYearLowerCase: yr.label.toLowerCase(),
  }));

  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>("");

  useEffect(() => {
    if (defaultSelectedYear) {
      // Call the click handler with the default selected scheme program
      onYearClick(defaultSelectedYear);
      setSelectedYear(defaultSelectedYear);
    }
  }, [defaultSelectedYear, academicYearsData.length]);

  useEffect(() => {
    if (academicYearsData.length > 0 && !selectedYear) {
      setSelectedYear(academicYearsData[0].key);
      onYearClick(academicYearsData[0].key);
    }
  }, [academicYearsData, onYearClick, selectedYear, academicYearsData.length]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleYearClick = (id: string) => {
    setSelectedYear(id);
    onYearClick(id);
  };

  const filteredAcademicYears = academicYearsData.filter((yr) =>
    yr.academicYearLowerCase.includes(searchTerm.toLowerCase()),
  );

  return (
    <AntdFlex vertical className="rs-org-custom-search">
      <AntdFlex vertical={true} className="">
        <AntdFlex className="rs-org-custom-search-head flex-column">
          <AntdInput
            placeholder="Search"
            className="custom-serach-box custom-search-clear-box fs-5"
            addonBefore={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} className="p-0.5" />}
            value={searchTerm}
            onChange={handleSearchChange}
            allowClear
          />
          <AntdFlex className="custom-menu-list-head py-0.25 px-0.75">
            <Text className="custom-menu-head fs-2 fw-semibold m-0 wp100">{title}</Text>
          </AntdFlex>
        </AntdFlex>
        <AntdMenu
          mode="inline"
          style={{ borderRight: 0 }}
          className="rs-org-custom-menu-list h-100 ovf-y"
          selectedKeys={[selectedYear]}
        >
          {filteredAcademicYears.map((yr, index) => (
            <React.Fragment key={yr.key}>
              <AntdMenu.Item
                key={yr.key}
                onClick={() => handleYearClick(yr.key)}
                className="rs-org-custom-menu-list-menu fs-3"
              >
                {yr.academicYear}
              </AntdMenu.Item>
              {index < filteredAcademicYears.length - 1 && <AntdDivider style={{ margin: 0 }} />}
            </React.Fragment>
          ))}
        </AntdMenu>
      </AntdFlex>
    </AntdFlex>
  );
};

export default CustomListWithSearch;
