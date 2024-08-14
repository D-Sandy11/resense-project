/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Form, Input } from "antd";

const BatchWiseInfoModal: React.FC<any> = ({ form }) => {
  console.log(form);

  return (
    <Form.Item label="Batch Info" name="batchInfo" rules={[{ required: true, message: "Please enter batch info" }]}>
      <Input />
    </Form.Item>
  );
};

export default BatchWiseInfoModal;
