import React, { useState, useEffect } from "react";

import { AntdForm, AntdButton, Select, AntdRadio, Typography, Space, AntdDivider, AntdFlex } from "@/core/AntdWrappers";
import { PlusOutlined, DeleteOutlined } from "@/core/AntdIconsWrappers";
import { RadioChangeEvent } from "antd/lib";

import translator from "@/i18n/translator";

import {
  IApproverData,
  IApprovalProcessFormProps,
  IRequesterData,
} from "@/features/Settings/ApprovalBasedModule/ApprovalBasedModule";

const { Title, Text } = Typography;

const ApprovalProcessForm: React.FC<IApprovalProcessFormProps> = ({
  approvalListData,
  employeeDetails,
  positionDetails,
  form,
  handleSubmit,
}) => {
  const [approverLevels, setApproverLevels] = useState<number[]>([]);
  const [approverEnabled, setApproverEnabled] = useState<boolean>(false);
  const [isIssuerRequired, setIsIssuerRequired] = useState<boolean>(false);
  const [requesterType, setRequesterType] = useState<string>("student");
  const [initialValues, setInitialValues] = useState<{
    requester: string;
    approver: string;
    issuer: string;
    requesterPosition?: string[];
    requesterEmployee?: string[];
    [key: `approverPosition${number}`]: string[];
    [key: `approverEmployee${number}`]: string[];
    issuerPosition?: string[];
    issuerEmployee?: string[];
  }>({
    requester: translator("settings.approvalBasedModule.requesterName"),
    approver: translator("settings.approvalBasedModule.noLabel"),
    issuer: translator("settings.approvalBasedModule.noLabel"),
  });

  const employeeData = employeeDetails?.data?.employee_details || [];
  const positionData = positionDetails?.data?.position_list || [];

  useEffect(() => {
    if (approvalListData && approvalListData.data) {
      const attributesData = approvalListData.data.attributes;

      const { is_issuer_required, requester, approver, issuer } = attributesData;

      const updatedInitialValues: typeof initialValues = {
        requester: "student",
        approver:
          approver && approver.data && approver.data.length > 0
            ? translator("settings.approvalBasedModule.yesLabel")
            : translator("settings.approvalBasedModule.noLabel"),
        issuer: is_issuer_required
          ? translator("settings.approvalBasedModule.yesLabel")
          : translator("settings.approvalBasedModule.noLabel"),
      };

      setApproverEnabled(updatedInitialValues.approver === translator("settings.approvalBasedModule.yesLabel"));
      setIsIssuerRequired(is_issuer_required);

      if (requester && requester.data && requester.data.length > 0) {
        const firstRequester = requester.data[0].attributes;
        const userType = firstRequester.user_type || translator("settings.approvalBasedModule.positionEmployeeLabel");
        updatedInitialValues.requester = userType.toLowerCase();
        setRequesterType(userType.toLowerCase());

        if (userType.toLowerCase() === translator("settings.approvalBasedModule.positionEmployeeLabel")) {
          const selectedPositions = requester.data
            .filter(
              (req: IRequesterData) =>
                req.attributes.roleable_type === translator("settings.approvalBasedModule.PositionName"),
            )
            .map((req: IRequesterData) => req.attributes.roleable_id);
          const selectedEmployees = requester.data
            .filter(
              (req: IRequesterData) =>
                req.attributes.roleable_type === translator("settings.approvalBasedModule.EmployeeName"),
            )
            .map((req: IRequesterData) => req.attributes.roleable_id);
          updatedInitialValues.requesterPosition = selectedPositions;
          updatedInitialValues.requesterEmployee = selectedEmployees;
        }
      }

      if (approver && approver.data && approver.data.length > 0) {
        const approverLevels = [...new Set(approver.data.map((a: IApproverData) => a.attributes.order))] as number[];
        setApproverLevels(approverLevels);

        const positionsByLevel: { [key: number]: string[] } = {};
        const employeesByLevel: { [key: number]: string[] } = {};

        approver.data.forEach((a: IApproverData) => {
          const level = a.attributes.order;
          const id = String(a.attributes.roleable_id); // Convert to string
          const type = a.attributes.roleable_type;

          if (type === translator("settings.approvalBasedModule.PositionName")) {
            positionsByLevel[level] = [...(positionsByLevel[level] || []), id];
          } else if (type === translator("settings.approvalBasedModule.EmployeeName")) {
            employeesByLevel[level] = [...(employeesByLevel[level] || []), id];
          }
        });

        approverLevels.forEach((level: number) => {
          updatedInitialValues[`approverPosition${level}`] = positionsByLevel[level] || [];
          updatedInitialValues[`approverEmployee${level}`] = employeesByLevel[level] || [];
        });
      }

      if (issuer && issuer.data && issuer.data.length > 0) {
        const selectedPositions = issuer.data
          .filter(
            (iss: IRequesterData) =>
              iss.attributes.roleable_type === translator("settings.approvalBasedModule.PositionName"),
          )
          .map((iss: IRequesterData) => iss.attributes.roleable_id);
        const selectedEmployees = issuer.data
          .filter(
            (iss: IRequesterData) =>
              iss.attributes.roleable_type === translator("settings.approvalBasedModule.EmployeeName"),
          )
          .map((iss: IRequesterData) => iss.attributes.roleable_id);
        updatedInitialValues.issuerPosition = selectedPositions;
        updatedInitialValues.issuerEmployee = selectedEmployees;
      }

      form.setFieldsValue(updatedInitialValues);
      setInitialValues(updatedInitialValues);
    }
  }, [approvalListData, form]);

  const addApproverLevel = () => {
    setApproverLevels([...approverLevels, Math.max(...approverLevels, 0) + 1]);
  };

  const removeApproverLevel = (level: number) => {
    const updatedLevels = approverLevels.filter((l: number) => l !== level);
    setApproverLevels(updatedLevels);
  };

  const handleApproverChange = (e: RadioChangeEvent) => {
    setApproverEnabled(e.target.value === translator("settings.approvalBasedModule.yesLabel"));
    setInitialValues((prevInitialValues) => ({
      ...prevInitialValues,
      approver: e.target.value,
    }));
  };

  const handleRequesterChange = (e: RadioChangeEvent) => {
    setRequesterType(e.target.value);
    setInitialValues((prevInitialValues) => ({
      ...prevInitialValues,
      requester: e.target.value,
    }));
  };

  return (
    <AntdForm form={form} layout="vertical" onFinish={handleSubmit}>
      {/* Requester Section */}
      <Title level={5}>Requester</Title>
      <AntdForm.Item
        name={translator("settings.approvalBasedModule.requesterNameForm")}
        label={translator("settings.approvalBasedModule.selectRequester")}
        rules={[{ required: true }]}
      >
        <AntdRadio.Group onChange={handleRequesterChange}>
          <AntdRadio value={translator("settings.approvalBasedModule.requesterName")}>Student</AntdRadio>
          <AntdRadio value={translator("settings.approvalBasedModule.EmployeeName")}>Employee</AntdRadio>
          <AntdRadio value={translator("settings.approvalBasedModule.positionEmployeeLabel")}>
            Position/Employee
          </AntdRadio>
        </AntdRadio.Group>
      </AntdForm.Item>
      {requesterType === translator("settings.approvalBasedModule.positionEmployeeLabel") && (
        <AntdForm.Item label={translator("settings.approvalBasedModule.requesterFormItemLabel")}>
          <Space size="large">
            <AntdForm.Item name={translator("settings.approvalBasedModule.requesterPositionName")} noStyle>
              <Select
                mode="multiple"
                placeholder={translator("settings.approvalBasedModule.requesterPlaceHolder")}
                style={{ width: 250 }}
                options={positionData}
              ></Select>
            </AntdForm.Item>
            <AntdForm.Item name="requesterEmployee" noStyle>
              <Select
                mode="multiple"
                placeholder={translator("settings.approvalBasedModule.employeePlaceHolder")}
                style={{ width: 250 }}
                options={employeeData}
              />
            </AntdForm.Item>

            <AntdForm.Item dependencies={["requesterPosition", "requesterEmployee"]}>
              {({ getFieldValue }) => {
                const requesterPosition = getFieldValue(
                  translator("settings.approvalBasedModule.requesterPositionName"),
                );
                const requesterEmployee = getFieldValue("requesterEmployee");

                if (!requesterPosition.length && !requesterEmployee.length) {
                  return (
                    <div style={{ color: "red" }}>
                      Please select at least one option from either requester position or employee
                    </div>
                  );
                }

                return null;
              }}
            </AntdForm.Item>
          </Space>
        </AntdForm.Item>
      )}

      {/* Approver Section */}
      <AntdDivider />
      <Title level={5}>Approver</Title>
      <AntdForm.Item
        name={translator("settings.approvalBasedModule.approvername")}
        label={translator("settings.approvalBasedModule.approverLabel")}
        rules={[{ required: true }]}
      >
        <AntdRadio.Group onChange={handleApproverChange}>
          <AntdRadio value={translator("settings.approvalBasedModule.yesLabel")}>
            {translator("settings.approvalBasedModule.yesLabel")}
          </AntdRadio>
          <AntdRadio value={translator("settings.approvalBasedModule.noLabel")}>
            {translator("settings.approvalBasedModule.noLabel")}
          </AntdRadio>
        </AntdRadio.Group>
      </AntdForm.Item>
      {approverEnabled && (
        <>
          <Text type="secondary">{translator("settings.approvalBasedModule.approverMessage")}</Text>
          {approverLevels.map((level: number) => (
            <Space key={level} align="baseline">
              <AntdForm.Item label={`Level ${level}`} style={{ marginBottom: 0 }}>
                <Space size="large">
                  <AntdForm.Item name={`approverPosition${level}`} noStyle>
                    <Select
                      mode="multiple"
                      placeholder={translator("settings.approvalBasedModule.requesterPlaceHolder")}
                      style={{ width: 250 }}
                      options={positionData}
                    ></Select>
                  </AntdForm.Item>
                  <AntdForm.Item name={`approverEmployee${level}`} noStyle>
                    <Select
                      mode="multiple"
                      placeholder={translator("settings.approvalBasedModule.employeePlaceHolder")}
                      style={{ width: 250 }}
                      options={employeeData}
                    ></Select>
                  </AntdForm.Item>
                </Space>
              </AntdForm.Item>
              <AntdForm.Item dependencies={["approverPosition", "approverEmployee"]}>
                {({ getFieldValue }) => {
                  // const level = getFieldValue('level'); // access the level value
                  const approverPosition = getFieldValue(`approverPosition${level}`);
                  const approverEmployee = getFieldValue(`approverEmployee${level}`);

                  if (!approverPosition.length && !approverEmployee.length) {
                    return (
                      <div style={{ color: "red" }}>
                        Please select at least one option from either approver position or employee
                      </div>
                    );
                  }

                  return null;
                }}
              </AntdForm.Item>
              {approverLevels.length > 1 && (
                <AntdButton
                  icon={<DeleteOutlined />}
                  onClick={() => removeApproverLevel(level)}
                  type="text"
                  className="p-0.5"
                />
              )}
            </Space>
          ))}
          <AntdButton type="dashed" onClick={addApproverLevel} style={{ width: "60%" }}>
            <PlusOutlined /> {translator("settings.approvalBasedModule.addApproverLabel")}
          </AntdButton>
          <AntdFlex>
            {"Note: By updating approver levels," +
              approvalListData?.data?.attributes?.no_of_pending_request +
              " all pending requests will go to the first approver"}
          </AntdFlex>
        </>
      )}

      {/* Issuer Section */}
      {isIssuerRequired && (
        <>
          <AntdDivider />
          <Title level={5}>{translator("settings.approvalBasedModule.IssuerTittle")}</Title>
          <AntdForm.Item label={translator("settings.approvalBasedModule.IssuerLabel")}>
            <Space size="large">
              <AntdForm.Item name="issuerPosition" noStyle>
                <Select
                  mode="multiple"
                  placeholder={translator("settings.approvalBasedModule.requesterPlaceHolder")}
                  style={{ width: 250 }}
                  options={positionData}
                ></Select>
              </AntdForm.Item>
              <AntdForm.Item name="issuerEmployee" noStyle>
                <Select
                  mode="multiple"
                  placeholder={translator("settings.approvalBasedModule.employeePlaceHolder")}
                  style={{ width: 250 }}
                  options={employeeData}
                ></Select>
              </AntdForm.Item>
            </Space>
          </AntdForm.Item>
          <AntdForm.Item dependencies={["issuerPosition", "issuerEmployee"]}>
            {({ getFieldValue }) => {
              const issuerPosition = getFieldValue(translator("issuerPosition"));
              const issuerEmployee = getFieldValue("issuerEmployee");

              if (!issuerPosition.length && !issuerEmployee.length) {
                return (
                  <div style={{ color: "red" }}>
                    Please select at least one option from either issuer position or employee
                  </div>
                );
              }

              return null;
            }}
          </AntdForm.Item>
        </>
      )}
    </AntdForm>
  );
};

export default ApprovalProcessForm;
