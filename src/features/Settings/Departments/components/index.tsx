import React, { useState } from "react";

import { AntdButton, AntdCard, AntdFlex, AntdTooltip, Typography } from "@/core/AntdWrappers";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";
import AdminModalBody from "@/features/Settings/Admins/components/AdminModalBody";
import CustomModal from "@/shared/CustomModal";
import CustomSpinner from "@/shared/CustomSpinner";
import { CustomTable } from "@/shared/CustomTable";

import { departmentColumns, nonAcaDepartmentColumns } from "@/features/Settings/Departments/utils";
import { IDepartmentColumn, INonAcaDemicDepartmentColumn } from "@/features/Settings/Departments/department";
import CreateAcademicDeptModal from "@/features/Settings/Departments/components/CreateAcademicDeptModal";
import CustomTabs from "@/shared/CustomTab";

import translator from "@/i18n/translator";

import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import EditAcademicDeptModal from "./EditAcademicDeptModal";
const { ACTIVE_DEPARTMENTS, CLOSED_DEPARTMENTS } = SETTINGS_ROUTES;

const { Title } = Typography;

interface IDepartmentComponent {
  toggleCreateAcademicDept: () => void;
  isCreateAcademicModalOpen: boolean;
  handleOnCancel: () => void;
  formik: any;
  departmentListData: Array<IDepartmentColumn>;
  isLoading: boolean;
  nonAcademicDeptList: any;
}

const AdminsComponent: React.FC<IDepartmentComponent> = ({
  toggleCreateAcademicDept,
  isCreateAcademicModalOpen,
  handleOnCancel,
  formik,
  departmentListData,
  isLoading,
  nonAcademicDeptList,
}) => {
  const [activeView, setActiveView] = useState("academic");

  const ActiveDepartments = () => {
    return <CustomTable isPagination={false} dataSource={departmentListData} columns={departmentColumns()} />;
  };

  const ClosedDepartments = () => {
    return <CustomTable isPagination={false} dataSource={departmentListData} columns={departmentColumns()} />;
  };

  const showAcademicDepartments = () => {
    setActiveView("academic");
  };

  const showNonAcademicDepartments = () => {
    setActiveView("non-academic");
  };

  const renderView = () => {
    switch (activeView) {
      case "academic":
        return (
          <CustomTabs
            items={items}
            primaryButtonText={"Create Academic Departments"}
            handlePrimaryButtonClick={toggleCreateAcademicDept}
          />
        );
      case "non-academic":
        return (
          <CustomTable isPagination={false} dataSource={nonAcademicDeptList} columns={nonAcaDepartmentColumns()} />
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
    // <AntdFlex vertical gap="middle">
    //   <AntdFlex justify="space-between">
    //     <AntdTypography.Title level={4}>{translator("settings.departments.title")}</AntdTypography.Title>

    //     {/* <AntdButton onClick={toggleCreateAcademicDept} type="primary"> */}
    //     <AntdButton onClick={() => {}} type="primary">
    //       {translator("settings.departments.createDepartment")}
    //     </AntdButton>
    //   </AntdFlex>
    //   <AntdFlex>
    //     {isLoading ? (
    //       <CustomSpinner />
    //     ) : (
    //       <CustomTable
    //         isPagination={false}
    //         dataSource={departmentListData}
    //         columns={departmentColumns()}
    //       />
    //     )}
    //   </AntdFlex>
    // </AntdFlex>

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
        {/* <CreateAcademicDeptModal
          setFieldValue={formik.setFieldValue}
          values={formik.values}
          errors={formik.errors}
          touched={formik.touched}
          handleChange={formik.handleChange}
        /> */}
        <EditAcademicDeptModal
          setFieldValue={formik.setFieldValue}
          values={formik.values}
          errors={formik.errors}
          touched={formik.touched}
          handleChange={formik.handleChange}
        />
      </CustomModal>
    </AntdFlex>
  );
};

export default AdminsComponent;
