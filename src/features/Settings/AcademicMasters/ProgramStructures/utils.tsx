/* eslint-disable @typescript-eslint/no-explicit-any */
import { DELETE, EDIT } from "../../constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
// import ActionPopoverContainer from "./containers/ActionPopoverContainer";
import { IProgramStructure } from "./programStructure";
import { AntdSelect } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

export const programStructureActionList: Array<IAction> = [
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

export const classData: any = [
  {
    class: "First Year",
    classDuration: [
      { label: "1", value: "one" },
      { label: "1.5", value: "oneNHalf" },
    ],
    academicTerms: [
      { label: "Annual", value: "annual" },
      { label: "Semester", value: "semester" },
      { label: "Trimester", value: "trimester" },
      { label: "Custom", value: "custom" },
    ],
    finalExamApplicable: [
      { label: "Yes", value: "yes" },
      { label: "No", value: "no" },
    ],
    finalExamConduction: [
      { label: "Term-Wise", value: "termWise" },
      { label: "Class-Wise", value: "classWise" },
    ],
  },
  {
    class: "Second Year",
    classDuration: [
      { label: "1", value: "one" },
      { label: "1.5", value: "oneNHalf" },
    ],
    academicTerms: [
      { label: "Annual", value: "annual" },
      { label: "Semester", value: "semester" },
      { label: "Trimester", value: "trimester" },
      { label: "Custom", value: "custom" },
    ],
    finalExamApplicable: [
      { label: "Yes", value: "yes" },
      { label: "No", value: "no" },
    ],
    finalExamConduction: [
      { label: "Term-Wise", value: "termWise" },
      { label: "Class-Wise", value: "classWise" },
    ],
  },
  {
    class: "Third Year",
    classDuration: [
      { label: "1", value: "one" },
      { label: "1.5", value: "oneNHalf" },
    ],
    academicTerms: [
      { label: "Annual", value: "annual" },
      { label: "Semester", value: "semester" },
      { label: "Trimester", value: "trimester" },
      { label: "Custom", value: "custom" },
    ],
    finalExamApplicable: [
      { label: "Yes", value: "yes" },
      { label: "No", value: "no" },
    ],
    finalExamConduction: [
      { label: "Term-Wise", value: "termWise" },
      { label: "Class-Wise", value: "classWise" },
    ],
  },
  {
    class: "Fourth Year",
    classDuration: [
      { label: "1", value: "one" },
      { label: "1.5", value: "oneNHalf" },
    ],
    academicTerms: [
      { label: "Annual", value: "annual" },
      { label: "Semester", value: "semester" },
      { label: "Trimester", value: "trimester" },
      { label: "Custom", value: "custom" },
    ],
    finalExamApplicable: [
      { label: "Yes", value: "yes" },
      { label: "No", value: "no" },
    ],
    finalExamConduction: [
      { label: "Term-Wise", value: "termWise" },
      { label: "Class-Wise", value: "classWise" },
    ],
  },
  {
    class: "Fifth Year",
    classDuration: [
      { label: "1", value: "one" },
      { label: "1.5", value: "oneNHalf" },
    ],
    academicTerms: [
      { label: "Annual", value: "annual" },
      { label: "Semester", value: "semester" },
      { label: "Trimester", value: "trimester" },
      { label: "Custom", value: "custom" },
    ],
    finalExamApplicable: [
      { label: "Yes", value: "yes" },
      { label: "No", value: "no" },
    ],
    finalExamConduction: [
      { label: "Term-Wise", value: "termWise" },
      { label: "Class-Wise", value: "classWise" },
    ],
  },
  {
    class: "Sixth Year",
    classDuration: [
      { label: "1", value: "one" },
      { label: "1.5", value: "oneNHalf" },
    ],
    academicTerms: [
      { label: "Annual", value: "annual" },
      { label: "Semester", value: "semester" },
      { label: "Trimester", value: "trimester" },
      { label: "Custom", value: "custom" },
    ],
    finalExamApplicable: [
      { label: "Yes", value: "yes" },
      { label: "No", value: "no" },
    ],
    finalExamConduction: [
      { label: "Term-Wise", value: "termWise" },
      { label: "Class-Wise", value: "classWise" },
    ],
  },
];

export const classColumns = [
  {
    title: "Class",
    dataIndex: "class",
    key: "class",
  },
  {
    title: "Class Duration",
    dataIndex: "classDuration",
    key: "classDuration",
    render: (value: any) => {
      return <AntdSelect style={{ width: 150 }} defaultValue={value[0].value} options={value} />;
    },
    // editable: true,
    // render: (value: any) => {
    //   return <AntdSelect style={{ width: 150 }} defaultValue={value[0].value} options={value} />;
    // },
  },
  {
    title: "No. of Academic Terms",
    dataIndex: "academicTerms",
    key: "academicTerms",
    render: (value: any) => {
      return <AntdSelect style={{ width: 150 }} defaultValue={value[0].value} options={value} />;
    },
  },
  {
    title: "Final Exam Applicable",
    dataIndex: "finalExamApplicable",
    key: "finalExamApplicable",
    render: (value: any) => {
      return <AntdSelect style={{ width: 150 }} defaultValue={value[0].value} options={value} />;
    },
  },
  {
    title: "Final Exam Conduction",
    dataIndex: "finalExamConduction",
    key: "finalExamConduction",
    render: (value: any) => {
      return <AntdSelect style={{ width: 150 }} defaultValue={value[0].value} options={value} />;
    },
  },
];

const programColumns = () => [
  {
    title: translator("settings.academicMasters.programStructure.columns.programStructureName"),
    dataIndex: ["attributes", "name"],
    key: "programStructureName",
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
    render: (value: { attributes: IProgramStructure }) => (value ? translator("yes") : translator("no")),
  },
  {
    title: translator("settings.academicMasters.programStructure.columns.promotionalAlgorithmn"),
    dataIndex: ["attributes", "apply_promotion_algo"],
    key: "promotionalAlgorithm",
    render: (value: { attributes: IProgramStructure }) => (value ? translator("yes") : translator("no")),
  },
  {
    title: translator("settings.academicMasters.programStructure.columns.termTypes"),
    dataIndex: ["attributes", "term_type"],
    key: "termTypes",
  },
  //TODO: Will how to uncomment this once create and update features are ready to deploy
  // {
  //   title: translator("settings.academicMasters.programStructure.columns.action"),
  //   key: "action",
  //   render: (value: { attributes: IProgramStructure }) => <ActionPopoverContainer item={value.attributes} />,
  // },
];

export default programColumns;
