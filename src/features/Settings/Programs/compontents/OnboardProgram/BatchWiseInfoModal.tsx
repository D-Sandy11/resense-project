import React from "react";
import { Form, Input } from "antd";
import { IBatchWiseInfoModalProps } from "@/features/Settings/Programs/program";

const BatchWiseInfoModal: React.FC<IBatchWiseInfoModalProps> = ({ form }) => {
  return (
    <Form form={form} layout="vertical">
      <Form.Item label="Batch Info" name="batchInfo" rules={[{ required: true, message: "Please enter batch info" }]}>
        <Input />
      </Form.Item>
      {/* Add more Form.Item components for other fields */}
    </Form>
  );
};

export default BatchWiseInfoModal;
