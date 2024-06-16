import React, { useState } from "react";
import { Form } from "antd";
import CustomStepper from "@/shared/CustomStepper";
import ProgramInfoModal from "./ProgramInfoModal";
import BatchWiseInfoModal from "./BatchWiseInfoModal";
import ProgramStructureModal from "./ProgramStructureModal";
import QualificationModal from "./QualificationModal";
import translator from "@/i18n/translator";
import { AntdButton } from "@/core/AntdWrappers";
import { IProgramOnboard } from "../../program";

const ProgramOnboard: React.FC<IProgramOnboard> = ({ cbcSelected, handleCbcChange }) => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm(); // Form instance
  console.log("cbcSelectedcontainer ProgramOnboard- >>>", cbcSelected);

  const steps = [
    {
      key: "1",
      label: translator("settings.program.stepper.label.ProgramInfo"),
      content: <ProgramInfoModal form={form} cbcSelected={cbcSelected} handleCbcChange={handleCbcChange} />,
    },
    {
      key: "2",
      label: translator("settings.program.stepper.label.ProgramStructure"),
      content: <ProgramStructureModal form={form} />,
    },
    {
      key: "3",
      label: translator("settings.program.stepper.label.QualificationTitle"),
      content: <QualificationModal form={form} />,
    },
    {
      key: "4",
      label: translator("settings.program.stepper.label.BatchWiseInfo"),
      content: <BatchWiseInfoModal form={form} />,
    },
  ];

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

  return (
    <>
      <CustomStepper steps={steps} current={current} next={next} prev={prev} />
      <Form form={form} onFinish={handleFinish} layout="vertical">
        <div style={{ marginTop: 24 }}>
          {current < steps.length - 1 && (
            <>
              <AntdButton type="primary" onClick={next}>
                {translator("settings.program.button.saveNext")}
              </AntdButton>
              <AntdButton style={{ margin: "0 8px" }} onClick={handleSecondaryButtonClick}>
                {translator("settings.program.button.saveDraft")}
              </AntdButton>
              <AntdButton style={{ margin: "0 8px" }} onClick={prev}>
                {translator("settings.program.button.previous")}
              </AntdButton>
            </>
          )}
          {current === steps.length - 1 && (
            <>
              <AntdButton type="primary" htmlType="submit">
                {translator("settings.program.button.create")}
              </AntdButton>
              <AntdButton htmlType="submit" style={{ margin: "0 8px" }}>
                {translator("settings.program.button.saveDraft")}
              </AntdButton>
              <AntdButton style={{ margin: "0 8px" }} onClick={prev}>
                {translator("settings.program.button.previous")}
              </AntdButton>
            </>
          )}
        </div>
      </Form>
    </>
  );
};

export default ProgramOnboard;
