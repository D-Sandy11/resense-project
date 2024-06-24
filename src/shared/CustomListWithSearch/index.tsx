import React, { useState, useMemo } from "react";
import { Menu, Divider, Input, Typography } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { AntdFlex } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

const { Title } = Typography;

interface AcademicYearListProps {
  year: Array<{ value: string; label: string }>;
  title: string;
  onYearClick: (id: string) => void;
}

const CustomListWithSearch: React.FC<AcademicYearListProps> = ({ year, title, onYearClick }) => {
  console.log("years====>" + year);

  const academicYearsData = useMemo(
    () =>
      year?.map((yr) => ({
        key: yr.value,
        academicYear: yr.label,
        academicYearLowerCase: yr.label.toLowerCase(),
      })),
    [year],
  );

  const [searchTerm, setSearchTerm] = useState<string>("");

  const handleYearClick = (id: string) => {
    onYearClick(id);
  };

  const filteredAcademicYears = academicYearsData?.filter((yr) =>
    yr.academicYearLowerCase.includes(searchTerm.toLowerCase()),
  );

  return (
    <AntdFlex vertical>
      <Input
        placeholder={translator("settings.academicYear.searchPlaceholder")}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        prefix={<SearchOutlined />}
      />
      <Menu mode="inline" style={{ borderRight: 0 }}>
        <Title level={5} style={{ margin: 0 }}>
          {title}
        </Title>
        {filteredAcademicYears?.map((yr, index) => (
          <React.Fragment key={yr.key}>
            <Menu.Item key={yr.key} onClick={() => handleYearClick(yr.key)}>
              {yr.academicYear}
            </Menu.Item>
            {index < filteredAcademicYears?.length - 1 && <Divider style={{ margin: 0 }} />}
          </React.Fragment>
        ))}
      </Menu>
    </AntdFlex>
  );
};

export default CustomListWithSearch;
