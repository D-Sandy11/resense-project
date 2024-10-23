import React from "react";
import { Steps } from "antd";

export interface IStepItem {
  key: string;
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
  isViewMode?: boolean;
  uid?: string | undefined;
}

export interface ICustomStepper {
  steps: IStepItem[];
  current: number;
  onStepChange: (currentStep: number) => void;
  className?: string;
}

const CustomStepper: React.FC<ICustomStepper> = ({ steps, current, onStepChange, className }) => {
  const items = steps.map((item, index) => ({
    key: item.key,
    title: item.label,
    disabled: index > current,
  }));

  const headerStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    marginBottom: 16,
  };
  const contentStyle: React.CSSProperties = {
    padding: "24px",
    marginTop: 16,
  };

  const stepsStyle: React.CSSProperties = {
    flex: 1,
  };

  return (
    <>
      <div style={headerStyle}>
        <div style={stepsStyle}>
          <Steps
            size="small"
            style={{ boxShadow: "0px 4px 2px 0px #5A5A5A1F", paddingBottom: "10px" }}
            className={className}
            current={current}
            items={items}
            onChange={(step) => {
              if (step <= current) {
                onStepChange(step); // Allow only previous steps to be clicked
              }
            }}
          />
        </div>
      </div>
      <div className="ovf-y" style={contentStyle}>
        {steps[current].content}
      </div>
    </>
  );
};

export default CustomStepper;
