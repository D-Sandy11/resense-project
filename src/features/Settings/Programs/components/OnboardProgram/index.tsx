import React from "react";
import { Form } from "antd";
import CustomStepper from "@/shared/CustomStepper";
import ProgramInfoModal from "./ProgramInfoModal";
import BatchWiseInfoModal from "./BatchWiseInfoModal";
import ProgramStructureModal from "./ProgramStructureModal";
import QualificationModal from "./QualificationModal";
import translator from "@/i18n/translator";
import { AntdButton } from "@/core/AntdWrappers";
import { IProgramOnboard } from "@/features/Settings/Programs/program";

const ProgramOnboard: React.FC<IProgramOnboard> = ({
  cbcSelected,
  handleCbcChange,
  next,
  prev,
  handleFinish,
  handleSecondaryButtonClick,
  form,
  current,
  handleRadioChange,
  selectedOption,
}) => {
  const steps = [
    {
      key: "1",
      label: translator("settings.program.stepper.label.ProgramInfo"),
      content: (
        <ProgramInfoModal
          form={form}
          cbcSelected={cbcSelected}
          handleCbcChange={handleCbcChange}
          handleFinish={handleFinish}
          handleRadioChange={handleRadioChange}
          selectedOption={selectedOption}
        />
      ),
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
              {/* <AntdButton style={{ margin: "0 8px" }} onClick={prev}>
                {translator("settings.program.button.previous")}
              </AntdButton> */}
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
              {/* <AntdButton style={{ margin: "0 8px" }} onClick={prev}>
                {translator("settings.program.button.previous")}
              </AntdButton> */}
            </>
          )}
        </div>
      </Form>
    </>
  );
};

export default ProgramOnboard;
