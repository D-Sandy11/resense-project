import React from "react";
import CustomModal from "@/shared/CustomModal";
import CustomListWithSearch from "@/shared/CustomListWithSearch";
import TermDurationEditForm from "@/features/Settings/TermDuration/components/TermDurationEditModal";

import { AntdFlex, Typography, AntdSelect, AntdCard } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { termDurationColumns } from "@/features/Settings/TermDuration/utils";
import { CustomTable } from "@/shared/CustomTable";
import CustomTabs from "@/shared/CustomTab";

import { ITermDurationProps, TermData } from "@/features/Settings/TermDuration/termDuration"; // Assuming these types are defined

const { Title } = Typography;

const TermDuration: React.FC<ITermDurationProps> = ({
  formik,
  handleYearClick,
  isEditModalOpen,
  toggleEditModal,
  handleFormSubmit,
  academicYears,
  termDataList,
  listKeyValueData,
}) => {
  // Adding this logic part in Component, as I am creating tabs dynamically, and if i took that tabItems from container
  // that is causing loading issue

  const transformTermData = (data: TermData) => {
    console.log("transformTermData data" + JSON.stringify(data));

    const consolidatedData: { [key: string]: string } = {};

    const academicYear = data.attributes.academic_year;
    const educationLevel = data.attributes.edu_level;
    const termType = data.attributes.term_type;

    data.attributes.term_academic_patterns.forEach((pattern: any) => {
      const termName = pattern.attributes.term_name;

      consolidatedData[`${termName}_start_date`] = pattern.attributes.start_date;
      consolidatedData[`${termName}_end_date`] = pattern.attributes.end_date;
      consolidatedData[`${termName}_uid`] = pattern.attributes.uid;
      consolidatedData[`academic_pattern`] = pattern.attributes.academic_pattern;
      consolidatedData[`academicYear`] = academicYear;
      consolidatedData[`educationLevel`] = educationLevel;
      consolidatedData[`termType`] = termType;
    });
    return [consolidatedData];
  };

  interface TabChildrenProps {
    eduLevel: string;
  }

  const TabChildren: React.FC<TabChildrenProps> = ({ eduLevel }) => {
    // We need to filter the termDataList to get the term_academic_patterns for the matching eduLevel
    const termData = termDataList?.find((term) => term?.attributes?.edu_level === eduLevel);
    const transformedTermData = termData ? transformTermData(termData) : [];

    return (
      <CustomTable
        isPagination={false}
        dataSource={transformedTermData}
        columns={termDurationColumns(toggleEditModal)}
        className="wp100"
      />
    );
  };

  // This function is to find matching eduLevel
  const getMatchingObject = (eduLevel: string, listKeyValueData: { value: string; label: string }[]) => {
    const match = listKeyValueData.find((item) => item.value === eduLevel);
    return match ? match.label : null;
  };

  const items = termDataList?.map((term) => {
    const eduLevel = term.attributes.edu_level;
    const matchedEduLevelData = getMatchingObject(eduLevel, listKeyValueData?.data.edu_levels);
    return {
      key: eduLevel,
      label: matchedEduLevelData,
      children: <TabChildren eduLevel={eduLevel} />,
    };
  });

  return (
    <AntdFlex vertical>
      <AntdFlex justify="space-between">
        <AntdFlex align="left">
          <Title level={4} style={{ margin: 0 }}>
            {translator("settings.termDuration.title")}
          </Title>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex gap="middle" justify="start">
        <CustomListWithSearch
          year={academicYears}
          title={translator("settings.termDuration.academicYear")}
          onYearClick={handleYearClick}
        />

        <AntdCard title="2023-24" bordered={true}>
          <AntdFlex>
            <AntdFlex className="flex-column bg-light p-rel flex-1 ovf-y">
              {items.length > 0 && <CustomTabs items={items} />}
            </AntdFlex>
            <AntdSelect
              placeholder={translator("settings.termDuration.title")}
              // value={selectedTab}
              // onChange={handleFilterChange}
              options={[{ value: "Regular", label: "Regular" }]}
            />
          </AntdFlex>
        </AntdCard>
      </AntdFlex>

      {isEditModalOpen && (
        <CustomModal
          title={translator("settings.termDuration.editTitle")}
          isOpen={isEditModalOpen}
          closable={false}
          footer={null}
          width={500}
          primaryButtonText="Update"
          cancelText="Cancel"
          handlePrimaryButtonClick={handleFormSubmit}
          handleOnCancel={toggleEditModal}
        >
          <TermDurationEditForm
            setFieldValue={formik.setFieldValue}
            values={formik.values}
            errors={formik.errors}
            touched={formik.touched}
          />
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default TermDuration;
