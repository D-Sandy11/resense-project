/* eslint-disable @typescript-eslint/no-explicit-any */
import { CaretDownOutlined } from "@/core/AntdIconsWrappers";
import { Button, Dropdown, Input, Menu } from "antd";
import React, { useRef, useState } from "react";

interface IPlaceholderInput {
  placeholders: any;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
}

export const PlaceholderInput: React.FC<IPlaceholderInput> = ({ placeholders, value = "", onChange, onBlur }) => {
  const [inputValue, setInputValue] = useState(value);
  const inputRef = useRef<any>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  const handleInputBlur = () => {
    if (onBlur) {
      onBlur();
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
      {placeholders?.map((placeholder: any) => (
        <Menu.Item key={placeholder.value} onClick={() => insertPlaceholder(placeholder.value)}>
          {placeholder.label}
        </Menu.Item>
      ))}
    </Menu>
  );

  return (
    <>
      <Input ref={inputRef} value={inputValue} onChange={handleInputChange} onBlur={handleInputBlur} />
      <Dropdown overlay={menu} trigger={["click"]}>
        <Button type="text">
          Insert Placeholder <CaretDownOutlined />
        </Button>
      </Dropdown>
    </>
  );
};
