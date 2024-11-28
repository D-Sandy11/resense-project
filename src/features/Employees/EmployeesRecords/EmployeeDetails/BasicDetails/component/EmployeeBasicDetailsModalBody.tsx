import React from "react";

import {
  AntdCol,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdSelect,
  AntdTypography,
  AntdAutoComplete,
} from "@/core/AntdWrappers";
import { IEmployeeBasicDetailsModalBody } from "../../EmployeeDetails";
import { validationSchema } from "@/features/Employees/EmployeesRecords/utils";

import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const EmployeeBasicDetailsModalBody: React.FC<IEmployeeBasicDetailsModalBody> = ({
  form,
  handleFormSubmit,
  formName,
  initialValues,
  salutationsDropdown,
  gendersDropdown,
  onValuesChange,
  displayNameOptions,
  isDisplayNameEnabled,
  dropdownOpen,
  toggleDropdown,
  handleInputChange,
  handleDropdownVisibilityChange,
  setDropdownOpen,
  employeeFormFields,
}) => {
  return (
    <AntdForm
      form={form}
      layout="vertical"
      name={formName}
      onFinish={handleFormSubmit}
      initialValues={initialValues}
      onValuesChange={onValuesChange}
    >
      <AntdFlex vertical={true}>
        <AntdFlex vertical={true} gap={5} className="mt-1 mb-0">
          <AntdRow gutter={152} className="px-0.5 mb-0">
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.salutation_uid?.is_require ? (
                <CustomAsteriskMark value={translator("employee.basicDetails.salutation")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.basicDetails.salutation")}
                </Text>
              )}
              <Item
                name="salutation_uid"
                initialValue={initialValues?.salutation}
                rules={[
                  ...(employeeFormFields?.salutation_uid?.is_require
                    ? validationSchema().salutation_uid
                    : [validationSchema().salutation_uid[1]]),
                ]}
              >
                <AntdSelect
                  options={salutationsDropdown}
                  placeholder={translator("employee.basicDetails.selectSalutation")}
                />
              </Item>
            </AntdCol>

            <AntdCol span={12} className="mb-0">
              {/* First Name */}
              {employeeFormFields?.first_name?.is_require ? (
                <CustomAsteriskMark value={translator("employee.basicDetails.firstName")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.basicDetails.firstName")}
                </Text>
              )}
              <Item
                name="first_name"
                initialValue={initialValues?.first_name}
                rules={[
                  ...(employeeFormFields?.first_name?.is_require
                    ? validationSchema().first_name
                    : [validationSchema().first_name[1]]),
                ]}
                validateTrigger={["onChange", "onBlur"]}
              >
                <AntdInput className="fs-3 d-block mb-0.25" />
              </Item>
            </AntdCol>
          </AntdRow>

          <AntdRow gutter={152} className="px-0.5 mb-0">
            {/* Middle Name */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.middle_name?.is_require ? (
                <CustomAsteriskMark value={translator("employee.basicDetails.middleName")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.basicDetails.middleName")}
                </Text>
              )}
              <Item
                name="middle_name"
                initialValue={initialValues?.middle_name}
                rules={[
                  ...(employeeFormFields?.middle_name?.is_require
                    ? validationSchema().middle_name
                    : [validationSchema().middle_name[1]]),
                ]}
              >
                <AntdInput className="fs-3 d-block mb-0.25" />
              </Item>
            </AntdCol>

            {/* Last Name */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.last_name?.is_require ? (
                <CustomAsteriskMark value={translator("employee.basicDetails.lastName")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.basicDetails.lastName")}
                </Text>
              )}
              <Item
                name="last_name"
                initialValue={initialValues?.last_name}
                rules={[
                  ...(employeeFormFields?.last_name?.is_require
                    ? validationSchema().last_name
                    : [validationSchema().last_name[1]]),
                ]}
              >
                <AntdInput className="fs-3 d-block mb-0.25" />
              </Item>
            </AntdCol>
          </AntdRow>

          {/* Gender */}
          <AntdRow gutter={152} className="px-0.5 mb-0">
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.gender_uid?.is_require ? (
                <CustomAsteriskMark value={translator("employee.basicDetails.gender")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.basicDetails.gender")}
                </Text>
              )}
              <Item
                name="gender_uid"
                initialValue={initialValues?.gender_uid}
                rules={[
                  ...(employeeFormFields?.gender_uid?.is_require
                    ? validationSchema().gender
                    : [validationSchema().gender[1]]),
                ]}
              >
                <AntdSelect options={gendersDropdown} placeholder={translator("employee.basicDetails.selectGender")} />
              </Item>
            </AntdCol>

            {/* Display Name */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.display_name?.is_require ? (
                <CustomAsteriskMark value={translator("employee.basicDetails.displayName")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.basicDetails.displayName")}
                </Text>
              )}
              <Item
                name="display_name"
                rules={[
                  ...(employeeFormFields?.display_name?.is_require
                    ? validationSchema().display_name
                    : [validationSchema().display_name[1]]),
                ]}
              >
                <AntdAutoComplete
                  className="wp100"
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
          </AntdRow>

          <AntdRow gutter={152} className="px-0.5 mb-0.25">
            {/* Mobile Number */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.mobile?.is_require ? (
                <CustomAsteriskMark value={translator("employee.basicDetails.mobNum")} />
              ) : (
                <Text className="fs-3 form-label-text d-block">{translator("employee.basicDetails.mobNum")}</Text>
              )}
              <Item
                name="mobile"
                initialValue={initialValues?.mobile}
                rules={[
                  ...(employeeFormFields?.mobile?.is_require
                    ? validationSchema().mobile_no
                    : [validationSchema().mobile_no[1]]),
                ]}
              >
                <AntdInput className="fs-3 d-block mb-0.25" />
              </Item>
            </AntdCol>

            {/* Alternate Mobile Number */}
            {/* alternative_mobile_no */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.alternate_mobile?.is_require ? (
                <CustomAsteriskMark value={translator("employee.basicDetails.altMobNum")} />
              ) : (
                <Text className="fs-3 form-label-text d-block">{translator("employee.basicDetails.altMobNum")}</Text>
              )}
              <Item
                name="alternate_mobile"
                initialValue={initialValues?.alternate_mobile}
                rules={[
                  ...(employeeFormFields?.alternate_mobile?.is_require
                    ? validationSchema().alternative_mobile_no
                    : [validationSchema().alternative_mobile_no[1]]),
                ]}
              >
                <AntdInput className="fs-3 d-block mb-0.25" />
              </Item>
            </AntdCol>
          </AntdRow>

          <AntdRow gutter={152} className="px-0.5 mb-0.25">
            {/* Personal Email Id */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.personal_email?.is_require ? (
                <CustomAsteriskMark value={translator("employee.basicDetails.personalEmail")} />
              ) : (
                <Text className="fs-3 form-label-text d-block">
                  {translator("employee.basicDetails.personalEmail")}
                </Text>
              )}
              <Item
                name="personal_email"
                className="mb-0"
                initialValue={initialValues?.personal_email}
                rules={[
                  ...(employeeFormFields?.personal_email?.is_require
                    ? validationSchema().personal_email
                    : [validationSchema().personal_email[1]]),
                ]}
              >
                <AntdInput className="fs-3 d-block mb-0.25" />
              </Item>
            </AntdCol>

            {/* Official Email id */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.official_email?.is_require ? (
                <CustomAsteriskMark value={translator("employee.basicDetails.personalEmail")} />
              ) : (
                <Text className="fs-3 form-label-text d-block">
                  {translator("employee.basicDetails.officialEmail")}
                </Text>
              )}
              <Item
                name="official_email"
                className="mb-0"
                initialValue={initialValues?.official_email}
                rules={[
                  ...(employeeFormFields?.official_email?.is_require
                    ? validationSchema().official_email
                    : [validationSchema().official_email[1]]),
                ]}
              >
                <AntdInput className="fs-3 d-block mb-0.25" />
              </Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
      </AntdFlex>
    </AntdForm>
  );
};

export default EmployeeBasicDetailsModalBody;
