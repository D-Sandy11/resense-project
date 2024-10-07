import React from "react";

import EmployeeNumberPreferenceModalBody from "@/features/Employees/EmployeesRecords/components/EmployeeNumberPreferenceModalBody";
import { ICreateJoiningInformationModalBody } from "@/features/Employees/EmployeesRecords/employeeRecord";

import {
  AntdButton,
  AntdCol,
  AntdDatePicker,
  AntdDivider,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdSelect,
  AntdTooltip,
  AntdTypography,
  Steps,
} from "@/core/AntdWrappers";
import { SettingOutlined, InfoCircleOutlined } from "@/core/AntdIconsWrappers";
import CustomModal from "@/shared/CustomModal";
import translator from "@/i18n/translator";

import { validationSchema } from "@/features/Employees/EmployeesRecords/utils";

import { DATE_FORMAT, UNIVERSITY } from "@/features/Employees/EmployeesRecords/constants";
import { themeConfig } from "@/ThemeConfig";
import HTMLReactParser from "html-react-parser/lib/index";
import { LEFT_ANGLE_ARROW } from "@/assets/all-svg";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const { Title } = AntdTypography;
const { Item } = AntdForm;

const JoiningInformationCreateModalBody: React.FC<ICreateJoiningInformationModalBody> = ({
  orgType,
  employeeDropdownList,
  form,
  handleOnSubmit,
  handleSelectedStep,
  employeesFormFields,
  handleOnNumberPreferenceSubmit,
  selectedDesignation,
  handleDesignationChange,
  nonSeededDesignations,
  departments,
  handleDepartmentChange,
  filteredEmployeeTypes,
  handleEducationalUnitChange,
  handleRadioChange,
  isCreateModalOpen,
  toggleCreateModal,
  radioValue,
  numberPreferenceForm,
}) => {
  return (
    <AntdForm form={form} layout="vertical" onFinish={handleOnSubmit}>
      <AntdFlex vertical={true} gap="large">
        <AntdFlex className="rs-org-steps-wrap rs-org-fixed-steps bg-light" gap="middle">
          <AntdFlex>
            <AntdButton
              onClick={handleSelectedStep}
              style={{ height: "2rem", color: themeConfig.token.secondaryGrey }}
              shape="circle"
              icon={HTMLReactParser(LEFT_ANGLE_ARROW)}
            ></AntdButton>
          </AntdFlex>
          <Steps
            size="small"
            className="rs-org-steps align-center"
            current={1}
            items={[
              { title: translator("employee.employeeRecord.modal.employeeInformationStep") },
              { title: translator("employee.employeeRecord.modal.joiningInformationStep") },
            ]}
          />
        </AntdFlex>
        <AntdFlex vertical className="pt-3.5" gap={16}>
          {/* Joining Details */}
          <Title level={5}>{translator("employee.employeeRecord.modal.joiningDetailsTitle")}</Title>
          <AntdFlex vertical className="px-0.5">
            <AntdRow gutter={50}>
              {employeesFormFields?.appointment_date?.is_include && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.appointmentDateField")} />
                  <Item
                    name="appointment_date"
                    rules={[
                      ...(employeesFormFields?.appointment_date?.is_require
                        ? validationSchema(form).appointment_date
                        : []),
                    ]}
                  >
                    <AntdDatePicker
                      className="wp100"
                      format={DATE_FORMAT}
                      placeholder={translator("employee.employeeRecord.modal.appointmentDatePlaceholder")}
                    />
                  </Item>
                </AntdCol>
              )}
              {employeesFormFields?.joining_date?.is_include && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.joiningDateField")} />

                  <Item
                    name="joining_date"
                    rules={[
                      ...(employeesFormFields.joining_date.is_require ? validationSchema(form).joining_date : []),
                    ]}
                  >
                    <AntdDatePicker
                      className="wp100"
                      format={DATE_FORMAT}
                      placeholder={translator("employee.employeeRecord.modal.joiningDatePlaceholder")}
                    />
                  </Item>
                </AntdCol>
              )}
              {orgType === UNIVERSITY && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.educationalUnitField")} />

                  <Item name="edu_unit_uid" rules={validationSchema().educational_unit}>
                    <AntdSelect
                      className="wp100"
                      placeholder={translator("employee.employeeRecord.modal.educationalUnitPlaceholder")}
                      options={employeeDropdownList?.educational_unit_list}
                      onChange={handleEducationalUnitChange}
                    />
                  </Item>
                </AntdCol>
              )}
              {employeesFormFields?.department_uid?.is_include && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.departmentField")} />
                  <Item
                    name="department_uid"
                    rules={[...(employeesFormFields.department_uid.is_require ? validationSchema().department : [])]}
                  >
                    <AntdSelect
                      className="wp100"
                      placeholder={translator("employee.employeeRecord.modal.departmentPlaceholder")}
                      options={orgType != UNIVERSITY ? employeeDropdownList?.list_of_departments : departments}
                      onChange={handleDepartmentChange}
                      disabled={orgType === UNIVERSITY ? !form.getFieldValue("edu_unit_uid") : false}
                      showSearch
                      filterOption={(input, option) =>
                        typeof option?.label === "string" && option.label.toLowerCase().includes(input.toLowerCase())
                      }
                    />
                  </Item>
                </AntdCol>
              )}
            </AntdRow>
            <AntdDivider className="m-0" />
          </AntdFlex>
        </AntdFlex>

        {/* Appointment Details */}
        <AntdFlex vertical gap={16}>
          <Title level={5}>{translator("employee.employeeRecord.modal.appointmentDetailsTitle")}</Title>
          <AntdFlex vertical className="px-0.5">
            <AntdRow gutter={50}>
              {employeesFormFields?.employee_type?.is_include && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.employeeTypeField")} />

                  <Item
                    name="employee_type"
                    rules={[
                      ...(employeesFormFields?.employee_type?.is_require ? validationSchema().employee_type : []),
                    ]}
                  >
                    <AntdSelect
                      className="wp100"
                      placeholder={translator("employee.employeeRecord.modal.employeeTypePlaceholder")}
                      options={
                        filteredEmployeeTypes?.length === 0
                          ? employeeDropdownList?.employee_types
                          : filteredEmployeeTypes
                      }
                    />
                  </Item>
                </AntdCol>
              )}
              {employeesFormFields?.designation_uid?.is_include && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.designationField")} />
                  <Item
                    name="designation_uid"
                    rules={[
                      ...(employeesFormFields.designation_uid.is_require ? validationSchema().designation_uid : []),
                    ]}
                  >
                    <AntdSelect
                      className="wp100"
                      placeholder={translator("employee.employeeRecord.modal.designationPlaceholder")}
                      options={employeeDropdownList?.designation_list}
                      onChange={handleDesignationChange}
                    />
                  </Item>
                </AntdCol>
              )}
              {selectedDesignation?.is_seeded && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.additionalDesignationField")} />
                  <Item
                    name="additional_designation_uid"
                    rules={[
                      ...(employeesFormFields?.designation_uid?.is_require ? validationSchema().designation_uid : []),
                    ]}
                  >
                    <AntdSelect
                      className="wp100"
                      placeholder={translator("employee.employeeRecord.modal.additionalDesignationPlaceholder")}
                      options={nonSeededDesignations}
                    />
                  </Item>
                </AntdCol>
              )}
              {employeesFormFields?.appointment_type_uid?.is_include && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.appointmentTypeField")} />

                  <Item
                    name="appointment_type_uid"
                    rules={[
                      ...(employeesFormFields.appointment_type_uid.is_require
                        ? validationSchema().appointment_type
                        : []),
                    ]}
                  >
                    <AntdInput
                      addonAfter={<SettingOutlined onClick={toggleCreateModal} />}
                      placeholder={translator("employee.employeeRecord.modal.employeeNumberPlaceholder")}
                      disabled={employeeDropdownList?.employee_number_logic?.auto_generate}
                    />
                  </Item>
                </AntdCol>
              )}
              {employeesFormFields?.appointment_subtype?.is_include && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.appointmentSubTypeField")} />
                  <Item
                    name="appointment_sub_type"
                    rules={[
                      ...(employeesFormFields.appointment_subtype.is_require
                        ? validationSchema().appointment_sub_type
                        : []),
                    ]}
                  >
                    <AntdSelect
                      className="wp100"
                      placeholder={translator("employee.employeeRecord.modal.appointmentSubTypePlaceholder")}
                      options={employeeDropdownList?.appointment_subtypes}
                    />
                  </Item>
                </AntdCol>
              )}
              <AntdCol span={8}>
                <CustomAsteriskMark value={translator("employee.employeeRecord.modal.employeeNumberField")} />
                <Item name="employee_number" rules={validationSchema().employee_number}>
                  <AntdInput
                    addonAfter={<SettingOutlined onClick={toggleCreateModal} />}
                    placeholder={translator("employee.employeeRecord.modal.employeeNumberPlaceholder")}
                    disabled={employeeDropdownList?.employee_number_logic?.auto_generate}
                  />
                </Item>
              </AntdCol>
            </AntdRow>
            <AntdDivider className="m-0" />
          </AntdFlex>
        </AntdFlex>

        {/* Employee Status Details */}
        <AntdFlex vertical gap={16}>
          <Title level={5}>{translator("employee.employeeRecord.modal.employeeStatusDetailsTitle")}</Title>
          <AntdFlex vertical className="px-0.5">
            <AntdRow gutter={50}>
              {employeesFormFields?.employment_status?.is_include && (
                <AntdCol span={8}>
                  <AntdFlex gap={4}>
                    <CustomAsteriskMark value={translator("employee.employeeRecord.modal.employmentStatusField")} />
                    <AntdTooltip
                      placement="right"
                      title={translator("employee.employeeRecord.employmentStatusTooltip")}
                    >
                      <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey, marginLeft: 4 }} />
                    </AntdTooltip>
                  </AntdFlex>
                  <Item
                    name="employment_status"
                    rules={[
                      ...(employeesFormFields.employment_status.is_require ? validationSchema().employment_status : []),
                    ]}
                  >
                    <AntdSelect
                      className="wp100"
                      placeholder={translator("employee.employeeRecord.modal.employmentStatusPlaceholder")}
                      options={employeeDropdownList?.employment_status}
                    />
                  </Item>
                </AntdCol>
              )}
            </AntdRow>
          </AntdFlex>
        </AntdFlex>

        {isCreateModalOpen && (
          <CustomModal
            className="rs-org-modal rs-org-modal-md"
            title={translator("employee.employeeRecord.modal.numberPreferenceTitle")}
            isOpen={isCreateModalOpen}
            footer={null}
            closable={false}
            primaryButtonText={translator("employee.employeeRecord.modal.saveButtonText")}
            cancelText={translator("employee.employeeRecord.modal.cancelButton")}
            handlePrimaryButtonClick={numberPreferenceForm.submit}
            handleOnCancel={toggleCreateModal}
          >
            <EmployeeNumberPreferenceModalBody
              form={numberPreferenceForm}
              handleOnSubmit={handleOnNumberPreferenceSubmit}
              handleRadioChange={handleRadioChange}
              radioValue={radioValue}
            />
          </CustomModal>
        )}
      </AntdFlex>
    </AntdForm>
  );
};

export default JoiningInformationCreateModalBody;
