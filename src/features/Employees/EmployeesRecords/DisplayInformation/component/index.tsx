import React, { useContext } from "react";
import { AntdButton, AntdCard, AntdCol, AntdFlex, AntdRow, AntdTypography, AntdImage } from "@/core/AntdWrappers";
import { EmployeeDetailsContext } from "../../EmployeeDetails/container";

const { Text, Title } = AntdTypography;

const EmployeeDisplayInformationComponent: React.FC = () => {
  const employeeBasicDetails = useContext(EmployeeDetailsContext);

  return (
    <AntdFlex vertical className="wp100">
      <AntdCard className="flex-1 ovf-y mt-1 mx-1 ">
        {/* Header Section */}
        <AntdFlex align="center" justify="space-between" className="mb-2">
          <Title level={5} className="">
            {employeeBasicDetails?.display_name ||
              `${employeeBasicDetails?.first_name} ${employeeBasicDetails?.middle_name || ""} ${employeeBasicDetails?.last_name}`.trim()}
          </Title>
          <AntdFlex gap={8}>
            <AntdButton type="text" className="status-button">
              {employeeBasicDetails?.employment_status}
            </AntdButton>
            <AntdButton type="text" className="status-button">
              {employeeBasicDetails?.designation}
            </AntdButton>
          </AntdFlex>
        </AntdFlex>

        {/* Content Section */}
        <AntdRow gutter={[24, 24]} align="middle">
          {/* Left Column */}
          <AntdCol xs={24} md={16}>
            <AntdRow gutter={[0, 16]}>
              <AntdCol span={12}>
                <Text type="secondary" className="rs-card-label">
                  Employee Number
                </Text>
                <AntdFlex>{employeeBasicDetails?.employee_number}</AntdFlex>
              </AntdCol>
              <AntdCol span={12}>
                <Text type="secondary" className="rs-card-label">
                  Personal Email ID
                </Text>
                <AntdFlex>{employeeBasicDetails?.personal_email}</AntdFlex>
              </AntdCol>
              <AntdCol span={12}>
                <Text type="secondary" className="rs-card-label">
                  Official Email ID
                </Text>
                <AntdFlex>{employeeBasicDetails?.official_email}</AntdFlex>
              </AntdCol>
              <AntdCol span={12}>
                <Text type="secondary" className="rs-card-label">
                  Contact No.
                </Text>
                <AntdFlex>{employeeBasicDetails?.mobile}</AntdFlex>
              </AntdCol>
              <AntdCol span={12}>
                <Text type="secondary" className="rs-card-label">
                  Designation
                </Text>
                <AntdFlex>{employeeBasicDetails?.designation}</AntdFlex>
              </AntdCol>
              <AntdCol span={12}>
                <Text type="secondary" className="rs-card-label">
                  Department
                </Text>
                <AntdFlex>{employeeBasicDetails?.department}</AntdFlex>
              </AntdCol>
              <AntdCol span={12}>
                <Text type="secondary" className="rs-card-label">
                  Educational Unit
                </Text>
                <AntdFlex>{employeeBasicDetails?.educational_name}</AntdFlex>
              </AntdCol>
            </AntdRow>
          </AntdCol>

          {/* Right Column */}
          <AntdCol xs={24} md={8} className="text-center">
            <AntdImage
              width={120}
              height={120}
              src="https://upload.wikimedia.org/wikipedia/commons/1/1e/Prime_Minister_Of_Bharat_Shri_Narendra_Damodardas_Modi_with_Shri_Rohit_Gurunath_Sharma_%28Cropped%29.jpg"
              alt="Employee"
              className="rounded"
            />
          </AntdCol>
        </AntdRow>
      </AntdCard>
    </AntdFlex>
  );
};

export default EmployeeDisplayInformationComponent;
