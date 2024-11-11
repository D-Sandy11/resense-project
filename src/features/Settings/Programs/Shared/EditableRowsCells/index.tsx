/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { createContext, useContext, useState, ReactNode } from "react";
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
  validationRules?: { required: boolean; message: string }[];
  isViewMode: any;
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
  validationRules = [],
  isViewMode,
  ...restProps
}) => {
  const [editing, setEditing] = useState(true);
  const form = useContext(EditableContext)!;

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
      <AntdForm.Item style={{ margin: 0 }} name={dataIndex} rules={validationRules} initialValue={record[dataIndex]}>
        {inputType === "text" && <AntdInput onPressEnter={save} onBlur={save} />}
        {inputType === "number" && <AntdInputNumber min={0} precision={2} onPressEnter={save} onBlur={save} />}
        {inputType === "select" && <Select onBlur={save} options={selectOptions} />}
        {inputType === "selectWithOnChangeLogic" && (
          <Select onBlur={save} options={selectOptions} onChange={(value) => onSelectChange(value)} />
        )}
        {inputType === "multiselect" && (
          <Select
            mode="multiple"
            onBlur={save}
            onChange={(value) => form.setFieldsValue({ [dataIndex]: value })}
            options={selectOptions}
          />
        )}
        {inputType === "placeholder" && (
          <PlaceholderInput
            placeholders={placeholderOptions}
            onChange={(value) => form.setFieldsValue({ [dataIndex]: value })}
            onBlur={save}
          />
        )}
      </AntdForm.Item>
    ) : (
      <div className="editable-cell-value-wrap" onClick={toggleEdit} style={{ textAlign: "center" }}>
        {children}
      </div>
    );
  } else {
    if (isViewMode == true) {
      childNode = <span>{(childNode as (string | number | null)[]).flat().filter(Boolean).join(", ")}</span>;
    }
  }

  return (
    <td {...restProps} style={{ verticalAlign: editable ? "" : "middle" }}>
      {childNode}
    </td>
  );
};
