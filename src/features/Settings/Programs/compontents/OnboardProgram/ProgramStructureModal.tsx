import React from "react";
import { Form, Input } from "antd";

const ProgramStructureModal = ({ form }) => {
  return (
    <Form form={form} layout="vertical">
      <Form.Item
        label="Program Structure"
        name="programStructure"
        rules={[{ required: true, message: "Please enter program structure" }]}
      >
        <Input />
      </Form.Item>
      {/* Add more Form.Item components for other fields */}
    </Form>
  );
};

export default ProgramStructureModal;
