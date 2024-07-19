import React, { useContext, useEffect } from "react";

import { AntdForm, AntdSelect } from "@/core/AntdWrappers";

import { yesOrNoSelectOptions } from "@/features/Settings/AcademicMasters/ProgramStructures/utils";
import { ICreateContext, IEditableCell } from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import { NO, YES } from "@/features/Settings/AcademicMasters/ProgramStructures/constants";

import translator from "@/i18n/translator";

export const EditableContext = React.createContext<ICreateContext>(null);

const EditableCell: React.FC<React.PropsWithChildren<IEditableCell>> = ({
  title,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  selectOptions,
  academicAndExamPattern,
  academicPattern,
  ...restProps
}) => {
  const rowForm = useContext(EditableContext)!;

  let childNode = children;

  const finalExamApplicable = AntdForm.useWatch("final_exam_applicable", rowForm);
  const isFinalExamApplicable = dataIndex === "final_exam_applicable";
  const isFinalExamConductions = dataIndex === "final_exam_conduction";
  const isAcademicPatternAnnual = academicPattern === "a_annual";
  const isAcademicExamPatternSame = academicAndExamPattern === "same";
  const isFieldDisabled = isAcademicExamPatternSame && (isFinalExamApplicable || isFinalExamConductions);

  //Set Default values of cells
  const getInitialValue = () => {
    if (isFieldDisabled) {
      if (isFinalExamApplicable) {
        return YES;
      }
      if (isFinalExamConductions) {
        return "term_wise";
      }
    } else {
      return record[dataIndex];
    }
  };

  //To save row data
  const save = async () => {
    try {
      const values = await rowForm.validateFields();
      rowForm.setFieldsValue({ [dataIndex]: record[dataIndex] });

      handleSave({ ...record, ...values });
    } catch (errInfo) {
      console.log("Save failed:", errInfo);
    }
  };

  // To Fetch respective select options for cells
  const getOptions = (dataIndex: string) => {
    switch (dataIndex) {
      case "class_duration": {
        const classDurationOptions = selectOptions["class_durations"];
        return isAcademicPatternAnnual ? classDurationOptions?.slice(0, -1) : classDurationOptions;
      }
      case "no_of_academic_terms":
        return selectOptions["academic_patterns"];
      case "final_exam_applicable":
        return yesOrNoSelectOptions;
      case "final_exam_conduction":
        return selectOptions["final_exam_conductions"];
      default:
        return [];
    }
  };

  // UseEffect to set the field value to "NA" when finalExamApplicable is "no"
  useEffect(() => {
    if (finalExamApplicable === NO && isFinalExamConductions) {
      rowForm.setFieldsValue({ [dataIndex]: "NA" });
    }
  }, [finalExamApplicable, isFinalExamConductions, dataIndex, rowForm]);

  //Render cell compoennet
  if (finalExamApplicable === NO && isFinalExamConductions) {
    childNode = <span>NA</span>;
  } else if (editable) {
    childNode = (
      <AntdForm.Item
        required
        key={dataIndex}
        name={dataIndex}
        rules={[{ required: true, message: `${translator(title?.props?.value)} is required` }]}
        validateTrigger={["onChange"]}
        initialValue={getInitialValue()}
      >
        <AntdSelect disabled={isFieldDisabled} options={getOptions(dataIndex)} onSelect={save} />
      </AntdForm.Item>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

export default EditableCell;
