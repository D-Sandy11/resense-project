import React from "react";
import { Steps, theme } from "antd";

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

const CustomStepper: React.FC<IStepComponentProps> = ({ steps, current }) => {
  const { token } = theme.useToken();

  const items = steps.map((item) => ({ key: item.key, title: item.label }));

  const contentStyle: React.CSSProperties = {
    padding: "24px",
    textAlign: "center",
    color: token.colorTextTertiary,
    backgroundColor: token.colorFillAlter,
    borderRadius: token.borderRadiusLG,
    border: `1px dashed ${token.colorBorder}`,
    marginTop: 16,
  };

  return (
    <>
      <Steps current={current} items={items} />
      <div style={contentStyle}>{steps[current].content}</div>
    </>
  );
};

export default CustomStepper;
