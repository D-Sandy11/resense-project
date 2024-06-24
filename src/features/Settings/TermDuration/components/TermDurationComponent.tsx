import React from "react";

import CustomModal from "@/shared/CustomModal";
import CustomListWithSearch from "@/shared/CustomListWithSearch";
import TermDurationEditForm from "@/features/Settings/TermDuration/components/TermDurationEditModal";

import { AntdFlex, Typography, AntdTabs, AntdSelect, AntdCard } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { termDurationColumns, termDurationData, termDurationData1 } from "@/features/Settings/TermDuration/utils";
import { CustomTable } from "@/shared/CustomTable";
import { ITermDurationProps } from "@/features/Settings/TermDuration/termDuration";

const { TabPane } = AntdTabs;
const { Title } = Typography;

const tabData = [
  { title: "Diploma", key: "Diploma", dataSource: termDurationData },
  { title: "PG", key: "PG", dataSource: termDurationData1 },
  { title: "UG", key: "UG", dataSource: termDurationData },
];

const TermDuration: React.FC<ITermDurationProps> = ({
  formik,
  handleYearClick,
  handleChange,
  selectedTab,
  isEditModalOpen,
  toggleEditModal,
  handleFormSubmit,
  academicYears,
  termDataList,
}) => {
  console.log("termDataList" + JSON.stringify(termDataList));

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
            <AntdTabs defaultActiveKey="Diploma" onChange={handleChange}>
              {tabData.map((tab) => (
                <TabPane tab={tab.title} key={tab.key}>
                  <CustomTable
                    isPagination={false}
                    dataSource={tab.dataSource}
                    columns={termDurationColumns(toggleEditModal)}
                  />
                </TabPane>
              ))}
            </AntdTabs>
            <AntdSelect
              placeholder={translator("settings.termDuration.title")}
              value={selectedTab}
              //   onChange={handleFilterChange}
              options={[{ value: "Regular", label: "Regular" }]}
            />
          </AntdFlex>
        </AntdCard>
      </AntdFlex>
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
    </AntdFlex>
  );
};

export default TermDuration;
