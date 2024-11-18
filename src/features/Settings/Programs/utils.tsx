/* eslint-disable @typescript-eslint/no-explicit-any */
// import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import ActionPopoverContainer from "./Shared/containers/ActionPopoverContainer";
import { DELETE, EDIT, CLOSE_PROGRAM, EDIT_CLOSE_PROGRAM } from "../constants";
import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import { FORM_KEYS, PROGRAM_STATUS } from "./constants";
import ProgramsListContainer from "./ProgramsListContainer";
//import getColumnSearchProps from "@/utils/helpers/columnHelper";
import translator from "@/i18n/translator";
import ProgramInfoContainer from "./DepartmentLevel/containers/ProgramInfoContainer";
import ProgramStructureContainer from "./Shared/containers/ProgramStructureContainer";
import QualificationContainer from "./Shared/containers/QualificationContainer";
import BatchWiseInfoContainer from "@/features/Settings/Programs/Shared/containers/BatchWiseInfoContainer";

import { IColumnConfig, IDeptProgramColumns, IProgramAttributes, IProgramList } from "./program";
import { ISelectOption } from "../settings";
import { IStepItem } from "@/shared/CustomStepper";
import { modifyArray } from "@/utils/mapKeyWithLabels";
import InstituteProgramInfoContainer from "./InstituteLevel/containers/InstituteProgramInfoContainer";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const { ACTIVE_PROGRAMS, DRAFT_PROGRAMS, CLOSED_PROGRAMS } = SETTINGS_ROUTES;

const {
  PROGRAM_NAME,
  PROGRAM_TYPE,
  EDUCATION_LEVEL,
  DEPARTMENT,
  COMMENCEMENT_YEAR,
  BLUNODE_PROGRAM_CODE,
  CLOSURE_YEAR,
  EDUCATIONAL_UNIT,
  MAP_TO_PARENT_PROGRAM,
  FACULTY_OF_STUDY,
  SUB_FACULTY_OF_STUDY,
  INSTITUTE_PROGRAM_CODE,
  IS_BLUNODE_PROGRAM_CODE,
  FY_ACADEMICS_APPLICABLE,
  BRANCH_TRANSFER_APPLICABLE,
  LABEL_STUDENYT_ENROLL_NO,
  CBCS_OR_ELECTIVE_COURSE,
  YEAR_OF_IMPLEMENTATION,
  DOCUMENT,
  PROGRAM_STRUCTURE,
  TERM_DISPLAY_PREFERENCE,
  HONORS,
  DOUBLE_MINOR,
  PROGRAM_AFFILIATION,
  PROGRAM_INTAKE,
  MULTIPLE_EXIT,
  YEARS_DATA,
  BOS_PROGRAM,
  IS_MAP_TO_BOS_PROGRAM,
} = FORM_KEYS;

const bqtInitialValues = {
  key: 1,
  qualification_title: "",
  additional_requirements: [],
  total_program_credit: null,
  major_credit: null,
  minor_credit: null,
  is_default: true,
};

const aqtInitialValues = {
  key: 1,
  qualification_title: "",
  additional_requirements: [],
  major_credit: "",
  is_default: true,
};

const programAffiliationInitialValues = {
  key: 1,
  applicable_from: "2002-03",
  affiliation_type: "",
  applicable_till: "",
};

const programIntakeInitialValues = {
  key: 1,
  applicable_from: "2002-03",
  registration_year_intake: "",
  lateral_entry_intake: "",
  additional_div_intake: "",
  applicable_till: "",
};

export const initialValues: any = {
  //[DOCUMENT]: [],
  [PROGRAM_NAME]: "",
  [PROGRAM_TYPE]: "",
  [EDUCATION_LEVEL]: "",
  [DEPARTMENT]: "",
  [BLUNODE_PROGRAM_CODE]: "",
  [COMMENCEMENT_YEAR]: "",
  [CLOSURE_YEAR]: "",
  [EDUCATIONAL_UNIT]: "",
  [MAP_TO_PARENT_PROGRAM]: "NA",
  [FACULTY_OF_STUDY]: "",
  [SUB_FACULTY_OF_STUDY]: "",
  [INSTITUTE_PROGRAM_CODE]: "",
  [IS_BLUNODE_PROGRAM_CODE]: "",
  [FY_ACADEMICS_APPLICABLE]: "",
  [BRANCH_TRANSFER_APPLICABLE]: "",
  [LABEL_STUDENYT_ENROLL_NO]: "",
  [CBCS_OR_ELECTIVE_COURSE]: "",
  [YEAR_OF_IMPLEMENTATION]: "",
  [DOCUMENT]: [],
  [PROGRAM_STRUCTURE]: "",
  [TERM_DISPLAY_PREFERENCE]: "",
  [MULTIPLE_EXIT]: "a_yes",
  [HONORS]: [aqtInitialValues],
  [DOUBLE_MINOR]: [aqtInitialValues],
  [1]: [bqtInitialValues],
  [2]: [bqtInitialValues],
  [3]: [bqtInitialValues],
  [4]: [bqtInitialValues],
  [5]: [bqtInitialValues],
  [6]: [bqtInitialValues],
  [YEARS_DATA]: [bqtInitialValues],
  [PROGRAM_AFFILIATION]: [programAffiliationInitialValues],
  [PROGRAM_INTAKE]: [programIntakeInitialValues],
  yearRadio1: "a_yes",
  yearRadio2: "a_yes",
  yearRadio3: "a_yes",
  yearRadio4: "a_yes",
  yearRadio5: "a_yes",
  yearRadio6: "a_yes",
  [BOS_PROGRAM]: "",
  [IS_MAP_TO_BOS_PROGRAM]: "",
};

//Keeping this in utils because its reusable
export const tabItems = (
  programList: IProgramList,
  isLoading: boolean,
  organisationType: string,
  departmentsList: ISelectOption[] = [],
  programTypesList: ISelectOption[],
  isDepartment: boolean,
  educationalUnitOptions: ISelectOption[],
) => [
  {
    key: ACTIVE_PROGRAMS,
    label: `${translator("settings.program.activeProgram")} (${programList?.active?.length || 0})`,
    children: (
      <ProgramsListContainer
        type={ACTIVE_PROGRAMS}
        programList={programList?.active || []}
        organisationType={organisationType}
        departmentsList={departmentsList}
        programTypesList={programTypesList}
        isDepartment={isDepartment}
        isLoading={isLoading}
        educationalUnitOptions={educationalUnitOptions}
      />
    ),
  },
  {
    key: DRAFT_PROGRAMS,
    label: `${translator("settings.program.draftProgram")} (${programList?.draft?.length || 0})`,
    children: (
      <ProgramsListContainer
        type={DRAFT_PROGRAMS}
        programList={programList?.draft || []}
        organisationType={organisationType}
        departmentsList={departmentsList}
        programTypesList={programTypesList}
        isDepartment={isDepartment}
        isLoading={isLoading}
        educationalUnitOptions={educationalUnitOptions}
      />
    ),
  },
  {
    key: CLOSED_PROGRAMS,
    label: `${translator("settings.program.inactiveProgram")}(${programList?.inactive?.length || 0})`,
    children: (
      <ProgramsListContainer
        type={CLOSED_PROGRAMS}
        programList={programList?.inactive || []}
        organisationType={organisationType}
        departmentsList={departmentsList}
        programTypesList={programTypesList}
        isDepartment={isDepartment}
        isLoading={isLoading}
        educationalUnitOptions={educationalUnitOptions}
      />
    ),
  },
];

//To fetch selected program type
export const fetchSelectedProgramType = (type: string) => {
  switch (type) {
    case ACTIVE_PROGRAMS:
      return PROGRAM_STATUS.ACTIVE;
    case DRAFT_PROGRAMS:
      return PROGRAM_STATUS.DRAFT;
    case CLOSED_PROGRAMS:
      return PROGRAM_STATUS.CLOSED;
    default:
      return PROGRAM_STATUS.ACTIVE;
  }
};

// Action list configuration
export const programActionList = (item: IProgramAttributes, isDepartment: boolean) => {
  const actions = [];

  if (item.is_editable && item.status !== PROGRAM_STATUS.CLOSED) {
    actions.push({
      key: EDIT,
      value: "modal.edit",
      modalTitle: "settings.program.modalTitle.edit",
    });
  }

  if (item.is_deletable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "settings.program.modalTitle.delete",
    });
  }
  //&& item.status !== PROGRAM_STATUS.CLOSED
  if (item.status === PROGRAM_STATUS.ACTIVE) {
    actions.push({
      key: CLOSE_PROGRAM,
      value: "modal.closeProgram",
      modalTitle: "settings.program.modalTitle.close",
    });
  }

  if (item.status === PROGRAM_STATUS.CLOSED) {
    actions.push({
      key: EDIT_CLOSE_PROGRAM,
      value: "modal.editCloseProgram",
      modalTitle: isDepartment
        ? "settings.program.modalTitle.editDepartmentClosed"
        : "settings.program.modalTitle.editInstituteClosed",
    });
  }
  return actions;
};

//Program list columns
export const programColumns = (
  type: string,
  organisationType: string,
  departmentsList: ISelectOption[] = [],
  programTypesList: ISelectOption[],
  isDepartment: boolean,
  educationalUnitOptions: ISelectOption[],
): IDeptProgramColumns[] => [
  {
    title: translator("settings.program.columns.programName"),
    dataIndex: ["attributes", "name"],
    //commenting this to remove search in column ...getColumnSearchProps("attributes.name"),
    key: "name",
  },
  {
    title: translator("settings.program.columns.programCode"),
    dataIndex: ["attributes", "blunode_program_code"],
    key: "blunode_program_code",
  },
  {
    title: translator("settings.program.columns.educationLevel"),
    dataIndex: ["attributes", "edu_level"],
    key: "edu_level",
  },
  {
    title: translator("settings.program.columns.educationUnit"),
    dataIndex: ["attributes", "edu_unit_uid_name"],
    filters: modifyArray(educationalUnitOptions),
    key: "edu_unit_uid_name",
    onFilter: (value: string, record: { attributes: IProgramAttributes }) => record.attributes.edu_unit_uid === value,
    hidden: organisationType !== "University",
  },

  {
    title: translator("settings.program.columns.mapWithBos"),
    dataIndex: ["attributes", "mapped_with_bos_program"],
    key: "edu_unit_uid_name",
    hidden: organisationType !== "University",
    render: (item: boolean) => (item == null ? "-" : item === true ? "Yes" : "No"),
  },
  {
    title: translator("settings.program.columns.bos"),
    dataIndex: ["attributes", "bos"],
    key: "edu_unit_uid_name",
    hidden: organisationType !== "University",
    render: (item: string) => (item == null ? "-" : item),
  },
  {
    title: translator("settings.program.columns.basicQualificationTitle"),
    dataIndex: ["attributes", "program_qual_title", "data", "0", "attributes", "qualification_title"],
    //commenting this to remove search in column ...getColumnSearchProps("attributes.name"),
    key: "basicQualificationTitle",
  },
  {
    title: translator("settings.program.columns.programType"),
    dataIndex: ["attributes", "program_type_name"],
    filters: modifyArray(programTypesList),
    onFilter: (value: string, record: { attributes: IProgramAttributes }) => record.attributes.program_type === value,
    key: "program_type_name",
  },
  {
    title: translator("settings.program.columns.department"),
    dataIndex: ["attributes", "dept_uid_name"],
    filters: modifyArray(departmentsList),
    hidden: !isDepartment,
    onFilter: (value: string, record: { attributes: IProgramAttributes }) => record.attributes.dept_uid === value,
    key: "dept_uid_name",
  },
  {
    title: translator("settings.program.columns.programDuration"),
    dataIndex: ["attributes", "program_duration"],
    key: "program_duration",
  },
  {
    title: translator("settings.program.columns.currentIntake"),
    dataIndex: ["attributes", "current_intake"],
    key: "current_intake",
  },
  {
    title: translator("settings.program.columns.commencementYear"),
    dataIndex: ["attributes", "commencement_year"],
    key: "commencement_year",
  },
  {
    title: translator("settings.program.columns.closureYear"),
    dataIndex: ["attributes", "closure_year"],
    key: "closure_year",
    hidden: type !== CLOSED_PROGRAMS,
  },
  {
    title: "",
    key: "action",
    fixed: "right",
    render: (value: { attributes: IProgramAttributes }) => (
      <div
        onClick={(e) => {
          e.stopPropagation(); // Prevent row click event from firing
        }}
      >
        <ActionPopoverContainer item={value.attributes} isDepartment={isDepartment} />
      </div>
    ),
    onCell: () => {
      return {
        style: {
          minWidth: 56,
        },
      };
    },
  },
];

export const examPatterColumn = () => [
  {
    title: translator("settings.academicMasters.programStructure.classColumns.class"),
    dataIndex: "class_name",
    key: "class",
  },
  {
    title: translator("settings.academicMasters.programStructure.classColumns.classDuration"),
    dataIndex: "class_duration",
    key: "classDuration",
  },
  {
    title: translator("settings.academicMasters.programStructure.classColumns.noOfAcademicTerms"),
    dataIndex: "no_of_academic_terms",
    key: "noOfAcademic",
  },
  {
    title: translator("settings.academicMasters.programStructure.classColumns.finalExamApplicable"),
    dataIndex: "final_exam_applicable",
    key: "finalExamPattern",
  },
  {
    title: translator("settings.academicMasters.programStructure.classColumns.finalExamConduction"),
    dataIndex: "final_exam_conduction",
    key: "finalExamPattern",
  },
];

export const termTypesColumns = () => [
  {
    title: translator("settings.academicMasters.programStructure.termType"),
    dataIndex: "term_item",
    key: "term_item",
  },
];

//Steps
export const steps = (
  form: any,
  current: number,
  isDraft: boolean | undefined,
  status: string | undefined,
  isViewMode: boolean = false,
  uid: string | undefined,
): IStepItem[] => [
  {
    key: "0",
    label: translator("settings.program.stepper.label.ProgramInfo"),
    content: <ProgramInfoContainer form={form} isDraft={isDraft} status={status} isViewMode={isViewMode} uid={uid} />,
  },
  {
    key: "1",
    label: translator("settings.program.stepper.label.ProgramStructure"),
    content: <ProgramStructureContainer form={form} status={status} isViewMode={isViewMode} />,
  },
  {
    key: "2",
    label: translator("settings.program.stepper.label.QualificationTitle"),
    content: <QualificationContainer form={form} current={current} isViewMode={isViewMode} isDraft={isDraft} />,
  },
  {
    key: "3",
    label: translator("settings.program.stepper.label.BatchWiseInfo"),
    content: <BatchWiseInfoContainer form={form} current={current} isViewMode={isViewMode} isDraft={isDraft} />,
  },
];

// Institute Steps
export const instituteSteps = (
  form: any,
  current: number,
  isDraft: boolean | undefined,
  status: string | undefined,
  isViewMode: boolean = false,
  uid: string | undefined,
): IStepItem[] => [
  {
    key: "0",
    label: translator("settings.program.stepper.label.ProgramInfo"),
    content: (
      <InstituteProgramInfoContainer form={form} isDraft={isDraft} status={status} isViewMode={isViewMode} uid={uid} />
    ),
  },
  {
    key: "1",
    label: translator("settings.program.stepper.label.ProgramStructure"),
    content: <ProgramStructureContainer form={form} status={status} isViewMode={isViewMode} />,
  },
  {
    key: "2",
    label: translator("settings.program.stepper.label.QualificationTitle"),
    content: <QualificationContainer form={form} current={current} isViewMode={isViewMode} />,
  },
  {
    key: "3",
    label: translator("settings.program.stepper.label.BatchWiseInfo"),
    content: <BatchWiseInfoContainer form={form} current={current} isViewMode={isViewMode} />,
  },
];

//Initial values of program Form
export const updatedInitialValues = (programData: any | undefined, processedData: any | undefined) => {
  const initialValues = {
    // Step 1
    [PROGRAM_NAME]: programData?.[PROGRAM_NAME],
    [PROGRAM_TYPE]: programData?.[PROGRAM_TYPE],
    [EDUCATION_LEVEL]: programData?.[EDUCATION_LEVEL],
    [DEPARTMENT]: programData?.[DEPARTMENT],
    [BLUNODE_PROGRAM_CODE]: programData?.[BLUNODE_PROGRAM_CODE],
    [COMMENCEMENT_YEAR]: programData?.[COMMENCEMENT_YEAR],
    [CLOSURE_YEAR]: programData?.[CLOSURE_YEAR],
    [EDUCATIONAL_UNIT]: programData?.[EDUCATIONAL_UNIT],
    [MAP_TO_PARENT_PROGRAM]: programData?.[MAP_TO_PARENT_PROGRAM],
    [FACULTY_OF_STUDY]: programData?.[FACULTY_OF_STUDY],
    [SUB_FACULTY_OF_STUDY]: programData?.[SUB_FACULTY_OF_STUDY],
    [INSTITUTE_PROGRAM_CODE]: programData?.[INSTITUTE_PROGRAM_CODE],
    [IS_BLUNODE_PROGRAM_CODE]: programData?.[IS_BLUNODE_PROGRAM_CODE],
    [FY_ACADEMICS_APPLICABLE]: programData?.[FY_ACADEMICS_APPLICABLE],
    [BRANCH_TRANSFER_APPLICABLE]: programData?.[BRANCH_TRANSFER_APPLICABLE],
    [LABEL_STUDENYT_ENROLL_NO]: programData?.[LABEL_STUDENYT_ENROLL_NO],
    [CBCS_OR_ELECTIVE_COURSE]: programData?.[CBCS_OR_ELECTIVE_COURSE],
    [YEAR_OF_IMPLEMENTATION]: programData?.[YEAR_OF_IMPLEMENTATION],
    [DOCUMENT]: [], //programData?.[DOCUMENT],

    // Close program
    [CLOSURE_YEAR]: programData?.[CLOSURE_YEAR],

    // Step 2
    [PROGRAM_STRUCTURE]: programData?.[PROGRAM_STRUCTURE],
    [TERM_DISPLAY_PREFERENCE]: programData?.[TERM_DISPLAY_PREFERENCE],

    //Step 3
    [MULTIPLE_EXIT]: programData?.[MULTIPLE_EXIT] == null ? "a_yes" : programData?.[MULTIPLE_EXIT],
    [HONORS]: [aqtInitialValues],
    [DOUBLE_MINOR]: [aqtInitialValues],
    [1]: [bqtInitialValues],
    [2]: [bqtInitialValues],
    [3]: [bqtInitialValues],
    [4]: [bqtInitialValues],
    [5]: [bqtInitialValues],
    [6]: [bqtInitialValues],
    [PROGRAM_AFFILIATION]: [],
    [PROGRAM_INTAKE]: [],
    [YEARS_DATA]: [bqtInitialValues],
    yearRadio1: "a_yes",
    yearRadio2: "a_yes",
    yearRadio3: "a_yes",
    yearRadio4: "a_yes",
    yearRadio5: "a_yes",
    yearRadio6: "a_yes",
  };

  if (programData && Array.isArray(programData?.documents)) {
    initialValues[DOCUMENT] = programData[DOCUMENT].map((doc: any) => ({
      ...doc.data.attributes,
      name: doc.data.attributes.file_name,
      status: "done",
    }));
  }

  // Dynamically populate year data (1 to 6)
  [1, 2, 3, 4, 5, 6].forEach((num) => {
    initialValues[`yearRadio${num}`] = "b_no";
  });

  processedData &&
    Object.keys(processedData).forEach((key) => {
      const keyNum = parseInt(key);

      if (keyNum >= 1 && keyNum <= 6) {
        if (Object.prototype.hasOwnProperty.call(initialValues, key)) {
          initialValues[key] = processedData[key];
          initialValues[`yearRadio${key}`] = "a_yes";
        }
      }
    });

  // Populate HONORS and DOUBLE_MINOR
  if (processedData && processedData["honors"]) {
    initialValues[HONORS] = processedData["honors"];
  }

  if (processedData && processedData["double_minor"]) {
    initialValues[DOUBLE_MINOR] = processedData["double_minor"];
  }

  if (processedData && processedData[YEARS_DATA]) {
    initialValues[YEARS_DATA] = processedData[YEARS_DATA];
  }

  if (processedData && processedData["program_intake"]) {
    initialValues[PROGRAM_INTAKE] =
      processedData["program_intake"] == ""
        ? [
            {
              key: 1,
              applicable_from: programData?.[COMMENCEMENT_YEAR],
              registration_year_intake: "",
              lateral_entry_intake: "",
              additional_div_intake: "",
              applicable_till: "",
            },
          ]
        : processedData["program_intake"];
  }

  if (processedData && processedData["program_affiliation"]) {
    initialValues[PROGRAM_AFFILIATION] =
      processedData["program_affiliation"] == ""
        ? [{ key: 1, applicable_from: programData?.[COMMENCEMENT_YEAR], affiliation_type: "", applicable_till: "" }]
        : processedData["program_affiliation"];
  }

  return initialValues;
};

export const qualificationTitlecolumns = (
  selectedProgramType: string,
  additionalProgramList: { value: string; label: string }[],
  multipleExit: string,
  isLastIndex?: boolean,
  isDisabled?: boolean, // Add this parameter
) => {
  let columns: Array<{
    title: string | any;
    dataIndex: string;
    editable: boolean;
    inputType: string;
    selectOptions?: { label: string; value: string | number }[];
    placeholderOptions?: { label: string; value: string | number }[];
    validationRules?: { required: boolean; message: string }[];
    disabled?: boolean;
  }> = [
    {
      title: <CustomAsteriskMark value="Qualification Title" />,
      dataIndex: "qualification_title",
      editable: true,
      inputType: selectedProgramType !== "major_minor" ? "text" : "placeholder",
      placeholderOptions:
        selectedProgramType === "major_minor"
          ? [{ label: "Compulsory Minor (%Compulsory-Minor%)", value: "%Compulsory-Minor%" }]
          : undefined,
      validationRules: [{ required: true, message: "Qualification Title is required." }],
      disabled: isDisabled, // Use isDisabled condition
    },
    {
      title: "Additional Requirements (if any)",
      dataIndex: "additional_requirements",
      editable: true,
      inputType: "multiselect",
      selectOptions: additionalProgramList,
      validationRules: [],
      disabled: isDisabled, // Use isDisabled condition
    },
    {
      title: "Min. Total Program Credits (if any)",
      dataIndex: "total_program_credit",
      editable: true,
      inputType: "number",
      validationRules: [],
      disabled: isDisabled, // Use isDisabled condition
    },
    {
      title: "Min. Credit of Major Courses (if any)",
      dataIndex: "major_credit",
      editable: true,
      inputType: "number",
      validationRules: [],
      disabled: isDisabled, // Use isDisabled condition
    },
    {
      title: "Min. Credit of Minor Courses (if any)",
      dataIndex: "minor_credit",
      editable: true,
      inputType: "number",
      validationRules: [],
      disabled: isDisabled, // Use isDisabled condition
    },
  ];

  if (selectedProgramType !== "major_minor") {
    columns = columns.filter((column) => column.dataIndex !== "major_credit" && column.dataIndex !== "minor_credit");
  } else if (selectedProgramType === "major_minor" && multipleExit == "a_yes" && !isLastIndex) {
    columns = columns.slice(0, 3);
  }

  return columns;
};

// Columns for Advance qualification title
export const advanceQualificationTitleColumns = (type: string, additionalProgramList: any) => {
  const columns = [
    {
      title: <CustomAsteriskMark value="Qualification Title" />,
      dataIndex: "qualification_title",
      editable: true,
      inputType: "placeholder",
      placeholderOptions: [
        { label: "Compulsory Minor (%Compulsory-Minor%)", value: "%Compulsory-Minor%" },
        { label: "Honors (%Honors%)", value: "%Honors%" },
      ],
      validationRules: [{ required: true, message: "Qualification Title is required." }],
    },
    {
      title: "Additional Requirements (if any)",
      dataIndex: "additional_requirements",
      editable: true,
      inputType: "multiselect",
      selectOptions: additionalProgramList,
      validationRules: [],
    },
    {
      title: type !== "honors" ? "Min. Credit of 2nd Minor Courses (if any)" : "Min. Credit of Honor Courses (if any)",
      dataIndex: "major_credit",
      editable: true,
      inputType: "number",
      validationRules: [],
    },
  ];
  return columns;
};

export const intakeInformationColumn = (commencementYearData: [{ value: string; label: string }]) => [
  {
    title: <CustomAsteriskMark value={translator("Applicable from Batch Starting Year")} />,
    dataIndex: "applicable_from",
    editable: false,
    validationRules: [{ required: true, message: "Applicable from Batch Starting Year is required." }],
  },
  {
    title: <CustomAsteriskMark value={translator("Registration Year Batch Sanctioned Intake")} />,
    dataIndex: "registration_year_intake",
    editable: true,
    inputType: "number",
    validationRules: [{ required: true, message: "Registration Year Batch Sanctioned Intake is required." }],
  },
  {
    title: "Lateral Entry Sactioned Intake(if any)",
    dataIndex: "lateral_entry_intake",
    editable: true,
    inputType: "number",
  },
  {
    title: "Additional Divisional Sanctioned Intake(if any)",
    dataIndex: "additional_div_intake",
    editable: true,
    inputType: "number",
  },
  {
    title: <CustomAsteriskMark value={translator("Applicable till Batch Starting Year")} />,
    dataIndex: "applicable_till",
    editable: true,
    inputType: "selectWithOnChangeLogic",
    selectOptions: commencementYearData,
    validationRules: [{ required: true, message: "Applicable till Batch Starting Year is required." }],
  },
];

export const affiliationTypeColumn = (
  commencementYearData: [{ value: string; label: string }],
  affiliationTypeData: [{ value: string; label: string }],
) => [
  {
    title: <CustomAsteriskMark value={translator("Applicable from Batch Starting Year")} />,
    dataIndex: "applicable_from",
    editable: false,
    validationRules: [{ required: true, message: "Applicable from Batch Starting Year is required." }],
  },
  {
    title: <CustomAsteriskMark value={translator("Affiliation Type")} />,
    dataIndex: "affiliation_type",
    editable: true,
    inputType: "select",
    selectOptions: affiliationTypeData,
    validationRules: [{ required: true, message: "Affiliation Type is required." }],
  },
  {
    title: <CustomAsteriskMark value={translator("Applicable till Batch Starting Year")} />,
    dataIndex: "applicable_till",
    editable: true,
    inputType: "selectWithOnChangeLogic", //"select",
    selectOptions: commencementYearData,
    validationRules: [{ required: true, message: "Applicable till Batch Starting Year is required." }],
  },
];

// Function to format data to array of object
export const mapResponseInArrayOfObject = (data: any) => {
  if (Array.isArray(data)) {
    return data.map((item: any) => ({
      id: item.id,
      type: item.type,
      ...item.attributes,
    }));
  }
  return [];
};

// function to load data as per required format in 3rd and 4th step for intial values

export const processProgramQualTitle = (data: any) => {
  const result: Record<string, any[]> = {};

  const processAttributes = (items: any[], isMultipleExit: boolean) => {
    items.forEach((item: any, index: number) => {
      const attributes = item.attributes;

      const key = attributes.is_basic
        ? isMultipleExit
          ? attributes.applicable_for_class?.toString()
          : YEARS_DATA
        : attributes?.advanced_qual_title_type;

      if (!result[key]) {
        result[key] = [];
      }

      // Add the key parameter with index + 1
      result[key].push({ ...attributes, key: index + 1 });
    });
  };

  if (data?.attributes?.multiple_exit === "a_yes") {
    processAttributes(data?.attributes?.program_qual_title?.data || [], true);
  } else {
    processAttributes(data?.attributes?.program_qual_title?.data || [], false);
  }

  result["program_intake"] =
    data?.attributes?.program_intake?.data?.map((item: any, index: number) => ({
      ...item.attributes,
      key: index + 1,
    })) || [];

  result["program_affiliation"] =
    data?.attributes?.program_affiliation?.data?.map((item: any, index: number) => ({
      ...item.attributes,
      key: index + 1,
    })) || [];

  return result;
};

//Validate Class details
export const validateDetails = (fieldName: string) => {
  return (_: unknown, value: any[]) => {
    return new Promise<void>((resolve, reject) => {
      if (!value || !Array.isArray(value)) {
        return reject(new Error(`${fieldName} must be an array.`));
      }

      // Only consider an item invalid if its value is an empty string
      const isEveryItemFilled = value.every((item) => item && Object.values(item).every((val) => val !== ""));

      if (isEveryItemFilled) {
        return resolve();
      }

      const message = "Please fill up the data in All the fields with mandatory sign"; //`All details in ${fieldName} must be filled.`
      return reject(new Error(message));
    });
  };
};

export const validateDetailsWithRequiredVal = (fieldName: string, columns: IColumnConfig[]) => {
  return (_: unknown, value: any[]) => {
    return new Promise<void>((resolve, reject) => {
      if (!value || !Array.isArray(value)) {
        if (fieldName == YEARS_DATA) {
          fieldName = "Multiple exit";
        }
        return reject(new Error(`${fieldName} must be an array.`));
      }

      // Get required field names from columns configuration
      const requiredFields = columns
        .filter((col) => col.validationRules?.some((rule) => rule.required))
        .map((col) => col.dataIndex);

      // Validate each row
      const validationErrors = value.map((row, rowIndex) => {
        const rowErrors: string[] = [];

        // Check only required fields based on column configuration
        requiredFields.forEach((field) => {
          const fieldValue = row[field];
          if (fieldValue === undefined || fieldValue === null || fieldValue === "") {
            const column = columns.find((col) => col.dataIndex === field);
            const errorMessage =
              column?.validationRules?.find((rule) => rule.required)?.message || `${field} is required.`;
            //rowErrors.push(`Row ${rowIndex + 1}: ${errorMessage}`);
            rowErrors.push(`For row ${rowIndex + 1}: ${errorMessage}`);
          }
        });
        return rowErrors;
      });

      const allErrors = validationErrors.flat();

      if (allErrors.length === 0) {
        return resolve();
      }

      return reject(new Error(allErrors[0]));
    });
  };
};

export const validateDetails1 = (fieldName: string, radioValue: string = "b_no") => {
  return (_: unknown, value: any[]) => {
    return new Promise<void>((resolve, reject) => {
      // Added this condtion to avoid validation for radio button selected no
      if (radioValue !== "a_yes") {
        return resolve();
      }

      if (!value || !Array.isArray(value)) {
        return reject(new Error(`${fieldName} must be an array.`));
      }

      const isEveryItemFilled = value.every((item) => item && Object.values(item).every((val) => val !== ""));

      if (isEveryItemFilled) {
        return resolve();
      }

      let displayName = fieldName;
      const yearNames = ["First Year", "Second Year", "Third Year", "Fourth Year", "Fifth Year", "Sixth Year"];
      const fieldNumber = parseInt(fieldName);

      if (fieldNumber >= 1 && fieldNumber <= 6) {
        displayName = yearNames[fieldNumber - 1];
      }

      return reject(
        new Error(
          radioValue == "a_yes"
            ? `We need to fill details in ${displayName} as we have selected 'Yes'.`
            : `Please fill up the data in All the fields with mandatory sign`, // `All details in ${displayName} must be filled.`,
        ),
      );
    });
  };
};

export const updatedFormValuesOnBosChange = (programData: any | undefined, processedData: any | undefined) => {
  const initialValues = {
    // Step 1
    // [PROGRAM_NAME]: programData?.[PROGRAM_NAME],
    [PROGRAM_TYPE]: programData?.[PROGRAM_TYPE],
    [EDUCATION_LEVEL]: programData?.[EDUCATION_LEVEL],
    [DEPARTMENT]: programData?.[DEPARTMENT],
    [BLUNODE_PROGRAM_CODE]: programData?.[BLUNODE_PROGRAM_CODE],
    [COMMENCEMENT_YEAR]: programData?.[COMMENCEMENT_YEAR],
    [CLOSURE_YEAR]: programData?.[CLOSURE_YEAR],
    [EDUCATIONAL_UNIT]: programData?.[EDUCATIONAL_UNIT],
    //[MAP_TO_PARENT_PROGRAM]: programData?.[MAP_TO_PARENT_PROGRAM],
    [FACULTY_OF_STUDY]: programData?.[FACULTY_OF_STUDY],
    [SUB_FACULTY_OF_STUDY]: programData?.[SUB_FACULTY_OF_STUDY],
    [INSTITUTE_PROGRAM_CODE]: programData?.[INSTITUTE_PROGRAM_CODE],
    [IS_BLUNODE_PROGRAM_CODE]: programData?.[IS_BLUNODE_PROGRAM_CODE],
    [FY_ACADEMICS_APPLICABLE]: programData?.[FY_ACADEMICS_APPLICABLE],
    [BRANCH_TRANSFER_APPLICABLE]: programData?.[BRANCH_TRANSFER_APPLICABLE],
    [LABEL_STUDENYT_ENROLL_NO]: programData?.[LABEL_STUDENYT_ENROLL_NO],
    [CBCS_OR_ELECTIVE_COURSE]: programData?.[CBCS_OR_ELECTIVE_COURSE],
    [YEAR_OF_IMPLEMENTATION]: programData?.[YEAR_OF_IMPLEMENTATION],
    [DOCUMENT]: [], //programData?.[DOCUMENT],

    // Close program
    //[CLOSURE_YEAR]: programData?.[CLOSURE_YEAR],

    // Step 2
    [PROGRAM_STRUCTURE]: programData?.[PROGRAM_STRUCTURE],
    [TERM_DISPLAY_PREFERENCE]: programData?.[TERM_DISPLAY_PREFERENCE],

    //Step 3
    [MULTIPLE_EXIT]: programData?.[MULTIPLE_EXIT] == null ? "a_yes" : programData?.[MULTIPLE_EXIT],
    [HONORS]: [aqtInitialValues],
    [DOUBLE_MINOR]: [aqtInitialValues],
    [1]: [bqtInitialValues],
    [2]: [bqtInitialValues],
    [3]: [bqtInitialValues],
    [4]: [bqtInitialValues],
    [5]: [bqtInitialValues],
    [6]: [bqtInitialValues],
    [PROGRAM_AFFILIATION]: [],
    [PROGRAM_INTAKE]: [],
    [YEARS_DATA]: [bqtInitialValues],
    yearRadio1: "b_no",
    yearRadio2: "b_no",
    yearRadio3: "b_no",
    yearRadio4: "b_no",
    yearRadio5: "b_no",
    yearRadio6: "b_no",
  };

  if (programData && Array.isArray(programData?.documents)) {
    initialValues[DOCUMENT] = programData[DOCUMENT].map((doc: any) => ({
      ...doc.data.attributes,
      name: doc.data.attributes.file_name,
      status: "done",
    }));
  }

  // Dynamically populate year data (1 to 6)
  processedData &&
    Object.keys(processedData).forEach((key) => {
      const keyNum = parseInt(key);

      if (keyNum >= 1 && keyNum <= 6) {
        if (Object.prototype.hasOwnProperty.call(initialValues, key)) {
          initialValues[key] = processedData[key];
          initialValues[`yearRadio${key}`] = "a_yes";
        }
      }
    });

  // Populate HONORS and DOUBLE_MINOR
  if (processedData && processedData["honors"]) {
    initialValues[HONORS] = processedData["honors"];
  }

  if (processedData && processedData["double_minor"]) {
    initialValues[DOUBLE_MINOR] = processedData["double_minor"];
  }

  if (processedData && processedData[YEARS_DATA]) {
    initialValues[YEARS_DATA] = processedData[YEARS_DATA];
  }

  if (processedData && processedData["program_intake"]) {
    initialValues[PROGRAM_INTAKE] =
      processedData["program_intake"] == ""
        ? [
            {
              key: 1,
              applicable_from: programData?.[COMMENCEMENT_YEAR],
              registration_year_intake: "",
              lateral_entry_intake: "",
              additional_div_intake: "",
              applicable_till: "",
            },
          ]
        : processedData["program_intake"];
  }

  if (processedData && processedData["program_affiliation"]) {
    initialValues[PROGRAM_AFFILIATION] =
      processedData["program_affiliation"] == ""
        ? [{ key: 1, applicable_from: programData?.[COMMENCEMENT_YEAR], affiliation_type: "", applicable_till: "" }]
        : processedData["program_affiliation"];
  }

  return initialValues;
};
