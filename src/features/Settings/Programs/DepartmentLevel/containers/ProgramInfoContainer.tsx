import { useState } from "react";
import ProgramOnboard from "@/features/Settings/Programs/DepartmentLevel/components/OnboardProgram/index";
import { Form, RadioChangeEvent } from "antd";
import { cbcElectiveSystem } from "@/features/Settings/Programs/utils";
import { alphaNumeric } from "@/utils/constants/validateConstant";

const ProgramInfoContainer = () => {
  const [cbcSelected, setCbcSelected] = useState(false);
  const { YES } = cbcElectiveSystem;
  const [form] = Form.useForm(); // Form instance
  const [current, setCurrent] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [inputValue, setInputValue] = useState("");

  const handleCbcChange = (e: RadioChangeEvent) => {
    setCbcSelected(e.target.value === YES);
  };
  const next = async () => {
    const values = await form.validateFields();
    console.log("Current Step Values:", values);
    setCurrent(current + 1);
  };

  const prev = () => {
    setCurrent(current - 1);
  };

  const handleFinish = async () => {
    const values = await form.validateFields();
    console.log("Form Values:", values);
  };

  const handleSecondaryButtonClick = async () => {
    const values = await form.validateFields();
    console.log("Current Step Values for draft:", values);
  };
  const handleRadioChange = (e: RadioChangeEvent) => {
    setSelectedOption(e.target.value);
  };

  //alphanumeric
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(alphaNumeric, "");
    setInputValue(value);
  };
  //numric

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
      handleInputChange={handleInputChange}
      inputValue={inputValue}
    />
  );
};

export default ProgramInfoContainer;
