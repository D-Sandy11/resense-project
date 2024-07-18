import React from "react";

import { AntdFlex, Typography, AntdSelect } from "@/core/AntdWrappers";

import CustomTab from "@/shared/CustomTab";
import { CustomTable } from "@/shared/CustomTable";
import CustomListWithSearch from "@/shared/CustomListWithSearch";

import { termDurationColumns } from "@/features/Settings/TermDuration/utils";

import translator from "@/i18n/translator";

import { ITabChildrenProps, ITermDurationProps } from "@/features/Settings/TermDuration/termDuration";

const { Title } = Typography;

const TermDuration: React.FC<ITermDurationProps> = ({
  handleYearClick,
  academicYears,
  termDataList,
  listKeyValueData,
  transformTermData,
}) => {
  const getMatchingObject = (eduLevel: string, listKeyValueData: { value: string; label: string }[]) => {
    const match = listKeyValueData.find((item) => item.value === eduLevel);
    return match ? match.label : null;
  };

  // This is tab children
  const TabChildren: React.FC<ITabChildrenProps> = ({ eduLevel }) => {
    const termData = termDataList?.find((term) => term?.attributes?.edu_level === eduLevel);
    const transformedTermData = termData ? transformTermData(termData) : [];

    return (
      <CustomTable
        isPagination={false}
        dataSource={transformedTermData}
        columns={termDurationColumns()} //toggleEditModal
        className="wp100"
      />
    );
  };
  // This code is for TabItems
  const tabItems =
    termDataList?.map((term) => {
      const eduLevel = term.attributes.edu_level;
      const matchedEduLevelData = getMatchingObject(eduLevel, listKeyValueData?.data.edu_levels);

      return {
        key: eduLevel,
        label: matchedEduLevelData ?? "",
        children: <TabChildren eduLevel={eduLevel} />,
      };
    }) ?? [];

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
                <AntdFlex justify="space-between" className="rs-action-item-wrap p-abs">
                  <AntdSelect
                    style={{ width: "150px" }}
                    placeholder={translator("settings.termDuration.title")}
                    options={[{ value: "Regular", label: "Regular" }]}
                  />
                </AntdFlex>
                <AntdFlex vertical gap="middle" className="rs-tabs">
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
