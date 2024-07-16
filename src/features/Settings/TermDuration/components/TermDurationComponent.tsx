import React from "react";

import CustomModal from "@/shared/CustomModal";
import CustomListWithSearch from "@/shared/CustomListWithSearch";
import TermDurationEditForm from "@/features/Settings/TermDuration/components/TermDurationEditModal";

import { AntdFlex, Typography, AntdTabs, AntdSelect } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import {
  termDurationColumns,
  academicYears,
  termDurationData,
  termDurationData1,
} from "@/features/Settings/TermDuration/utils";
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
          <AntdFlex vertical={true} className="ovf-y">
            <CustomListWithSearch
              academicYears={academicYears}
              title={translator("settings.termDuration.academicYear")}
              onYearClick={handleYearClick}
            />
          </AntdFlex>
          <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
            <AntdFlex className="rs-card mh100 flex-column bg-light p-rel ovf-y">
              <AntdFlex justify="space-between" className="rs-action-item-wrap p-abs">
                <AntdSelect
                  style={{ width: "150px" }}
                  placeholder={translator("settings.termDuration.title")}
                  value={selectedTab}
                  //   onChange={handleFilterChange}
                  options={[{ value: "Regular", label: "Regular" }]}
                />
              </AntdFlex>
              <AntdFlex vertical gap="middle" className="rs-tabs">
                <AntdTabs defaultActiveKey="Diploma" onChange={handleChange}>
                  {tabData.map((tab) => (
                    <TabPane tab={tab.title} key={tab.key} className="px-0.75 py-1.5">
                      <CustomTable
                        isPagination={false}
                        dataSource={tab.dataSource}
                        columns={termDurationColumns(toggleEditModal)}
                      />
                    </TabPane>
                  ))}
                </AntdTabs>
              </AntdFlex>
            </AntdFlex>
          </AntdFlex>
        </AntdFlex>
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
        className="rs-org-modal rs-org-modal-md"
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
