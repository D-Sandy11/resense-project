/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Select } from "antd";
import { AntdForm, AntdInput, AntdInputNumber } from "@/core/AntdWrappers";
import type { FormInstance } from "antd/es/form";
import { PlaceholderInput } from "@/shared/PlaceholderInput";

interface EditableRowProps {
  index: number;
}

const EditableContext = createContext<FormInstance<any> | null>(null);

export const EditableRow: React.FC<EditableRowProps> = ({ index, ...props }) => {
  const [form] = AntdForm.useForm();
  return (
    <AntdForm form={form} component={false}>
      <EditableContext.Provider value={form}>
        <tr {...props} />
      </EditableContext.Provider>
    </AntdForm>
  );
};

interface EditableCellProps {
  title: ReactNode;
  editable: boolean;
  children: ReactNode;
  dataIndex: string;
  record: any;
  handleSave: (record: any) => void;
  inputType?: "text" | "number" | "select" | "multiselect" | "placeholder" | "selectWithOnChangeLogic";
  selectOptions?: Array<{ label: string; value: string | number }>;
  placeholderOptions?: string[];
  onSelectChange: any;
}

export const EditableCell: React.FC<EditableCellProps> = ({
  title,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  inputType = "text",
  selectOptions = [],
  placeholderOptions = [],
  onSelectChange,
  ...restProps
}) => {
  const [editing, setEditing] = useState(true);
  const inputRef = React.useRef<AntdInput | AntdInputNumber | Select | PlaceholderInput>(null);
  const form = useContext(EditableContext)!;

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
    }
  }, [editing]);

  const toggleEdit = () => {
    setEditing(!editing);
    form.setFieldsValue({ [dataIndex]: record[dataIndex] });
  };

  const save = async () => {
    try {
      const values = await form.validateFields();
      handleSave({ ...record, ...values });
    } catch (errInfo) {
      console.log("Save failed:", errInfo);
    }
  };

  let childNode = children;

  if (editable) {
    childNode = editing ? (
      <AntdForm.Item
        style={{ margin: 0 }}
        name={dataIndex}
        rules={[
          {
            required: true,
            message: `${title} is required.`,
          },
        ]}
      >
        {inputType === "text" && <AntdInput ref={inputRef} onPressEnter={save} onBlur={save} />}
        {inputType === "number" && <AntdInputNumber ref={inputRef} onPressEnter={save} onBlur={save} />}
        {inputType === "select" && <Select ref={inputRef} onBlur={save} options={selectOptions} />}
        {inputType === "selectWithOnChangeLogic" && (
          <Select ref={inputRef} onBlur={save} options={selectOptions} onChange={(value) => onSelectChange(value)} />
        )}
        {inputType === "multiselect" && (
          <Select
            ref={inputRef}
            mode="multiple"
            onBlur={save}
            onChange={(value) => form.setFieldsValue({ [dataIndex]: value })}
            options={selectOptions}
          />
        )}
        {inputType === "placeholder" && (
          <PlaceholderInput
            ref={inputRef as React.RefObject<PlaceholderInput>}
            placeholders={placeholderOptions}
            onChange={(value) => form.setFieldsValue({ [dataIndex]: value })}
          />
        )}
      </AntdForm.Item>
    ) : (
      <div className="editable-cell-value-wrap" onClick={toggleEdit}>
        {children}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};
