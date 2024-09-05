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
}

const CustomStepper: React.FC<ICustomStepper> = ({ steps, current }) => {
  const items = steps.map((item) => ({ key: item.key, title: item.label }));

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
          <Steps size="small" current={current} items={items} />
        </div>
      </div>
      <div style={contentStyle}>{steps[current].content}</div>
    </>
  );
};

export default CustomStepper;
