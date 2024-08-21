import React from "react";

import { IAccessEmployeeModalBody } from "@/features/Employees/EmployeesRecords/employeeRecord";

import {
  AntdButton,
  AntdCol,
  AntdDivider,
  AntdFlex,
  AntdForm,
  AntdRow,
  AntdTypography,
  Steps,
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { LEFT_ANGLE_ARROW } from "@/assets/all-svg";

import { UNIVERSITY } from "@/features/Employees/EmployeesRecords/constants";
import { themeConfig } from "@/ThemeConfig";
import HTMLReactParser from "html-react-parser/lib/index";

const { Text, Title } = AntdTypography;
const { Item } = AntdForm;

const AccessJoiningInformationModalBody: React.FC<IAccessEmployeeModalBody> = ({
  orgType,
  item,
  handleSelectedStep,
  employeesFormFields,
}) => {
  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical={true} gap="middle">
        <AntdFlex className="rs-org-steps-wrap rs-org-fixed-steps bg-light" gap="large">
          <AntdFlex>
            <AntdButton
              onClick={handleSelectedStep}
              style={{ height: "2rem", color: themeConfig.token.secondaryGrey }}
              shape="circle"
              icon={HTMLReactParser(LEFT_ANGLE_ARROW)}
            ></AntdButton>
          </AntdFlex>
          <Steps
            className="rs-org-steps align-center"
            size="small"
            current={1}
            items={[
              { title: translator("employee.employeeRecord.modal.employeeInformationStep") },
              { title: translator("employee.employeeRecord.modal.joiningInformationStep") },
            ]}
          />
        </AntdFlex>
        <AntdFlex vertical className="pt-3.5">
          {/* Joining Details */}
          <Title level={5}>{translator("employee.employeeRecord.modal.joiningDetailsTitle")}</Title>
          <AntdRow gutter={50}>
            {employeesFormFields?.appointment_date?.is_include && (
              <AntdCol span={8}>
                <Item required label={translator("employee.employeeRecord.modal.appointmentDateField")}>
                  <Text className="fs-4 form-text">{item?.appointment_date}</Text>
                </Item>
              </AntdCol>
            )}
            {employeesFormFields?.joining_date?.is_include && (
              <AntdCol span={8}>
                <Item required label={translator("employee.employeeRecord.modal.joiningDateField")}>
                  <Text className="fs-4 form-text">{item?.joining_date}</Text>
                </Item>
              </AntdCol>
            )}
            {orgType === UNIVERSITY && (
              <AntdCol span={8}>
                <Item required label={translator("employee.employeeRecord.modal.educationalUnitField")}>
                  <Text className="fs-4 form-text">{item?.educational_name}</Text>
                </Item>
              </AntdCol>
            )}
            {employeesFormFields?.department_uid?.is_include && (
              <AntdCol span={8}>
                <Item required label={translator("employee.employeeRecord.modal.departmentField")}>
                  <Text className="fs-4 form-text">{item?.department}</Text>
                </Item>
              </AntdCol>
            )}
          </AntdRow>
          <AntdDivider />

          {/* Appointment Details */}
          <Title level={5}>{translator("employee.employeeRecord.modal.appointmentDetailsTitle")}</Title>
          <AntdRow gutter={50}>
            {employeesFormFields?.employee_type?.is_include && (
              <AntdCol span={8}>
                <Item
                  required
                  name="employee_type"
                  label={translator("employee.employeeRecord.modal.employeeTypeField")}
                >
                  <Text className="fs-4 form-text">{item?.employee_type}</Text>
                </Item>
              </AntdCol>
            )}
            {employeesFormFields?.designation_uid?.is_include && (
              <AntdCol span={8}>
                <Item required label={translator("employee.employeeRecord.modal.designationField")}>
                  <Text className="fs-4 form-text">{item?.designation}</Text>
                </Item>
              </AntdCol>
            )}
            {employeesFormFields?.appointment_type_uid?.is_include && (
              <AntdCol span={8}>
                <Item required label={translator("employee.employeeRecord.modal.appointmentTypeField")}>
                  <Text className="fs-4 form-text">{item?.appointment_type}</Text>
                </Item>
              </AntdCol>
            )}
            {employeesFormFields?.appointment_subtype?.is_include && (
              <AntdCol span={8}>
                <Item required label={translator("employee.employeeRecord.modal.appointmentSubTypeField")}>
                  <Text className="fs-4 form-text">{item?.appointment_subtype}</Text>
                </Item>
              </AntdCol>
            )}
            <AntdCol span={8}>
              <Item required label={translator("employee.employeeRecord.modal.employeeNumberField")}>
                <Text className="fs-4 form-text">{item?.employee_number}</Text>
              </Item>
            </AntdCol>
          </AntdRow>
          <AntdDivider />

          {/* Employee Status Details */}
          <Title level={5}>{translator("employee.employeeRecord.modal.employeeStatusDetailsTitle")}</Title>
          <AntdRow gutter={50}>
            {employeesFormFields?.employment_status?.is_include && (
              <AntdCol span={8}>
                <Item required label={translator("employee.employeeRecord.modal.employmentStatusPlaceholder")}>
                  <Text className="fs-4 form-text">{item?.employment_status}</Text>
                </Item>
              </AntdCol>
            )}
          </AntdRow>
        </AntdFlex>
      </AntdFlex>
    </AntdForm>
  );
};

export default AccessJoiningInformationModalBody;
