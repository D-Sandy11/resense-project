/* eslint-disable @typescript-eslint/no-explicit-any */
import { DELETE, EDIT } from "../../constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import ActionPopoverContainer from "./containers/ActionPopoverContainer";
import { IProgramStructure } from "./programStructure";
import { AntdSelect } from "@/core/AntdWrappers";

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

export const programData = [
  {
    attributes: {
      faculty: "Engineering",
      program_duration: "4 years",
      no_of_classes: 40,
      academic_pattern: "Semester",
      academic_exam_pattern: "Continuous Assessment",
      additional_mandatory_internship: "6 months",
      promotional_algorithm: "GPA Based",
      term_types: "Fall, Spring",
    },
  },
  {
    attributes: {
      faculty: "Business Administration",
      program_duration: "3 years",
      no_of_classes: 30,
      academic_pattern: "Trimester",
      academic_exam_pattern: "Final Exam",
      additional_mandatory_internship: "3 months",
      promotional_algorithm: "Credit Based",
      term_types: "Fall, Winter, Spring",
    },
  },
];

const programColumns = [
  {
    title: "Faculties of study",
    dataIndex: ["attributes", "faculty"],
    key: "facultyOfStudy",
  },
  {
    title: "Program duration",
    dataIndex: ["attributes", "program_duration"],
    key: "programDuration",
  },
  {
    title: "No. of Classes",
    dataIndex: ["attributes", "no_of_classes"],
    key: "noOfClasses",
  },
  {
    title: "Academic Pattern",
    dataIndex: ["attributes", "academic_pattern"],
    key: "academicPattern",
  },
  {
    title: "Academic & Exam Pattern",
    dataIndex: ["attributes", "academic_exam_pattern"],
    key: "academicAndExamPattern",
  },
  {
    title: "Additional Mandatory Internship",
    dataIndex: ["attributes", "additional_mandatory_internship"],
    key: "additionalMandatoryinternship",
  },
  {
    title: "Promotional Algorithm",
    dataIndex: ["attributes", "promotional_algorithm"],
    key: "promotionalAlgorithm",
  },
  {
    title: "Term Type(s)",
    dataIndex: ["attributes", "term_types"],
    key: "termTypes",
  },
  {
    title: "Action",
    key: "action",
    render: (value: { attributes: IProgramStructure }) => <ActionPopoverContainer item={value.attributes} />,
  },
];

export default programColumns;
