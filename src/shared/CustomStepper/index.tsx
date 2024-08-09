import React from "react";
import { Steps } from "antd";
import { LeftOutlined } from "@ant-design/icons";

interface IStepItem {
  key: string;
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
}

interface IStepComponentProps {
  steps: IStepItem[];
  current: number;
  next: () => void;
  prev: () => void;
}

const CustomStepper: React.FC<IStepComponentProps> = ({ steps, current, prev }) => {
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
  const iconStyle: React.CSSProperties = {
    cursor: "pointer",
    marginRight: 16,
  };
  const stepsStyle: React.CSSProperties = {
    flex: 1,
  };

  return (
    <>
      <div style={headerStyle}>
        {current > 0 && <LeftOutlined style={iconStyle} onClick={prev} />}

        <div style={stepsStyle}>
          <Steps size="small" current={current} items={items} />
        </div>
      </div>
      <div style={contentStyle}>{steps[current].content}</div>
    </>
  );
};

export default CustomStepper;
