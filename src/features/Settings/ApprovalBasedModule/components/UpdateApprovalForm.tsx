import React, { useState, useEffect } from "react";

import {
  AntdForm,
  AntdButton,
  Select,
  AntdRadio,
  Typography,
  AntdDivider,
  AntdFlex,
  AntdRow,
  AntdCol,
  Space,
  AntdCard,
} from "@/core/AntdWrappers";

import { RadioChangeEvent } from "antd/lib";

import translator from "@/i18n/translator";

import {
  IApproverData,
  IApprovalProcessFormProps,
  IRequesterData,
} from "@/features/Settings/ApprovalBasedModule/ApprovalBasedModule";
import { message } from "antd";
import { DELETE, PLUSICON } from "@/assets/all-svg";
import HTMLReactParser from "html-react-parser/lib/index";

const { Text } = Typography;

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
        requester: "Student",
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

          console.log("approvr", approver);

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

      console.log(approver, updatedInitialValues);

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

  const handleSelectChange = () => {
    // Get the current values of both fields
    const requesterPosition = form.getFieldValue("requesterPosition") || [];
    const requesterEmployee = form.getFieldValue("requesterEmployee") || [];

    if (requesterPosition.length === 0 && requesterEmployee.length === 0) {
      form.getFieldInstance("Both Requester Position and Requester Employee cannot be empty.");
    } else {
      message.destroy();
    }
  };

  return (
    <AntdForm form={form} layout="vertical" onFinish={handleSubmit}>
      {/* Requester Section */}
      <AntdFlex vertical gap={20}>
        <Text className="fs-5 fw-medium">{translator("settings.approvalBasedModule.RequesterText")}</Text>

        <AntdRow gutter={18} className="px-0.5">
          <AntdCol span={10}>
            <AntdForm.Item
              name={translator("settings.approvalBasedModule.requesterNameForm")}
              label={translator("settings.approvalBasedModule.selectRequester")}
              rules={[{ required: true }]}
            >
              <AntdRadio.Group onChange={handleRequesterChange}>
                <AntdFlex gap={32}>
                  <AntdRadio value={translator("settings.approvalBasedModule.requesterName")}>
                    {translator("settings.approvalBasedModule.requesterName")}
                  </AntdRadio>
                  <AntdRadio value={translator("settings.approvalBasedModule.EmployeeName")}>
                    {translator("settings.approvalBasedModule.EmployeeName")}
                  </AntdRadio>
                  <AntdRadio value={translator("settings.approvalBasedModule.positionEmployeeLabel")}>
                    {translator("settings.approvalBasedModule.positionEmployee")}
                  </AntdRadio>
                </AntdFlex>
              </AntdRadio.Group>
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>
      </AntdFlex>

      {requesterType === translator("settings.approvalBasedModule.positionEmployeeLabel") && (
        <AntdFlex vertical gap={18}>
          <AntdForm.Item className="px-0.5">
            <Text type="secondary" className="fs-3" italic>
              {translator("settings.approvalBasedModule.requesterFormItemLabel")}
            </Text>
            <AntdRow gutter={176}>
              <AntdCol span={10}>
                <Space direction="vertical" style={{ width: "100%" }}>
                  <Text type="secondary" className="fs-3">
                    {translator("settings.approvalBasedModule.positionHeader")}
                  </Text>
                  <AntdForm.Item name="requesterPosition" noStyle>
                    <Select
                      mode="multiple"
                      placeholder={translator("settings.approvalBasedModule.requesterPlaceHolder")}
                      style={{ width: "100%" }}
                      options={positionData}
                      onChange={() => handleSelectChange()}
                    />
                  </AntdForm.Item>
                </Space>
              </AntdCol>
              <AntdCol span={10}>
                <Space direction="vertical" style={{ width: "100%" }}>
                  <Text type="secondary" className="fs-3">
                    {translator("settings.approvalBasedModule.employeeHeader")}
                  </Text>
                  <AntdForm.Item name="requesterEmployee" noStyle>
                    <Select
                      mode="multiple"
                      placeholder={translator("settings.approvalBasedModule.employeePlaceHolder")}
                      style={{ width: "100%" }}
                      options={employeeData}
                      onChange={() => handleSelectChange()}
                    />
                  </AntdForm.Item>
                </Space>
              </AntdCol>
            </AntdRow>
            <AntdDivider className="mb-0" />
          </AntdForm.Item>
        </AntdFlex>
      )}
      {/* Approver Section */}

      <AntdFlex vertical gap={22}>
        <Text className="fs-5 fw-medium">{translator("settings.approvalBasedModule.approverName")}</Text>

        <AntdForm.Item>
          <AntdRow gutter={176} className="px-0.5">
            <AntdCol span={10}>
              <AntdForm.Item
                name={translator("settings.approvalBasedModule.approvername")}
                label={translator("settings.approvalBasedModule.approverLabel")}
                required
              >
                <AntdRadio.Group onChange={handleApproverChange}>
                  <AntdFlex gap={32}>
                    <AntdRadio value={translator("settings.approvalBasedModule.yesLabel")}>
                      {translator("settings.approvalBasedModule.yesLabel")}
                    </AntdRadio>
                    <AntdRadio value={translator("settings.approvalBasedModule.noLabel")}>
                      {translator("settings.approvalBasedModule.noLabel")}
                    </AntdRadio>
                  </AntdFlex>
                </AntdRadio.Group>
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdForm.Item>

        {approverEnabled && (
          <>
            <AntdFlex vertical gap={18} style={{ width: "967" }}>
              <Text type="secondary" italic>
                {translator("settings.approvalBasedModule.approverMessage")}
              </Text>

              <AntdCard className="rs-ord-add-card">
                <AntdFlex vertical>
                  {/* Table Header Row */}
                  <AntdFlex vertical className="mx-0.5" gap={8}>
                    <AntdRow
                      className="py-1 px-0.75"
                      gutter={16}
                      style={{ backgroundColor: "#fafafa", borderRadius: "4px" }}
                    >
                      <AntdCol span={4}>
                        <Text type="secondary">{translator("settings.approvalBasedModule.approverLevelHeader")}</Text>
                      </AntdCol>
                      <AntdCol span={8}>
                        <Text type="secondary">{translator("settings.approvalBasedModule.positionHeader")}</Text>
                      </AntdCol>
                      <AntdCol span={8}>
                        <Text type="secondary">{translator("settings.approvalBasedModule.employeeHeader")}</Text>
                      </AntdCol>
                      <AntdCol span={4}></AntdCol>
                    </AntdRow>
                  </AntdFlex>

                  {/* Approver Levels */}
                  {approverLevels.map((level: number) => (
                    <AntdForm.Item key={level} className="mx-0.5">
                      <AntdRow gutter={16} className="py-1 px-0.75 m-0" align="middle">
                        {/* Level Number */}
                        <AntdCol span={4}>
                          <Text>
                            {translator("settings.approvalBasedModule.levelTxt")} {level}
                          </Text>
                        </AntdCol>

                        {/* Position Selector */}
                        <AntdCol span={8}>
                          <AntdForm.Item
                            style={{ marginBottom: "0" }}
                            name={`approverPosition${level}`}
                            rules={[{ required: true, message: "Please select at least one position!" }]}
                          >
                            <Select
                              mode="multiple"
                              placeholder={translator("settings.approvalBasedModule.requesterPlaceHolder")}
                              style={{ width: "100%" }}
                              options={positionData}
                            />
                          </AntdForm.Item>
                        </AntdCol>

                        {/* Employee Selector */}
                        <AntdCol span={8}>
                          <AntdForm.Item
                            style={{ marginBottom: "0" }}
                            name={`approverEmployee${level}`}
                            rules={[{ required: true, message: "Please select at least one employee!" }]}
                          >
                            <Select
                              mode="multiple"
                              placeholder={translator("settings.approvalBasedModule.employeePlaceHolder")}
                              style={{ width: "100%" }}
                              options={employeeData}
                            />
                          </AntdForm.Item>
                        </AntdCol>

                        {/* Remove Button */}
                        <AntdCol span={4}>
                          {approverLevels.length > 1 && (
                            <AntdButton
                              icon={HTMLReactParser(DELETE)}
                              onClick={() => removeApproverLevel(level)}
                              type="text"
                            />
                          )}
                        </AntdCol>
                      </AntdRow>
                    </AntdForm.Item>
                  ))}

                  {/* Add Approver Level Button */}

                  <AntdFlex className="rs-ord-add-card-footer" flex={1}>
                    <AntdButton
                      type="text"
                      className="pl-1"
                      icon={HTMLReactParser(PLUSICON)}
                      onClick={addApproverLevel}
                      style={{ width: "100%", justifyContent: "left" }}
                    >
                      <Text className="mt-0.25 fs-3 footer-text">
                        {translator("settings.approvalBasedModule.addApproverLabel")}
                      </Text>
                    </AntdButton>
                  </AntdFlex>
                </AntdFlex>
              </AntdCard>
            </AntdFlex>

            {/* Pending Requests Note */}
            <AntdFlex style={{ marginTop: "16px", backgroundColor: "#F4F5F7", boxShadow: "0px 2px 4px 0px #0000001F" }}>
              <Text italic>
                {translator("settings.approvalBasedModule.pendingReview") +
                  approvalListData?.data?.attributes?.no_of_pending_request +
                  translator("settings.approvalBasedModule.pendingRewiewOne")}
              </Text>
            </AntdFlex>
          </>
        )}
      </AntdFlex>

      {/* Issuer Section */}
      {isIssuerRequired && (
        <>
          <AntdDivider />
          <AntdFlex vertical gap={18}>
            <Text className="fs-5 fw-medium">{translator("settings.approvalBasedModule.IssuerTittle")}</Text>
            <AntdForm.Item className="px-0.5" label={translator("settings.approvalBasedModule.IssuerLabel")}>
              <AntdRow gutter={176}>
                <AntdCol span={10}>
                  <Space direction="vertical" style={{ width: "100%" }}>
                    <Text type="secondary" className="fs-3">
                      {translator("settings.approvalBasedModule.positionHeader")}
                    </Text>
                    <AntdForm.Item name="issuerPosition" noStyle>
                      <Select
                        mode="multiple"
                        placeholder={translator("settings.approvalBasedModule.requesterPlaceHolder")}
                        style={{ width: "100%" }}
                        options={positionData}
                      />
                    </AntdForm.Item>
                  </Space>
                </AntdCol>
                <AntdCol span={10}>
                  <Space direction="vertical" style={{ width: "100%" }}>
                    <Text type="secondary" className="fs-3">
                      {translator("settings.approvalBasedModule.employeeHeader")}
                    </Text>
                    <AntdForm.Item name="issuerEmployee" noStyle>
                      <Select
                        mode="multiple"
                        placeholder={translator("settings.approvalBasedModule.employeePlaceHolder")}
                        style={{ width: "100%" }}
                        options={employeeData}
                      />
                    </AntdForm.Item>
                  </Space>
                </AntdCol>
              </AntdRow>
            </AntdForm.Item>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default ApprovalProcessForm;
