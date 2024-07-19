import React from "react";

import { IAccessEmployeeModalBody } from "@/features/Employees/EmployeesRecords/employeeRecord";

import { AntdCol, AntdDivider, AntdFlex, AntdForm, AntdRow, AntdTypography, Steps } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

const { Text, Title } = AntdTypography;
const { Item } = AntdForm;

const AccessEmployeeInformationModalBody: React.FC<IAccessEmployeeModalBody> = ({ item, employeesFormFields }) => {
  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical={true} gap={"middle"}>
        <AntdFlex>
          <Steps
            size="small"
            current={0}
            items={[
              { title: translator("employee.employeeRecord.modal.employeeInformationStep") },
              { title: translator("employee.employeeRecord.modal.joiningInformationStep") },
            ]}
          />
        </AntdFlex>
        <AntdDivider />

        {/* Personal information */}
        <Title level={5}>{translator("employee.employeeRecord.modal.personalInformationTitle")}</Title>
        <AntdRow gutter={50}>
          {employeesFormFields?.first_name?.is_include && (
            <AntdCol span={8}>
              <Item required label={translator("employee.employeeRecord.modal.firstNameField")}>
                <Text className="fs-4 form-text">{item?.first_name}</Text>
              </Item>
            </AntdCol>
          )}
          {employeesFormFields?.middle_name?.is_include && (
            <AntdCol span={8}>
              <Item label={translator("employee.employeeRecord.modal.middleNameField")}>
                <Text className="fs-4 form-text">{item?.middle_name}</Text>
              </Item>
            </AntdCol>
          )}
          {employeesFormFields?.last_name?.is_include && (
            <AntdCol span={8}>
              <Item required label={translator("employee.employeeRecord.modal.lastNameField")}>
                <Text className="fs-4 form-text">{item?.last_name}</Text>
              </Item>
            </AntdCol>
          )}
          {employeesFormFields?.mother_name?.is_include && (
            <AntdCol span={8}>
              <Item required label={translator("employee.employeeRecord.modal.motherNameField")}>
                <Text className="fs-4 form-text">{item?.mother_name}</Text>
              </Item>
            </AntdCol>
          )}
          {employeesFormFields?.display_name?.is_include && (
            <AntdCol span={8}>
              <Item required label={translator("employee.employeeRecord.modal.displayNameField")}>
                <Text className="fs-4 form-text">{item?.display_name}</Text>
              </Item>
            </AntdCol>
          )}
          {employeesFormFields?.gender_uid?.is_include && (
            <AntdCol span={8}>
              <Item required label={translator("employee.employeeRecord.modal.genderField")}>
                <Text className="fs-4 form-text">{item?.gender}</Text>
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
              <Item required label={translator("employee.employeeRecord.modal.personalEmailField")}>
                <Text className="fs-4 form-text">{item?.personal_email}</Text>
              </Item>
            </AntdCol>
          )}
          {employeesFormFields?.official_email?.is_include && (
            <AntdCol span={8}>
              <Item label={translator("employee.employeeRecord.modal.officialEmailField")}>
                <Text className="fs-4 form-text">{item?.official_email}</Text>
              </Item>
            </AntdCol>
          )}
          {employeesFormFields?.mobile?.is_include && (
            <AntdCol span={8}>
              <Item required label={translator("employee.employeeRecord.modal.mobileNumberField")}>
                <Text className="fs-4 form-text">{item?.mobile}</Text>
              </Item>
            </AntdCol>
          )}
          {employeesFormFields?.alternate_mobile?.is_include && (
            <AntdCol span={8}>
              <Item label={translator("employee.employeeRecord.modal.alternativeMobileNumberField")}>
                <Text className="fs-4 form-text">{item?.alternate_mobile}</Text>
              </Item>
            </AntdCol>
          )}
        </AntdRow>
      </AntdFlex>
    </AntdForm>
  );
};

export default AccessEmployeeInformationModalBody;
