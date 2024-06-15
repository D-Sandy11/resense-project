import React from "react";
import { Form, Input } from "antd";

const QualificationModal = ({ form }) => {
  return (
    <Form form={form} layout="vertical">
      <Form.Item
        label="Qualification Title"
        name="qualificationTitle"
        rules={[{ required: true, message: "Please enter qualification title" }]}
      >
        <Input />
      </Form.Item>
      {/* Add more Form.Item components for other fields */}
    </Form>
  );
};

export default QualificationModal;
