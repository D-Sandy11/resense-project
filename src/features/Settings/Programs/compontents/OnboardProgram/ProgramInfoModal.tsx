import React, { useState } from "react";
import { Form, Input, Select, Radio, Row, Col, Upload, Button, FormProps } from "antd";
import { AntdDivider, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { UploadOutlined } from "@ant-design/icons";

const { Option } = Select;

const ProgramInfoModal = ({ form }) => {
  const [cbcSelected, setCbcSelected] = useState(false);

  const handleCbcChange = (e) => {
    setCbcSelected(e.target.value === "yes");
  };
  const onFinish: FormProps["onFinish"] = (values) => {
    console.log("Success:", values);
  };
  return (
    <>
      {/* programPrimary */}
      <AntdTypography.Title level={5} className="left-align-title">
        {translator("settings.program.programInfo.programPrimary")}
      </AntdTypography.Title>

      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Row gutter={16}>
          {/* Program Name */}
          <Col span={8}>
            <Form.Item
              label="Program Name"
              name="programName"
              rules={[{ required: true, message: "Please enter program name" }]}
            >
              <Input />
            </Form.Item>
          </Col>

          {/* Program Type */}
          <Col span={8}>
            <Form.Item
              label="Program Type"
              name="programType"
              rules={[{ required: true, message: "Please select program type" }]}
            >
              <Select>
                <Option value="ug">Undergraduate</Option>
                <Option value="pg">Postgraduate</Option>
                <Option value="diploma">Diploma</Option>
              </Select>
            </Form.Item>
          </Col>

          {/* Educational Unit (conditional based on client type) */}
          {form.getFieldValue("clientType") === "university" && (
            <Col span={8}>
              <Form.Item
                label="Educational Unit"
                name="educationalUnit"
                rules={[{ required: true, message: "Please select educational unit" }]}
              >
                <Input />
              </Form.Item>
            </Col>
          )}
        </Row>

        <Row gutter={16}>
          {/* Education Level */}
          <Col span={8}>
            <Form.Item
              label="Education Level"
              name="educationLevel"
              rules={[{ required: true, message: "Please select education level" }]}
            >
              <Select>
                <Option value="ug">Undergraduate</Option>
                <Option value="pg">Postgraduate</Option>
                <Option value="diploma">Diploma</Option>
              </Select>
            </Form.Item>
          </Col>
          {/* Department */}
          <Col span={8}>
            <Form.Item
              label="Department"
              name="department"
              rules={[{ required: true, message: "Please select department" }]}
            >
              <Select>
                <Option value="dept1">Department 1</Option>
                <Option value="dept2">Department 2</Option>
                <Option value="dept3">Department 3</Option>
              </Select>
            </Form.Item>
          </Col>

          {/* Commencement Year */}
          <Col span={8}>
            <Form.Item
              label="Commencement Year"
              name="commencementYear"
              rules={[{ required: true, message: "Please select commencement year" }]}
            >
              <Select>
                <Option value="2022">2022</Option>
                <Option value="2023">2023</Option>
                <Option value="2024">2024</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              label="Label for Student Enrollment Number:"
              name="EnrollmentNumber"
              rules={[{ required: true, message: "Please enter program name" }]}
            >
              <Input />
            </Form.Item>
          </Col>
        </Row>
        <AntdDivider />

        <AntdTypography.Title level={5}>Parent program faculty and code details</AntdTypography.Title>

        <Row gutter={16}>
          {/* Map to Parent Program */}
          <Col span={8}>
            <Form.Item
              label="Map to Parent Program"
              name="parentProgram"
              rules={[{ required: true, message: "Please select parent program" }]}
            >
              <Select>
                <Option value="parent1">Parent Program 1</Option>
                <Option value="parent2">Parent Program 2</Option>
                <Option value="parent3">Parent Program 3</Option>
              </Select>
            </Form.Item>
          </Col>

          {/* Faculty of Study */}
          <Col span={8}>
            <Form.Item
              label="Faculty of Study"
              name="facultyOfStudy"
              rules={[{ required: true, message: "Please select faculty of study" }]}
            >
              <Select>
                <Option value="faculty1">Faculty 1</Option>
                <Option value="faculty2">Faculty 2</Option>
                <Option value="faculty3">Faculty 3</Option>
              </Select>
            </Form.Item>
          </Col>

          {/* Sub-faculty of Study */}
          <Col span={8}>
            <Form.Item
              label="Sub-faculty of Study"
              name="subFacultyOfStudy"
              rules={[{ required: true, message: "Please select sub-faculty of study" }]}
            >
              <Select>
                <Option value="subfaculty1">Sub-faculty 1</Option>
                <Option value="subfaculty2">Sub-faculty 2</Option>
                <Option value="subfaculty3">Sub-faculty 3</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          {/* Institute Program Code */}
          <Col span={8}>
            <Form.Item
              label="Institute Program Code"
              name="instituteProgramCode"
              rules={[{ required: false, message: "Please enter institute program code" }]}
            >
              <Input />
            </Form.Item>
          </Col>

          {/* BluNode Program Code */}
          <Form.Item
            label="BluNode Program Code"
            name="blunodeProgramCode"
            rules={[{ required: true, message: "Please select BluNode program code" }]}
          >
            <Radio.Group>
              <Radio value="systemGenerated">New-System Generated</Radio>
              <Radio value="enterManually">New-Enter Manually</Radio>
            </Radio.Group>
          </Form.Item>
        </Row>
        <AntdDivider />

        <AntdTypography.Title level={5}>Applicability details</AntdTypography.Title>

        <Row gutter={14}>
          {/* First-Year Department Applicable */}
          <Col span={8}>
            <Form.Item
              label="First-Year Department Applicable"
              name="firstYearDepartmentApplicable"
              rules={[{ required: true, message: "Please select First-Year Department Applicable" }]}
            >
              <Radio.Group>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
          </Col>

          {/* Branch Transfer Applicable */}
          <Col span={8}>
            <Form.Item
              label="Branch Transfer Applicable"
              name="branchTransferApplicable"
              rules={[{ required: true, message: "Please select Branch Transfer Applicable" }]}
            >
              <Radio.Group>
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </Radio.Group>
            </Form.Item>
          </Col>
        </Row>
        <AntdDivider />

        <AntdTypography.Title level={5}>Implementation of CBCS / Elective Course System:</AntdTypography.Title>

        <Row gutter={14}>
          <Form.Item
            label="Implementation of CBCS / Elective Course System"
            name="cbcElectiveSystem"
            rules={[{ required: true, message: "Please select if CBCS / Elective Course System is implemented" }]}
          >
            <Radio.Group onChange={handleCbcChange}>
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Radio.Group>
          </Form.Item>
        </Row>

        {/* Conditionally Render Additional Fields */}
        {cbcSelected && (
          <Row gutter={14}>
            {/* Year of Implementation */}
            <Col span={8}>
              <Form.Item
                label="Year of Implementation"
                name="yearOfImplementation"
                rules={[{ required: true, message: "Please select Year of Implementation" }]}
              >
                <Select placeholder="Select Year" defaultValue="2023">
                  <Option value="2023">2023</Option>
                  <Option value="2024">2024</Option>
                  <Option value="2025">2025</Option>
                  <Option value="2026">2026</Option>
                </Select>
              </Form.Item>
            </Col>

            {/* Link to Document */}
            <Col span={8}>
              <Form.Item
                label="Link to Document"
                name="linkToDocument"
                rules={[{ required: false, message: "Please enter Link to Document" }]}
              >
                <Input />
              </Form.Item>
            </Col>

            {/* Document Upload */}
            <Form.Item
              label="Document Upload"
              name="documentUpload"
              valuePropName="fileList"
              getValueFromEvent={(e) => (Array.isArray(e) ? e : e && [e.file])}
              rules={[{ required: false, message: "Please upload a Document" }]}
            >
              <Upload
                name="file"
                action="/upload.do"
                showUploadList={false} // Hide the uploaded file list
              >
                <Button icon={<UploadOutlined />}>Upload</Button>
              </Upload>
            </Form.Item>
          </Row>
        )}
      </Form>
    </>
  );
};

export default ProgramInfoModal;
