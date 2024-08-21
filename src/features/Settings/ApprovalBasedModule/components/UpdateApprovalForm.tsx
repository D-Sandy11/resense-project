import React, { useState, useEffect } from "react";
import { Form, Button, Select, Radio, Typography, Space, Divider } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import { AntdButton } from "@/core/AntdWrappers";
import {
  ApproverData,
  IApprovalProcessFormProps,
  RequesterData,
} from "@/features/Settings/ApprovalBasedModule/ApprovalBasedModule";
import { RadioChangeEvent } from "antd/lib";

const { Title, Text } = Typography;
const { Option } = Select;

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
    requester: "student",
    approver: "no",
    issuer: "no",
  });

  const employeeData = employeeDetails?.data?.employee_details || [];
  const positionData = positionDetails?.data?.position_list || [];

  useEffect(() => {
    if (approvalListData && approvalListData.data) {
      const attributesData = approvalListData?.data?.attributes;
      const { is_issuer_required, requester, approver, issuer } = attributesData;

      // Set initial values
      setInitialValues({
        requester: "student",
        approver: approver && approver.data && approver.data.length > 0 ? "yes" : "no",
        issuer: is_issuer_required ? "yes" : "no",
      });

      setApproverEnabled(initialValues.approver === "yes");
      setIsIssuerRequired(is_issuer_required);

      // Handle requester data
      if (requester && requester.data && requester.data.length > 0) {
        const firstRequester = requester.data[0].attributes;
        const userType = firstRequester.user_type || "position-employee";
        setInitialValues((prevInitialValues) => ({
          ...prevInitialValues,
          requester: userType.toLowerCase(),
        }));
        setRequesterType(userType.toLowerCase());

        if (userType.toLowerCase() === "position-employee") {
          const selectedPositions = requester.data
            .filter((req: RequesterData) => req.attributes.roleable_type === "Position")
            .map((req: RequesterData) => req.attributes.roleable_id);
          const selectedEmployees = requester.data
            .filter((req: RequesterData) => req.attributes.roleable_type === "Employee")
            .map((req: RequesterData) => req.attributes.roleable_id);
          setInitialValues((prevInitialValues) => ({
            ...prevInitialValues,
            requesterPosition: selectedPositions,
            requesterEmployee: selectedEmployees,
          }));
        }
      }

      // Handle approver data
      if (approver && approver.data && approver.data.length > 0) {
        const approverLevels = [...new Set(approver.data.map((a) => a.attributes.order))];
        setApproverLevels(approverLevels);

        const positionsByLevel: { [key: number]: string[] } = {};
        const employeesByLevel: { [key: number]: string[] } = {};

        approver.data.forEach((a: ApproverData) => {
          const level = a.attributes.order;
          const id = String(a.attributes.roleable_id); // Convert to string
          const type = a.attributes.roleable_type;

          if (type === "Position") {
            positionsByLevel[level] = [...(positionsByLevel[level] || []), id];
          } else if (type === "Employee") {
            employeesByLevel[level] = [...(employeesByLevel[level] || []), id];
          }
        });

        approverLevels.forEach((level) => {
          setInitialValues((prevInitialValues) => ({
            ...prevInitialValues,
            [`approverPosition${level}`]: positionsByLevel[level] || [],
            [`approverEmployee${level}`]: employeesByLevel[level] || [],
          }));
        });
      }

      // Handle issuer data
      if (issuer && issuer.data && issuer.data.length > 0) {
        const selectedPositions = issuer.data
          .filter((iss: RequesterData) => iss.attributes.roleable_type === "Position")
          .map((iss: RequesterData) => iss.attributes.roleable_id);
        const selectedEmployees = issuer.data
          .filter((iss: RequesterData) => iss.attributes.roleable_type === "Employee")
          .map((iss: RequesterData) => iss.attributes.roleable_id);
        setInitialValues((prevInitialValues) => ({
          ...prevInitialValues,
          issuerPosition: selectedPositions,
          issuerEmployee: selectedEmployees,
        }));
      }

      form.setFieldsValue(initialValues);
    }
  }, [approvalListData, form, initialValues]);

  const addApproverLevel = () => {
    setApproverLevels([...approverLevels, Math.max(...approverLevels, 0) + 1]);
  };

  const removeApproverLevel = (level: number) => {
    const updatedLevels = approverLevels.filter((l) => l !== level);
    setApproverLevels(updatedLevels);
  };

  const handleApproverChange = (e: RadioChangeEvent) => {
    setApproverEnabled(e.target.value === "yes");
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
    <Form form={form} layout="vertical" onFinish={handleSubmit}>
      {/* Requester Section */}
      <Title level={5}>Requester</Title>
      <Form.Item name="requester" label="Select Requester" rules={[{ required: true }]}>
        <Radio.Group onChange={handleRequesterChange}>
          <Radio value="student">Student</Radio>
          <Radio value="employee">Employee</Radio>
          <Radio value="position-employee">Position/Employee</Radio>
        </Radio.Group>
      </Form.Item>
      {requesterType === "position-employee" && (
        <Form.Item label="You must select at least one value under any of Position or Employee fields">
          <Space size="large">
            <Form.Item
              name="requesterPosition"
              noStyle
              rules={[{ required: true, message: "Please select at least one Position or Employee" }]}
            >
              <Select mode="multiple" placeholder="Select Position(s)" style={{ width: 200 }}>
                {positionData.map((position) => (
                  <Option key={position.value} value={position.value}>
                    {position.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item
              name="requesterEmployee"
              noStyle
              rules={[{ required: true, message: "Please select at least one Position or Employee" }]}
            >
              <Select mode="multiple" placeholder="Select Employee(s)" style={{ width: 200 }}>
                {employeeData.map((employee) => (
                  <Option key={employee.value} value={employee.value}>
                    {employee.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Space>
        </Form.Item>
      )}

      {/* Approver Section */}
      <Divider />
      <Title level={5}>Approver</Title>
      <Form.Item name="approver" label="Select Approver" rules={[{ required: true }]}>
        <Radio.Group onChange={handleApproverChange}>
          <Radio value="yes">Yes</Radio>
          <Radio value="no">No</Radio>
        </Radio.Group>
      </Form.Item>
      {approverEnabled && (
        <>
          <Text type="secondary">
            For each Approval Level, you must select at least one value under any of Position or Employee columns.
          </Text>
          {approverLevels.map((level) => (
            <Space key={level} align="baseline">
              <Form.Item label={`Level ${level}`} style={{ marginBottom: 0 }}>
                <Space size="large">
                  <Form.Item name={`approverPosition${level}`} noStyle>
                    <Select mode="multiple" placeholder="Select Position(s)" style={{ width: 200 }}>
                      {positionData.map((position) => (
                        <Option key={position.value} value={position.value}>
                          {position.label}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>
                  <Form.Item name={`approverEmployee${level}`} noStyle>
                    <Select mode="multiple" placeholder="Select Employee(s)" style={{ width: 200 }}>
                      {employeeData.map((employee) => (
                        <Option key={employee.value} value={employee.value}>
                          {employee.label}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Space>
              </Form.Item>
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
          <Button type="dashed" onClick={addApproverLevel} style={{ width: "60%" }}>
            <PlusOutlined /> Add Approver Level
          </Button>
        </>
      )}

      {/* Issuer Section */}
      {isIssuerRequired && (
        <>
          <Divider />
          <Title level={5}>Issuer</Title>
          <Form.Item label="You must select at least one value under any of Position or Employee fields">
            <Space size="large">
              <Form.Item name="issuerPosition" noStyle>
                <Select mode="multiple" placeholder="Select Position(s)" style={{ width: 200 }}>
                  {positionData.map((position) => (
                    <Option key={position.value} value={position.value}>
                      {position.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
              <Form.Item name="issuerEmployee" noStyle>
                <Select mode="multiple" placeholder="Select Employee(s)" style={{ width: 200 }}>
                  {employeeData.map((employee) => (
                    <Option key={employee.value} value={employee.value}>
                      {employee.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Space>
          </Form.Item>
        </>
      )}
    </Form>
  );
};

export default ApprovalProcessForm;
