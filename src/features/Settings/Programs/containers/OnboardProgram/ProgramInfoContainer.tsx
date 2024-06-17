import React, { useState } from "react";
import ProgramOnboard from "@/features/Settings/Programs/compontents/OnboardProgram/index";
import { Form, RadioChangeEvent } from "antd";
import { cbcElectiveSystem } from "@/features/Settings/Programs/utils";

const ProgramInfoContainer = () => {
  const [cbcSelected, setCbcSelected] = useState(false);
  const { YES } = cbcElectiveSystem;
  const [form] = Form.useForm(); // Form instance
  const [current, setCurrent] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");

  const handleCbcChange = (e: RadioChangeEvent) => {
    setCbcSelected(e.target.value === YES);
  };
  const next = async () => {
    const values = await form.validateFields(); // Validate current step's form fields
    console.log("Current Step Values:", values);
    setCurrent(current + 1); // Move to next step if validation passes
  };

  const prev = () => {
    setCurrent(current - 1);
  };

  const handleFinish = async () => {
    const values = await form.validateFields();
    console.log("Form Values:", values);

    // Handle form submission logic here if needed
  };

  const handleSecondaryButtonClick = async () => {
    const values = await form.validateFields(); // Validate current step's form fields
    console.log("Current Step Values for draft:", values);
  };
  const handleRadioChange = (e: RadioChangeEvent) => {
    setSelectedOption(e.target.value);
  };

  return (
    <ProgramOnboard
      cbcSelected={cbcSelected}
      handleCbcChange={handleCbcChange}
      next={next}
      prev={prev}
      handleFinish={handleFinish}
      handleSecondaryButtonClick={handleSecondaryButtonClick}
      form={form}
      current={current}
      handleRadioChange={handleRadioChange}
      selectedOption={selectedOption}
    />
  );
};

export default ProgramInfoContainer;
