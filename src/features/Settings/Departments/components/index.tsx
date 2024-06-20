import React from "react";

import { AntdButton, AntdCard, AntdFlex, Typography } from "@/core/AntdWrappers";

import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";
import CreateAcademicDeptModal from "@/features/Settings/Departments/components/CreateAcademicDeptModal";
import CustomTabs from "@/shared/CustomTab";

import { departmentColumns, nonAcaDepartmentColumns } from "@/features/Settings/Departments/utils";
import { ACADEMIC, NONACADEMIC } from "@/features/Settings/constants";

import translator from "@/i18n/translator";

import { IDepartmentComponent } from "@/features/Settings/Departments/department";

import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";

const { ACTIVE_DEPARTMENTS, CLOSED_DEPARTMENTS } = SETTINGS_ROUTES;

const { Title } = Typography;

const DepartmentsComponent: React.FC<IDepartmentComponent> = ({
  toggleCreateAcademicDept,
  isCreateAcademicModalOpen,
  formik,
  nonAcademicDeptList,
  activeDepatList,
  closedDepatList,
  eduLevelData,
  commencementYearData,
  educationalUnitData,
  facultyData,
  subFacultyData,
  handleFacultyChange,
  handleEduLevelChange,
  activeView,
  setActiveView,
}) => {
  const ActiveDepartments = () => {
    return (
      <CustomTable isPagination={false} dataSource={activeDepatList} columns={departmentColumns()} className="wp100" />
    );
  };

  const ClosedDepartments = () => {
    return (
      <CustomTable isPagination={false} dataSource={closedDepatList} columns={departmentColumns()} className="wp100" />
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
          <CustomTabs
            items={items}
            primaryButtonText={"Create Academic Departments"}
            handlePrimaryButtonClick={toggleCreateAcademicDept}
          />
        );
      case NONACADEMIC:
        return (
          <AntdFlex vertical gap="large">
            <AntdFlex justify="flex-end">
              <AntdButton type="primary" onClick={toggleCreateAcademicDept}>
                {translator("settings.departments.createNonDepartment")}
              </AntdButton>
            </AntdFlex>
            <CustomTable
              isPagination={false}
              dataSource={nonAcademicDeptList}
              columns={nonAcaDepartmentColumns()}
              className="wp100"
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
      label: "Active Departments",
      children: <ActiveDepartments />,
    },
    {
      key: CLOSED_DEPARTMENTS,
      label: "Closed Departments",
      children: <ClosedDepartments />,
    },
  ];
  return (
    <AntdFlex vertical>
      <AntdFlex vertical gap="middle">
        <Title level={4}>{translator("settings.departments.title")}</Title>

        <AntdFlex gap="large">
          <AntdButton onClick={showAcademicDepartments} type="default">
            {translator("settings.departments.academicDepartments")}
          </AntdButton>

          <AntdButton onClick={showNonAcademicDepartments} type="default">
            {translator("settings.departments.nonAcademicDepartments")}
          </AntdButton>
        </AntdFlex>

        <AntdCard>{renderView()}</AntdCard>
      </AntdFlex>
      {isCreateAcademicModalOpen && (
        <CustomModal
          title={translator("settings.departments.createDepartmentModalTitle")}
          isOpen={isCreateAcademicModalOpen}
          closable={false}
          footer={null}
          width={1000}
          primaryButtonText="Create"
          cancelText="Cancel"
          handlePrimaryButtonClick={formik.handleSubmit}
          handleOnCancel={toggleCreateAcademicDept}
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
          />
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default DepartmentsComponent;
