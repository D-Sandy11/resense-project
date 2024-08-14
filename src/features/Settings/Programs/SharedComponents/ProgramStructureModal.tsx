/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Form, Input } from "antd";
import { FORM_KEYS } from "../constants";
const { PROGRAM_NAME } = FORM_KEYS;

const ProgramStructureModal: React.FC<any> = ({ form }) => {
  console.log("myvalue", form.getFieldValue(PROGRAM_NAME));

  return (
    <Form.Item
      label="Program Structure"
      name="programStructure"
      rules={[{ required: true, message: "Please enter program structure" }]}
    >
      <Input />
    </Form.Item>
  );
};

export default ProgramStructureModal;
