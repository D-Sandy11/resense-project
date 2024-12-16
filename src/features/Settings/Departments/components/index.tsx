import React from "react";

import { AntdButton, AntdFlex, AntdInput, AntdTypography, Typography } from "@/core/AntdWrappers";

import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";
import CreateAcademicDeptModal from "@/features/Settings/Departments/components/CreateAcademicDeptModal";
import CustomTabs from "@/shared/CustomTab";

import { departmentColumns, nonAcaDepartmentColumns } from "@/features/Settings/Departments/utils";
import { ACADEMIC, NONACADEMIC } from "@/features/Settings/constants";

import translator from "@/i18n/translator";

import { IDepartmentComponent } from "@/features/Settings/Departments/department2";

import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";
import { IDeptColumns } from "../department";

const { ACTIVE_DEPARTMENTS, CLOSED_DEPARTMENTS } = SETTINGS_ROUTES;
const { Title } = Typography;

const DepartmentsComponent: React.FC<IDepartmentComponent> = ({
  toggleCreateAcademicDept,
  isCreateAcademicModalOpen,
  formik,
  filteredDepartments,
  eduLevelData,
  commencementYearData,
  educationalUnitData,
  facultyData,
  subFacultyData,
  handleFacultyChange,
  handleEduLevelChange,
  activeView,
  setActiveView,
  handleOnCancel,
  organisationType,
  onEduUnitChanged,
  selectedClubbedVal,
  handleOnSearch,
  handleShowPrefix,
  handleRunProgram,
  handleFirstYearUGDepartmentChanged,
  isOptionTypeUniversity,
}) => {
  const ActiveDepartments = () => {
    return (
      <CustomTable
        isPagination={{
          showQuickJumper: true,
          showSizeChanger: true,
          showTotal: (total, range) => (
            <AntdFlex className="pagination-total" gap={15}>
              <AntdTypography.Text>
                {translator("employee.employeeRecord.showing")}
                <AntdTypography.Text strong>{range[1]}</AntdTypography.Text> {translator("employee.employeeRecord.of")}{" "}
                {total}
              </AntdTypography.Text>
            </AntdFlex>
          ),
        }}
        dataSource={filteredDepartments}
        columns={departmentColumns(organisationType) as IDeptColumns[]}
        className="rs-org-scroll-table custom-pagination pt-1"
        scroll={{ x: true, y: "true" }}
      />
    );
  };

  const ClosedDepartments = () => {
    return (
      <CustomTable
        isPagination={{
          showQuickJumper: true,
          showSizeChanger: true,
          showTotal: (total, range) => (
            <AntdFlex className="pagination-total" gap={15}>
              <AntdTypography.Text>
                {translator("employee.employeeRecord.showing")}
                <AntdTypography.Text strong>{range[1]}</AntdTypography.Text> {translator("employee.employeeRecord.of")}{" "}
                {total}
              </AntdTypography.Text>
            </AntdFlex>
          ),
        }}
        dataSource={filteredDepartments}
        columns={departmentColumns(organisationType, true) as IDeptColumns[]}
        className="rs-org-scroll-table custom-pagination pt-1"
        scroll={{ x: true, y: "true" }}
      />
    );
  };

  const showAcademicDepartments = () => {
    setActiveView(ACADEMIC);
  };

  const showNonAcademicDepartments = () => {
    setActiveView(NONACADEMIC);
  };

  const renderView = () => {
    switch (activeView) {
      case ACADEMIC:
        return (
          <AntdFlex vertical gap="large" className="p-1 flex-1 ovf-y">
            <CustomTabs
              items={items}
              primaryButtonText={translator("settings.departments.createDepartment")}
              handlePrimaryButtonClick={toggleCreateAcademicDept}
              searchPlaceHolderText={translator("settings.departments.searchPlaceholder")}
              handleOnClickSearch={handleOnSearch}
            />
          </AntdFlex>
        );
      case NONACADEMIC:
        return (
          <AntdFlex vertical gap="small" className="p-1 flex-1 ovf-y">
            <AntdFlex justify="flex-end">
              <AntdInput
                className="rs-search-box mr-1 fs-3 p-0.5 rs-search-box-clear"
                placeholder={translator("settings.departments.searchPlaceholder")}
                prefix={<SearchOutlined className="pr-0.5" style={{ color: themeConfig.token.secondaryGrey }} />}
                onChange={(e) => handleOnSearch(e.target.value)} // Update search term on input
                allowClear
              />
              <AntdButton type="primary" onClick={toggleCreateAcademicDept}>
                {translator("settings.departments.createNonDepartment")}
              </AntdButton>
            </AntdFlex>
            <CustomTable
              isPagination={{
                showQuickJumper: true,
                showSizeChanger: true,
                showTotal: (total, range) => (
                  <AntdFlex className="pagination-total" gap={15}>
                    <AntdTypography.Text>
                      {translator("employee.employeeRecord.showing")}
                      <AntdTypography.Text strong>{range[1]}</AntdTypography.Text>{" "}
                      {translator("employee.employeeRecord.of")} {total}
                    </AntdTypography.Text>
                  </AntdFlex>
                ),
              }}
              dataSource={filteredDepartments} // Use filtered data here
              columns={nonAcaDepartmentColumns(organisationType)}
              className="wp100 custom-pagination"
              scroll={{ x: true, y: "true" }}
            />
          </AntdFlex>
        );
      default:
        return null;
    }
  };

  const items = [
    {
      key: ACTIVE_DEPARTMENTS,
      label: translator("settings.departments.activeDepartments"),
      children: <ActiveDepartments />,
    },
    {
      key: CLOSED_DEPARTMENTS,
      label: translator("settings.departments.closedDepartments"),
      children: <ClosedDepartments />,
    },
  ];

  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <AntdFlex gap="small" align="center">
          <Title level={5} className="fw-bold">
            {translator("settings.departments.title")}
          </Title>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
        <AntdFlex className="flex-1 ovf-y">
          <AntdFlex className="flex-column p-rel flex-1 ovf-y" gap={12}>
            <AntdFlex gap="large">
              <AntdButton onClick={showAcademicDepartments} type={activeView == ACADEMIC ? "primary" : "default"}>
                {translator("settings.departments.academicDepartments")}
              </AntdButton>

              <AntdButton onClick={showNonAcademicDepartments} type={activeView == NONACADEMIC ? "primary" : "default"}>
                {translator("settings.departments.nonAcademicDepartments")}
              </AntdButton>
            </AntdFlex>
            <AntdFlex className="rs-card flex-column bg-light p-rel mh100 ovf-y">{renderView()}</AntdFlex>
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
      {isCreateAcademicModalOpen && (
        <CustomModal
          title={
            activeView == ACADEMIC
              ? translator("settings.departments.createDepartmentModalTitle")
              : translator("settings.departments.createNonDepartment")
          }
          isOpen={isCreateAcademicModalOpen}
          closable={false}
          footer={null}
          width={1000}
          primaryButtonText={translator("settings.departments.create")}
          cancelText="Cancel"
          handlePrimaryButtonClick={formik.handleSubmit}
          handleOnCancel={handleOnCancel}
          className="full-screen-modal"
        >
          <CreateAcademicDeptModal
            setFieldValue={formik.setFieldValue}
            values={formik.values}
            errors={formik.errors}
            touched={formik.touched}
            handleChange={formik.handleChange}
            eduLevelData={eduLevelData}
            commencementYearData={commencementYearData}
            educationalUnitData={educationalUnitData}
            facultyData={facultyData}
            subFacultyData={subFacultyData}
            handleFacultyChange={handleFacultyChange}
            handleEduLevelChange={handleEduLevelChange}
            activeView={activeView}
            organisationType={organisationType}
            onEduUnitChanged={onEduUnitChanged}
            selectedClubbedVal={selectedClubbedVal}
            handleShowPrefix={handleShowPrefix}
            handleRunProgram={handleRunProgram}
            handleFirstYearUGDepartmentChanged={handleFirstYearUGDepartmentChanged}
            isOptionTypeUniversity={isOptionTypeUniversity}
          />
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default DepartmentsComponent;
