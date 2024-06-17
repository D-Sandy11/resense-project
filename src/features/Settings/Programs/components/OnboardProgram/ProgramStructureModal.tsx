import React from "react";
import { Form, Input } from "antd";
import { IProgramStructureModalProps } from "@/features/Settings/Programs/program";

const ProgramStructureModal: React.FC<IProgramStructureModalProps> = ({ form }) => {
  return (
    //I have not handled transalation here as once i start working thise step i will have to
    // remove these fileds as this is written just to test the stepper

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
