import React from "react";
import { Form, Input } from "antd";
import { IQualificationModalProps } from "@/features/Settings/Programs/program";

const QualificationModal: React.FC<IQualificationModalProps> = ({ form }) => {
  return (
    //I have not handled transalation here as once i start working thise step i will have to
    // remove these fileds as this is written just to test the stepper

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
