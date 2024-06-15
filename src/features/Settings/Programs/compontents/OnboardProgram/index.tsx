import React, { useState } from "react";
import { Button, message, Form } from "antd";
import CustomStepper from "@/shared/CustomStepper";
import ProgramInfoModal from "./ProgramInfoModal";
import BatchWiseInfoModal from "./BatchWiseInfoModal";
import ProgramStructureModal from "./ProgramStructureModal";
import QualificationModal from "./QualificationModal";
import translator from "@/i18n/translator";

const ProgramOnboard = () => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm(); // Form instance

  const steps = [
    {
      key: "1",
      label: "Program Info",
      content: <ProgramInfoModal form={form} />, // Pass form instance as prop
    },
    {
      key: "2",
      label: "Program Structure",
      content: <ProgramStructureModal form={form} />, // Pass form instance as prop
    },
    {
      key: "3",
      label: "Qualification Title(Degree)",
      content: <QualificationModal form={form} />, // Pass form instance as prop
    },
    {
      key: "4",
      label: "Batch-wise Info",
      content: <BatchWiseInfoModal form={form} />, // Pass form instance as prop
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
    form.submit();

    // Handle form submission logic here if needed
  };

  const handleSecondaryButtonClick = () => {
    message.success("Saved as draft!");
  };

  return (
    <>
      <CustomStepper steps={steps} current={current} next={next} prev={prev} />
      <Form form={form} onFinish={handleFinish} layout="vertical">
        <div style={{ marginTop: 24 }}>
          {/* {steps[current].content}  */}
          {/* Render current step content */}
        </div>
        <div style={{ marginTop: 24 }}>
          {current < steps.length - 1 && (
            <>
              <Button type="primary" onClick={next}>
                {translator("settings.program.button.continue")}
              </Button>
              <Button style={{ margin: "0 8px" }} onClick={handleSecondaryButtonClick}>
                {translator("settings.program.button.saveDraft")}
              </Button>
              <Button style={{ margin: "0 8px" }} onClick={prev}>
                {translator("settings.program.button.previous")}
              </Button>
            </>
          )}
          {current === steps.length - 1 && (
            <>
              <Button type="primary" htmlType="submit">
                {translator("settings.program.button.create")}
              </Button>
              <Button style={{ margin: "0 8px" }} onClick={handleSecondaryButtonClick}>
                {translator("settings.program.button.saveDraft")}
              </Button>
              <Button style={{ margin: "0 8px" }} onClick={prev}>
                {translator("settings.program.button.previous")}
              </Button>
            </>
          )}
        </div>
      </Form>
    </>
  );
};

export default ProgramOnboard;
