import React, { useState } from "react";

import { IEmployeeInformationCreateModalBody } from "@/features/Employees/EmployeesRecords/employeeRecord";

import {
  AntdCol,
  AntdDivider,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdSelect,
  AntdTypography,
  Steps,
  AntdAutoComplete,
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { initialValues, validationSchema } from "@/features/Employees/EmployeesRecords/utils";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const { Title } = AntdTypography;
const { Item } = AntdForm;

const CreateEmployeeInformationModalBody: React.FC<IEmployeeInformationCreateModalBody> = ({
  form,
  handleOnSubmit,
  employeeDropdownList,
  employeesFormFields,
  handleValuesChange,
  displayNameOptions,
  isDisplayNameEnabled,
  handleDisplayNameChange,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen((prevState) => !prevState);
  };

  const handleInputChange = (value: string) => {
    handleDisplayNameChange(value);
    setDropdownOpen(false);
  };

  const handleDropdownVisibilityChange = (open: boolean) => {
    if (!open) {
      setDropdownOpen(false);
    }
  };

  return (
    <AntdForm
      form={form}
      layout="vertical"
      initialValues={initialValues}
      onFinish={handleOnSubmit}
      onValuesChange={handleValuesChange}
    >
      <AntdFlex vertical={true} gap={"middle"}>
        <AntdFlex className="rs-org-steps-wrap rs-org-fixed-steps bg-light">
          <Steps
            className="rs-org-steps align-center"
            size="small"
            current={0}
            items={[
              { title: translator("employee.employeeRecord.modal.employeeInformationStep") },
              { title: translator("employee.employeeRecord.modal.joiningInformationStep") },
            ]}
          />
        </AntdFlex>
        <AntdFlex vertical className="pt-3.5" gap={16}>
          {/* Personal information */}
          <Title level={5}>{translator("employee.employeeRecord.modal.personalInformationTitle")}</Title>
          <AntdFlex vertical className="px-0.5">
            <AntdRow gutter={50}>
              {employeesFormFields?.first_name?.is_include && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.firstNameField")} />
                  <Item
                    name="first_name"
                    rules={[
                      ...(employeesFormFields.first_name.is_require
                        ? validationSchema().first_name
                        : [validationSchema().first_name[1]]),
                    ]}
                    validateTrigger={["onChange", "onBlur"]}
                  >
                    <AntdInput placeholder={translator("employee.employeeRecord.modal.firstNamePlaceholder")} />
                  </Item>
                </AntdCol>
              )}
              {employeesFormFields?.middle_name?.is_include && (
                <AntdCol span={8}>
                  <Item
                    name="middle_name"
                    label={translator("employee.employeeRecord.modal.middleNameField")}
                    rules={[
                      ...(employeesFormFields.middle_name.is_require
                        ? validationSchema().middle_name
                        : [validationSchema().middle_name[1]]),
                    ]}
                  >
                    <AntdInput placeholder={translator("employee.employeeRecord.modal.middleNamePlaceholder")} />
                  </Item>
                </AntdCol>
              )}
              {employeesFormFields?.last_name?.is_include && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.lastNameField")} />
                  <Item
                    name="last_name"
                    rules={[
                      ...(employeesFormFields.last_name.is_require
                        ? validationSchema().last_name
                        : [validationSchema().last_name[1]]),
                    ]}
                    validateTrigger={["onChange", "onBlur"]} // Trigger validation only on user interaction
                  >
                    <AntdInput placeholder={translator("employee.employeeRecord.modal.lastNamePlaceholder")} />
                  </Item>
                </AntdCol>
              )}
              {employeesFormFields?.mother_name?.is_include && (
                <AntdCol span={8}>
                  <Item
                    name="mother_name"
                    label={translator("employee.employeeRecord.modal.motherNameField")}
                    rules={[
                      ...(employeesFormFields?.mother_name?.is_require
                        ? validationSchema().mother_name
                        : [validationSchema().mother_name[1]]),
                    ]}
                  >
                    <AntdInput placeholder={translator("employee.employeeRecord.modal.motherNamePlaceholder")} />
                  </Item>
                </AntdCol>
              )}
              {employeesFormFields?.display_name?.is_include && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.displayNameField")} />
                  <Item
                    name="display_name"
                    rules={[...(employeesFormFields.display_name.is_require ? validationSchema().display_name : [])]}
                  >
                    <AntdAutoComplete
                      className="wp100"
                      disabled={!isDisplayNameEnabled}
                      placeholder={translator("employee.employeeRecord.modal.displayNamePlaceholder")}
                      options={isDisplayNameEnabled ? displayNameOptions : []}
                      onChange={handleInputChange}
                      fieldNames={{ label: "label", value: "label" }}
                      open={dropdownOpen}
                      onClick={toggleDropdown}
                      onFocus={() => setDropdownOpen(false)}
                      onDropdownVisibleChange={handleDropdownVisibilityChange}
                      allowClear
                    />
                  </Item>
                </AntdCol>
              )}
              {employeesFormFields?.gender_uid?.is_include && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.genderField")} />

                  <Item
                    name="gender_uid"
                    rules={[...(employeesFormFields.gender_uid.is_require ? validationSchema().gender : [])]}
                  >
                    <AntdSelect
                      className="wp100"
                      placeholder={translator("employee.employeeRecord.modal.genderPlaceholder")}
                      options={employeeDropdownList?.gender_list}
                    />
                  </Item>
                </AntdCol>
              )}
            </AntdRow>
            <AntdDivider className="m-0" />
          </AntdFlex>
        </AntdFlex>

        {/* Contact Information */}
        <AntdFlex vertical gap={16}>
          <Title level={5}>{translator("employee.employeeRecord.modal.contactInformationTitle")}</Title>
          <AntdFlex vertical className="px-0.5">
            <AntdRow gutter={50}>
              {employeesFormFields?.personal_email?.is_include && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.personalEmailField")} />

                  <Item
                    name="personal_email"
                    rules={[
                      ...(employeesFormFields?.personal_email?.is_require
                        ? validationSchema().personal_email
                        : [validationSchema().personal_email[1]]),
                    ]}
                  >
                    <AntdInput placeholder={translator("employee.employeeRecord.modal.personalEmailPlaceholder")} />
                  </Item>
                </AntdCol>
              )}
              {employeesFormFields?.official_email?.is_include && (
                <AntdCol span={8}>
                  <Item
                    label={translator("employee.employeeRecord.modal.officialEmailField")}
                    name="official_email"
                    rules={[
                      ...(employeesFormFields?.official_email?.is_require
                        ? validationSchema().official_email
                        : [validationSchema().official_email[1]]),
                    ]}
                  >
                    <AntdInput placeholder={translator("employee.employeeRecord.modal.officialEmailPlaceholder")} />
                  </Item>
                </AntdCol>
              )}
              {employeesFormFields?.mobile?.is_include && (
                <AntdCol span={8}>
                  <CustomAsteriskMark value={translator("employee.employeeRecord.modal.mobileNumberField")} />
                  <Item
                    name="mobile_no"
                    rules={[
                      ...(employeesFormFields?.mobile?.is_require
                        ? validationSchema().mobile_no
                        : [validationSchema().mobile_no[1]]),
                    ]}
                  >
                    <AntdInput placeholder={translator("employee.employeeRecord.modal.mobileNumberPlaceholder")} />
                  </Item>
                </AntdCol>
              )}
              {employeesFormFields?.alternate_mobile?.is_include && (
                <AntdCol span={8}>
                  <Item
                    label={translator("employee.employeeRecord.modal.alternativeMobileNumberField")}
                    name="alternative_mobile_no"
                    rules={[
                      ...(employeesFormFields?.alternate_mobile?.is_require
                        ? validationSchema().alternative_mobile_no
                        : [validationSchema().alternative_mobile_no[1]]),
                    ]}
                  >
                    <AntdInput
                      placeholder={translator("employee.employeeRecord.modal.alternativeMobileNumberPlaceholder")}
                    />
                  </Item>
                </AntdCol>
              )}
            </AntdRow>
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
    </AntdForm>
  );
};

export default CreateEmployeeInformationModalBody;
