import React, { useContext } from "react";

import { AntdForm, AntdSelect } from "@/core/AntdWrappers";

import { yesOrNoSelectOptions } from "@/features/Settings/AcademicMasters/ProgramStructures/utils";
import { ICreateContext, IEditableCell } from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import {
  ACADEMIC_PATTERN_CONSTANTS,
  CLASS_DETAIL_FORM,
  NA,
  NO,
  SAME,
  TERM_WISE,
  YES,
} from "@/features/Settings/AcademicMasters/ProgramStructures/constants";

import translator from "@/i18n/translator";
import {
  CLASS_DURATIONS_CONSTANTS,
  CUSTOM_ACADEMIC_EXAM_PATTERN_CONSTANTS,
  FINAL_EXAM_CONDUCTIONS_CONSTANTS,
} from "@/features/Settings/constants";

const { FINAL_EXAM_APPLICABLE, FINAL_EXAM_CONDUCTIONS, CLASS_DURATION, NO_OF_ACADEMIC_TERMS } = CLASS_DETAIL_FORM;
const { ANNUAL, SEMESTER, TRIMESTER } = ACADEMIC_PATTERN_CONSTANTS;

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

  const finalExamApplicable = rowForm && AntdForm.useWatch(FINAL_EXAM_APPLICABLE, rowForm);
  const isFinalExamApplicable = dataIndex === FINAL_EXAM_APPLICABLE;
  const isFinalExamConductions = dataIndex === FINAL_EXAM_CONDUCTIONS;
  const isClassDuration = dataIndex === CLASS_DURATION;
  const noOfAcademicTerms = dataIndex === NO_OF_ACADEMIC_TERMS;
  const isAcademicTermDisabled =
    academicPattern === ANNUAL || academicPattern === SEMESTER || academicPattern === TRIMESTER;

  const isAcademicPatternAnnual = academicPattern === ANNUAL;
  const isAcademicExamPatternSame = academicAndExamPattern === SAME;
  const isClassDurationFixed = isClassDuration && isAcademicPatternAnnual;
  const noOfAcademicTermsFixed = noOfAcademicTerms && isAcademicTermDisabled;

  const isFieldDisabled =
    (isAcademicExamPatternSame && (isFinalExamApplicable || isFinalExamConductions)) ||
    isClassDurationFixed ||
    noOfAcademicTermsFixed;

  //To fetch static numberfor academic terms according to what academic pattern has been selected
  const fetchStaticAcademicTerm = () => {
    switch (academicPattern) {
      case ANNUAL:
        return 1;
      case SEMESTER:
        return 2;
      case TRIMESTER:
        return 3;
      default:
        return "";
    }
  };

  //Set Default values of cells
  const getInitialValue = () => {
    if (isFieldDisabled) {
      switch (dataIndex) {
        case CLASS_DURATION:
          return "1";
        case NO_OF_ACADEMIC_TERMS:
          return fetchStaticAcademicTerm();
        case FINAL_EXAM_APPLICABLE:
          return YES;
        case FINAL_EXAM_CONDUCTIONS:
          return TERM_WISE;
        default:
          return record[dataIndex];
      }
    } else {
      return record[dataIndex];
    }
  };

  //To save row data
  const handleOnChange = async (value: string) => {
    try {
      if (isFinalExamApplicable && value === NO) {
        rowForm.setFieldsValue({ FINAL_EXAM_CONDUCTIONS: NA });
        const values = await rowForm.validateFields();
        handleSave({ ...record, ...values });
      } else {
        rowForm.setFieldsValue({ [dataIndex]: value });

        const values = await rowForm.validateFields();
        handleSave({ ...record, ...values });
      }
    } catch (errInfo) {
      console.log("Save failed:", errInfo);
    }
  };

  // To Fetch respective select options for cells
  const getOptions = (dataIndex: string) => {
    switch (dataIndex) {
      case CLASS_DURATION:
        return selectOptions[CLASS_DURATIONS_CONSTANTS];
      case NO_OF_ACADEMIC_TERMS:
        return selectOptions[CUSTOM_ACADEMIC_EXAM_PATTERN_CONSTANTS];
      case FINAL_EXAM_APPLICABLE:
        return yesOrNoSelectOptions;
      case FINAL_EXAM_CONDUCTIONS:
        return selectOptions[FINAL_EXAM_CONDUCTIONS_CONSTANTS];
      default:
        return [];
    }
  };

  //Render cell compoennet
  if (finalExamApplicable === NO && isFinalExamConductions) {
    childNode = <span>{NA}</span>;
  } else if (editable) {
    // Clear the field when switching
    if (finalExamApplicable === YES && isFinalExamConductions) {
      rowForm.setFieldsValue({ [dataIndex]: undefined });
    }
    childNode = (
      <AntdForm.Item
        required
        key={`${record.uid}-${dataIndex}`}
        name={dataIndex}
        rules={[{ required: true, message: `${translator(title?.props?.value)} is required` }]}
        validateTrigger={["onChange"]}
        initialValue={getInitialValue()}
      >
        <AntdSelect
          disabled={isFieldDisabled}
          options={getOptions(dataIndex)}
          onChange={handleOnChange}
          placeholder={translator("settings.academicMasters.programStructure.selectOption")}
        />
      </AntdForm.Item>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

export default EditableCell;
