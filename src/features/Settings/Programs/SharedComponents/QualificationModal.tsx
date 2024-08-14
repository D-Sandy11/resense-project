/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Form, Input } from "antd";

const QualificationModal: React.FC<any> = ({ form }) => {
  console.log(form);

  return (
    <Form.Item
      label="Qualification Title"
      name="qualificationTitle"
      rules={[{ required: true, message: "Please enter qualification title" }]}
    >
      <Input />
    </Form.Item>
  );
};

export default QualificationModal;
