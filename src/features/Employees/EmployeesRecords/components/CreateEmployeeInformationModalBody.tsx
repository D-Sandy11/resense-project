import React from "react";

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
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { initialValues, validationSchema } from "@/features/Employees/EmployeesRecords/utils";

const { Title } = AntdTypography;
const { Item } = AntdForm;

const CreateEmployeeInformationModalBody: React.FC<IEmployeeInformationCreateModalBody> = ({
  form,
  handleOnSubmit,
  employeeDropdownList,
  employeesFormFields,
}) => {
  return (
    <AntdForm form={form} layout="vertical" initialValues={initialValues} onFinish={handleOnSubmit}>
      <AntdFlex vertical={true} gap={"middle"}>
        <AntdFlex className="rs-org-steps-wrap py-1">
          <Steps
            className="rs-org-steps align-center jst-center"
            size="small"
            current={0}
            items={[
              { title: translator("employee.employeeRecord.modal.employeeInformationStep") },
              { title: translator("employee.employeeRecord.modal.joiningInformationStep") },
            ]}
          />
        </AntdFlex>

        {/* Personal information */}
        <Title level={5}>{translator("employee.employeeRecord.modal.personalInformationTitle")}</Title>
        <AntdRow gutter={50}>
          {employeesFormFields?.first_name?.is_include && (
            <AntdCol span={8}>
              <Item
                name="first_name"
                label={translator("employee.employeeRecord.modal.firstNameField")}
                rules={[
                  ...(employeesFormFields.first_name.is_require
                    ? validationSchema()[0].first_name
                    : [validationSchema()[0].first_name[1]]),
                ]}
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
                    ? validationSchema()[0].middle_name
                    : [validationSchema()[0].middle_name[1]]),
                ]}
              >
                <AntdInput placeholder={translator("employee.employeeRecord.modal.middleNamePlaceholder")} />
              </Item>
            </AntdCol>
          )}
          {employeesFormFields?.last_name?.is_include && (
            <AntdCol span={8}>
              <Item
                name="last_name"
                label={translator("employee.employeeRecord.modal.lastNameField")}
                rules={[
                  ...(employeesFormFields.last_name.is_require
                    ? validationSchema()[0].last_name
                    : [validationSchema()[0].last_name[1]]),
                ]}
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
                    ? validationSchema()[0].mother_name
                    : [validationSchema()[0].mother_name[1]]),
                ]}
              >
                <AntdInput placeholder={translator("employee.employeeRecord.modal.motherNamePlaceholder")} />
              </Item>
            </AntdCol>
          )}
          {employeesFormFields?.display_name?.is_include && (
            <AntdCol span={8}>
              <Item
                name="display_name"
                label={translator("employee.employeeRecord.modal.displayNameField")}
                rules={[...(employeesFormFields.display_name.is_require ? validationSchema()[0].display_name : [])]}
              >
                <AntdSelect
                  className="wp100"
                  placeholder={translator("employee.employeeRecord.modal.displayNamePlaceholder")}
                  options={employeeDropdownList?.employee_display_name_format}
                />
              </Item>
            </AntdCol>
          )}
          {employeesFormFields?.gender_uid?.is_include && (
            <AntdCol span={8}>
              <Item
                name="gender_uid"
                label={translator("employee.employeeRecord.modal.genderField")}
                rules={[...(employeesFormFields.gender_uid.is_require ? validationSchema()[0].gender : [])]}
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
        <AntdDivider />

        {/* Contact Information */}
        <Title level={5}>{translator("employee.employeeRecord.modal.contactInformationTitle")}</Title>
        <AntdRow gutter={50}>
          {employeesFormFields?.personal_email?.is_include && (
            <AntdCol span={8}>
              <Item
                name="personal_email"
                label={translator("employee.employeeRecord.modal.personalEmailField")}
                rules={[
                  ...(employeesFormFields?.personal_email?.is_require
                    ? validationSchema()[0].personal_email
                    : [validationSchema()[0].personal_email[1]]),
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
                    ? validationSchema()[0].official_email
                    : [validationSchema()[0].official_email[1]]),
                ]}
              >
                <AntdInput placeholder={translator("employee.employeeRecord.modal.officialEmailPlaceholder")} />
              </Item>
            </AntdCol>
          )}
          {employeesFormFields?.mobile?.is_include && (
            <AntdCol span={8}>
              <Item
                name="mobile_no"
                label={translator("employee.employeeRecord.modal.mobileNumberField")}
                rules={[
                  ...(employeesFormFields?.mobile?.is_require
                    ? validationSchema()[0].mobile_no
                    : [validationSchema()[0].mobile_no[1]]),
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
                    ? validationSchema()[0].alternative_mobile_no
                    : [validationSchema()[0].alternative_mobile_no[1]]),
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
    </AntdForm>
  );
};

export default CreateEmployeeInformationModalBody;
