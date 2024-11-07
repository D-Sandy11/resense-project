import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import ActionPopoverContainer from "@/features/Settings/AcademicMasters/ProgramStructures/containers/ActionPopoverContainer";

import {
  IClassColumns,
  IClassDetailData,
  IProgramColumns,
  IProgramStructure,
  ITermTypeData,
} from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import translator from "@/i18n/translator";

import { DELETE, EDIT, EDIT_TERM, SET, VIEW } from "@/features/Settings/constants";
import { NO, ODD, VIEW_SPACE, YES } from "@/features/Settings/AcademicMasters/ProgramStructures/constants";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";
import { MouseEventHandler } from "react";
import { AntdButton, AntdFlex, AntdTag, AntdTooltip } from "@/core/AntdWrappers";
import { DELETE_BUTTON } from "@/assets/all-svg";

import { themeConfig } from "@/ThemeConfig";

//Initial values of update Form
export const updatedInitialValues = (programStructureData: IProgramStructure | undefined) => ({
  name: programStructureData?.name,
  duration: programStructureData?.duration,
  no_of_classes: programStructureData?.no_of_classes,
  academic_pattern: programStructureData?.academic_pattern,
  academic_exam_pattern: programStructureData?.academic_exam_pattern,
  additional_internship_required: programStructureData?.additional_internship_required,
  additional_internship_duration: programStructureData?.additional_internship_duration,
  apply_promotion_algo: programStructureData?.apply_promotion_algo,
  internship_no_of_credits: programStructureData?.internship_no_of_credits,
  class_details: programStructureData?.ae_pattern,
});

//Initial values of create Form
export const initialValues: IProgramStructure = {
  name: "",
  duration: "",
  no_of_classes: "",
  academic_pattern: "",
  academic_exam_pattern: "",
  additional_internship_required: "",
  additional_internship_duration: "",
  apply_promotion_algo: "",
  internship_no_of_credits: "",
  class_details: [],
};

//Validate Class details
export const validateClassDetails = (_: unknown, value: IClassDetailData[]) => {
  return new Promise<void>((resolve, reject) => {
    if (!value || !Array.isArray(value)) {
      return reject(new Error("Class details must be an array."));
    }

    const isEveryItemFilled = value.every((item) => item && Object.values(item).every(Boolean));

    if (isEveryItemFilled) {
      return resolve();
    }

    return reject(new Error("All class details must be filled."));
  });
};

export const programStructureActionList = (ayWisePlacement: string | undefined) => {
  const actions = [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: "settings.academicMasters.programStructure.editTitle",
    },
    {
      key: DELETE,
      value: "modal.delete",
      modalTitle: "settings.academicMasters.programStructure.deleteTitle",
    },
  ];

  if (ayWisePlacement === YES) {
    actions.push(
      {
        key: EDIT_TERM,
        value: "modal.editAywisePlacement",
        modalTitle: "settings.academicMasters.programStructure.editTermTitle",
      },
      {
        key: VIEW,
        value: "modal.viewAywisePlacement",
        modalTitle: "settings.academicMasters.programStructure.viewTitle",
      },
    );
  } else if (ayWisePlacement === NO) {
    actions.push({
      key: SET,
      value: "modal.setAywisePlacement",
      modalTitle: "settings.academicMasters.programStructure.setTitle",
    });
  } else if (ayWisePlacement === VIEW_SPACE) {
    actions.push({
      key: VIEW,
      value: "modal.viewAywisePlacement",
      modalTitle: "settings.academicMasters.programStructure.viewTitle",
    });
  }

  return actions;
};

//Select options of yes/no select fields
export const yesOrNoSelectOptions = [
  { value: YES, label: "Yes" },
  { value: NO, label: "No" },
];

//No of classes config objects
const classYears = () => [
  { key: 1, value: translator("settings.academicMasters.programStructure.classYears.firstYear") },
  { key: 2, value: translator("settings.academicMasters.programStructure.classYears.secondYear") },
  { key: 3, value: translator("settings.academicMasters.programStructure.classYears.thirdYear") },
  { key: 4, value: translator("settings.academicMasters.programStructure.classYears.fourthYear") },
  { key: 5, value: translator("settings.academicMasters.programStructure.classYears.fifthYear") },
  { key: 6, value: translator("settings.academicMasters.programStructure.classYears.sixthYear") },
];

//Creating data source for class details table
export const classData = (
  selectedNumberOfClasses: number,
  existingData: IClassDetailData[] = [],
): IClassDetailData[] => {
  const generateClassData = classYears()
    .slice(0, selectedNumberOfClasses)
    .map((ele) => {
      const existingClass: IClassDetailData = existingData.find((item: IClassDetailData) => item.key === ele.key)!;

      return {
        key: existingClass ? existingClass.key : ele.key,
        uid: existingClass ? existingClass.uid : ele.key,
        class_name: ele.value,
        class_duration: existingClass ? existingClass.class_duration : undefined,
        no_of_academic_terms: existingClass ? existingClass.no_of_academic_terms : undefined,
        final_exam_applicable: existingClass ? existingClass.final_exam_applicable : undefined,
        final_exam_conduction: existingClass ? existingClass.final_exam_conduction : undefined,
      };
    });

  return generateClassData;
};

//Class details columns config array
export const classColumns = (): IClassColumns[] => [
  {
    title: <CustomAsteriskMark value={"settings.academicMasters.programStructure.classColumns.class"} />,
    dataIndex: "class_name",
    key: "class_name",
    width: "20%",
  },
  {
    title: <CustomAsteriskMark value={"settings.academicMasters.programStructure.classColumns.classDuration"} />,
    dataIndex: "class_duration",
    key: "class_duration",
    editable: true,
    width: "20%",
  },
  {
    title: <CustomAsteriskMark value={"settings.academicMasters.programStructure.classColumns.noOfAcademicTerms"} />,
    dataIndex: "no_of_academic_terms",
    key: "no_of_academic_terms",
    editable: true,
    width: "20%",
  },
  {
    title: <CustomAsteriskMark value={"settings.academicMasters.programStructure.classColumns.finalExamApplicable"} />,
    dataIndex: "final_exam_applicable",
    key: "final_exam_applicable",
    editable: true,
    width: "20%",
  },
  {
    title: <CustomAsteriskMark value={"settings.academicMasters.programStructure.classColumns.finalExamConduction"} />,
    dataIndex: "final_exam_conduction",
    key: "final_exam_conduction",
    editable: true,
    width: "20%",
  },
];

//Term Types table
export const termTypesData = [
  {
    term_item: "Regular",
  },
  {
    term_item: "Odd",
  },
];

//Term Types table
export const termTypesColumns = (handleOnDeleteTermType: MouseEventHandler<HTMLSpanElement> | undefined) => [
  {
    title: (
      <AntdFlex gap={10}>
        <CustomAsteriskMark value={"settings.academicMasters.programStructure.termType"} />
        <AntdTooltip placement="right" title={translator("settings.academicMasters.programStructure.termTypeTooltip")}>
          <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
        </AntdTooltip>
      </AntdFlex>
    ),
    dataIndex: "term_item",
    key: "term_item",
  },
  {
    render: (value: { term_item: string }) => {
      return (
        value.term_item === ODD && (
          <AntdButton
            style={{ backgroundColor: "transparent", borderColor: "transparent" }}
            onClick={handleOnDeleteTermType}
          >
            <DELETE_BUTTON />
          </AntdButton>
        )
      );
    },
  },
];

//Program structure list columns array
const programColumns = (): IProgramColumns[] => [
  {
    title: translator("settings.academicMasters.programStructure.columns.programStructureName"),
    dataIndex: ["attributes", "name"],
    key: "programStructureName",
  },
  {
    title: translator("settings.academicMasters.programStructure.columns.ayWisePlacementOfTerms"),
    dataIndex: ["attributes", "ay_wise_placement_of_terms"],
    key: "ayWisePlacementOfTerms",
    render: (value: string) => (value === YES ? translator("yes") : value === NO ? translator("no") : "-"),
  },
  {
    title: translator("settings.academicMasters.programStructure.columns.programDuration"),
    dataIndex: ["attributes", "duration"],
    key: "programDuration",
  },
  {
    title: translator("settings.academicMasters.programStructure.columns.noOfClasses"),
    dataIndex: ["attributes", "no_of_classes"],
    key: "noOfClasses",
  },
  {
    title: translator("settings.academicMasters.programStructure.columns.academicPattern"),
    dataIndex: ["attributes", "academic_pattern"],
    key: "academicPattern",
  },
  {
    title: translator("settings.academicMasters.programStructure.columns.academicAndExamPattern"),
    dataIndex: ["attributes", "academic_exam_pattern"],
    key: "academicAndExamPattern",
  },
  {
    title: translator("settings.academicMasters.programStructure.columns.additionalMandatoryInternship"),
    dataIndex: ["attributes", "additional_internship_required"],
    key: "additionalMandatoryinternship",
    render: (value: string) => (value === YES ? translator("yes") : translator("no")),
  },
  {
    title: translator("settings.academicMasters.programStructure.columns.promotionalAlgorithmn"),
    dataIndex: ["attributes", "apply_promotion_algo"],
    key: "promotionalAlgorithm",
    render: (value: string) => (value === YES ? translator("yes") : translator("no")),
  },
  {
    title: translator("settings.academicMasters.programStructure.columns.termTypes"),
    dataIndex: ["attributes", "term_type"],
    key: "termTypes",
    render: (value: ITermTypeData[]) => (
      <AntdFlex wrap gap="small">
        {value?.map((termItem, index) => (
          <AntdTag key={index} className="m-0">
            {termItem.term_item}
          </AntdTag>
        ))}
      </AntdFlex>
    ),
  },
  {
    title: translator("settings.academicMasters.programStructure.columns.action"),
    key: "action",
    fixed: "right",
    render: (value: { attributes: IProgramStructure }) => <ActionPopoverContainer item={value.attributes} />,
  },
];

export default programColumns;

// Function to convert numbers to Roman numerals
export const toRoman = (num: number): string => {
  const romanNumerals = [
    { value: 1000, numeral: "M" },
    { value: 900, numeral: "CM" },
    { value: 500, numeral: "D" },
    { value: 400, numeral: "CD" },
    { value: 100, numeral: "C" },
    { value: 90, numeral: "XC" },
    { value: 50, numeral: "L" },
    { value: 40, numeral: "XL" },
    { value: 10, numeral: "X" },
    { value: 9, numeral: "IX" },
    { value: 8, numeral: "VIII" },
    { value: 7, numeral: "VII" },
    { value: 6, numeral: "VI" },
    { value: 5, numeral: "V" },
    { value: 4, numeral: "IV" },
    { value: 3, numeral: "III" },
    { value: 2, numeral: "II" },
    { value: 1, numeral: "I" },
  ];

  let result = "";
  for (const { value, numeral } of romanNumerals) {
    while (num >= value) {
      result += numeral;
      num -= value;
    }
  }
  return result;
};
