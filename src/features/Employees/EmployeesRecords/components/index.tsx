import React from "react";

import CreateJoiningInformationContainer from "@/features/Employees/EmployeesRecords/containers/CreateJoiningInformationContainer";
import CreateEmployeeInformationModalBody from "@/features/Employees/EmployeesRecords/components/CreateEmployeeInformationModalBody";

import {
  AntdButton,
  AntdCard,
  AntdCol,
  AntdDivider,
  AntdFlex,
  AntdInput,
  AntdRow,
  AntdSpace,
  AntdTypography,
  Typography,
} from "@/core/AntdWrappers";
import { CaretDownOutlined, ProfileFilled } from "@/core/AntdIconsWrappers";
import { CustomTable } from "@/shared/CustomTable";
import CustomModal from "@/shared/CustomModal";
import CustomFilterSelector from "@/shared/CustomFilterSelector";
import CustomColumnSelector from "@/shared/CustomColumnSelector/index";
import translator from "@/i18n/translator";

import { filterData } from "@/features/Employees/EmployeesRecords/utils";

import { IEmployeeComponent } from "@/features/Employees/EmployeesRecords/employeeRecord";

const { Text } = Typography;

const { Search } = AntdInput;

const EmployeeComponent: React.FC<IEmployeeComponent> = ({
  orgType,
  isModalOpen,
  handleCreateClick,
  handleOnCancel,
  isStep1,
  employeesList,
  employeeCount,
  employeesFormFields,
  isLoading,
  employeeDropdownList,
  handleOnSubmitForm2,
  handleOnSubmitForm1,
  handleOnSearch,
  handleSelectedStep,
  handleTableChange,
  handleOnApply,
  checkedList,
  setCheckedList,
  selectedRowKeys,
  onSelectChange,
  filteredColumns,
  tableColumns,
  availableFilterColumns,
  setCurrentPage,
  setPageSize,
  pageSize,
  form,
}) => {
  return (
    <AntdFlex vertical gap={20} className="flex-1 ovf-y pt-0.25 px-0.75">
      {/* Header Section */}
      <AntdFlex justify="space-between" align="center" className="mb-0.25">
        <AntdTypography.Title level={5} className="fw-bold">
          {translator("employee.employeeRecord.title")}
        </AntdTypography.Title>
        <AntdButton type="primary" onClick={handleCreateClick}>
          {translator("employee.employeeRecord.createButton")}
        </AntdButton>
      </AntdFlex>

      {/* Employee Counts Section */}
      <AntdFlex gap="small">
        <Text>
          {translator("employee.employeeRecord.activeStaff")} -{" "}
          <Text className="fw-semibold">{employeeCount?.total_active_employees}</Text>,
        </Text>
        <Text>
          {translator("employee.employeeRecord.teachingStaff")} -{" "}
          <Text className="fw-semibold">{employeeCount?.active_teaching_staff}</Text>,
        </Text>
        <Text>
          {translator("employee.employeeRecord.nonTeachingStaff")} -{" "}
          <Text className="fw-semibold">{employeeCount?.active_non_teaching_staff}</Text>
        </Text>
      </AntdFlex>

      {/* Filters Section */}
      {availableFilterColumns.length > 0 && (
        <AntdCard style={{ padding: "1px" }}>
          <AntdRow gutter={16}>
            {availableFilterColumns.map((data: { key: string; title: string; items: string }, index) => {
              return (
                <AntdRow key={index}>
                  <AntdCol>
                    <CustomFilterSelector
                      column={data.key}
                      title={data?.title}
                      items={employeeDropdownList?.[data.items]}
                      onApply={handleOnApply}
                    />
                  </AntdCol>
                  {index < filterData.length - 1 && (
                    <AntdCol>
                      <AntdDivider type="vertical" style={{ height: "100%" }} />
                    </AntdCol>
                  )}
                </AntdRow>
              );
            })}
          </AntdRow>
        </AntdCard>
      )}

      {/* Search and Actions Section */}
      <AntdRow gutter={50}>
        <AntdCol span={7}>
          <Search
            className="rs-search-box rs-search-box-clear"
            placeholder={translator("employee.employeeRecord.searchEmployeePlaceholder")}
            onSearch={(value) => handleOnSearch(value)}
            allowClear
          />
        </AntdCol>

        <AntdCol span={4} offset={3}>
          <CustomColumnSelector columns={tableColumns} checkedList={checkedList} setCheckedList={setCheckedList} />
        </AntdCol>

        <AntdCol span={4}>
          <AntdButton
            type="link"
            disabled
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            <AntdSpace>
              <ProfileFilled />
              {translator("employee.employeeRecord.downloadReports")} <CaretDownOutlined />
            </AntdSpace>
          </AntdButton>
        </AntdCol>

        <AntdCol span={4}>
          <AntdButton
            type="link"
            disabled
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            <AntdSpace>
              <ProfileFilled /> {translator("employee.employeeRecord.bulkOperations")} <CaretDownOutlined />
            </AntdSpace>
          </AntdButton>
        </AntdCol>
      </AntdRow>

      {/* Employees Table Section */}
      <AntdFlex className="flex-1 ovf-auto">
        <CustomTable
          scroll={{ x: true, y: "true" }}
          rowSelection={{ selectedRowKeys, onChange: onSelectChange }}
          isPagination={{
            showQuickJumper: true,
            pageSize: pageSize,
            total: employeeCount?.total_employees,
            showSizeChanger: true,
            onChange: (page, pageSize) => {
              setCurrentPage(page);
              setPageSize(pageSize);
            },
          }}
          dataSource={employeesList.map((item) => ({ ...item, key: item.id }))}
          columns={filteredColumns}
          isLoading={isLoading}
          onChange={handleTableChange}
          className="rs-org-scroll-table"
        />
      </AntdFlex>

      {/* Modal for Creating Employee */}
      {isModalOpen && (
        <CustomModal
          className="full-screen-modal"
          title={translator("employee.employeeRecord.modal.createTitle")}
          isOpen={isModalOpen}
          footer={null}
          closable={false}
          primaryButtonText={
            isStep1
              ? translator("employee.employeeRecord.modal.nextButton")
              : translator("employee.employeeRecord.modal.createButton")
          }
          cancelText={translator("employee.employeeRecord.modal.cancelButton")}
          handlePrimaryButtonClick={form.submit}
          handleOnCancel={handleOnCancel}
        >
          {isStep1 ? (
            <CreateEmployeeInformationModalBody
              employeeDropdownList={employeeDropdownList}
              form={form}
              handleOnSubmit={handleOnSubmitForm1}
              employeesFormFields={employeesFormFields}
            />
          ) : (
            <CreateJoiningInformationContainer
              orgType={orgType}
              employeeDropdownList={employeeDropdownList}
              form={form}
              handleOnSubmit={handleOnSubmitForm2}
              handleSelectedStep={handleSelectedStep}
              employeesFormFields={employeesFormFields}
            />
          )}
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default EmployeeComponent;
