import React from "react";

import { AntdFlex, Typography } from "@/core/AntdWrappers";

import CustomTab from "@/shared/CustomTab";
import CustomListWithSearch from "@/shared/CustomListWithSearch";

import translator from "@/i18n/translator";

import { ITermDurationProps } from "@/features/Settings/TermDuration/termDuration";

const { Title } = Typography;

const TermDuration: React.FC<ITermDurationProps> = ({
  handleYearClick,
  academicYears,
  termDataList,
  tabItems,
  selectedAcademicYearFromList,
  //onTermTypeChange, TODO : Need to implement in future
}) => {
  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <Title level={5} className="fw-bold">
          {translator("settings.termDuration.title")}
        </Title>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y flex-column">
        <AntdFlex className="flex-1 ovf-y" gap={12}>
          <AntdFlex vertical className="ovf-y">
            <CustomListWithSearch
              year={academicYears}
              title={translator("settings.termDuration.academicYear")}
              onYearClick={handleYearClick}
            />
          </AntdFlex>

          {termDataList ? (
            <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
              <AntdFlex className="rs-card mh100 flex-column bg-light p-rel ovf-y">
                {/* ToDo: This feature will need to implement in future
                <AntdFlex justify="space-between" className="rs-action-item-wrap p-abs">
                  <AntdSelect
                    style={{ width: "150px" }}
                    placeholder={translator("settings.termDuration.title")}
                    options={[{ value: "Regular", label: "Regular" }]}
                    onChange={(value) => {
                      onTermTypeChange(value);
                    }}
                  />
                </AntdFlex> */}
                <AntdFlex vertical gap="middle" className="rs-tabs ">
                  <Title level={5} className="table-with-heading m-1">
                    {selectedAcademicYearFromList}
                  </Title>
                  {tabItems.length > 0 && <CustomTab items={tabItems} />}
                </AntdFlex>
              </AntdFlex>
            </AntdFlex>
          ) : (
            <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
              <AntdFlex className="rs-card mh100 flex-column bg-light p-rel ovf-y">
                <Title level={5} className="fw-bold">
                  {translator("settings.termDuration.noDataFound")}
                </Title>
              </AntdFlex>
            </AntdFlex>
          )}
        </AntdFlex>
      </AntdFlex>
    </AntdFlex>
  );
};

export default TermDuration;
