/* eslint-disable @typescript-eslint/no-explicit-any */
import { DownloadOutlined } from "@/core/AntdIconsWrappers";
import { Button, Dropdown, Input, Menu } from "antd";
import { useRef, useState } from "react";

interface Placeholder {
  label: string;
  value: string;
}

interface PlaceholderInputProps {
  placeholders: Placeholder[];
  value?: string;
  onChange?: (value: string) => void;
}

export const PlaceholderInput: React.FC<PlaceholderInputProps> = ({ placeholders, value = "", onChange }) => {
  const [inputValue, setInputValue] = useState(value);
  const inputRef = useRef<Input>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  const insertPlaceholder = (placeholderValue: string) => {
    if (inputRef.current) {
      const cursorPosition = inputRef.current.input.selectionStart || 0;
      const newValue = inputValue.slice(0, cursorPosition) + placeholderValue + inputValue.slice(cursorPosition);
      setInputValue(newValue);

      if (onChange) {
        onChange(newValue);
      }

      setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.input.setSelectionRange(
          cursorPosition + placeholderValue.length,
          cursorPosition + placeholderValue.length,
        );
      }, 0);
    }
  };

  const menu = (
    <Menu>
      {placeholders.map((placeholder) => (
        <Menu.Item key={placeholder.value} onClick={() => insertPlaceholder(placeholder.value)}>
          {placeholder.label}
        </Menu.Item>
      ))}
    </Menu>
  );

  return (
    <>
      <Input ref={inputRef} value={inputValue} onChange={handleInputChange} />
      <Dropdown overlay={menu} trigger={["click"]}>
        <Button type="text">
          Insert Placeholder <DownloadOutlined />
        </Button>
      </Dropdown>
    </>
  );
};
