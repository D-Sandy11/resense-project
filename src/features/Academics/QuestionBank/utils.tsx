import ActionPopoverContainer from "@/features/Academics/QuestionBank/containers/ActionPopOverContainer.tsx";
import DifficultyLevelActionPopOver from "@/features/Academics/QuestionBank/DifficultyLevel/containers/DifficultyLevelActionPopOver.tsx";

import translator from "@/i18n/translator";
import { FREEZE, LEFT, RIGHT, SELECTABLE } from "@/shared/CustomColumnSelector/constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";

import { DELETE, EDIT, QUESTION_TYPE } from "@/features/Academics/QuestionBank/constant.ts";

import {
  IDifficultyLevelApiResponseAttributes,
  IDifficultyLevelApiResponseData,
  IQuestionBankApiCreateResponse,
  IQuestionBankApiResponseData,
  IQuestionBankColumns,
} from "@/features/Academics/QuestionBank/QuestionBank";

const { ESSAY, TRUE_FALSE, MULTIPLE_CHOICE, MULTIPLE_RESPONSE } = QUESTION_TYPE;

export const updatedInitialValues = (questionBankData: IQuestionBankApiCreateResponse | undefined) => ({
  difficulty_level: questionBankData?.difficulty_level,
  question_type: questionBankData?.question_type,
  correct_answer: questionBankData?.correct_answer,
  question: questionBankData?.question,
  options: questionBankData?.options,
  difficulty_level_uid: questionBankData?.difficulty_level_uid,
});

export const getOptionsByType = (type: string) => {
  switch (type) {
    case MULTIPLE_CHOICE:
    case MULTIPLE_RESPONSE:
      return { 1: "", 2: "", 3: "", 4: "" };
    case TRUE_FALSE:
      return { a: "", b: "" };
    case ESSAY:
      return { r: "" };
    default:
      return {};
  }
};

export const questionBankColumns: () => IQuestionBankColumns[] = () => [
  {
    title: translator("questionBank.titleName"),
    dataIndex: ["attributes", "question"],
    key: "question",
    fixed: LEFT,
    width: 150,
    checked: true,
    visibility: SELECTABLE,
    render: (text: string) => <div dangerouslySetInnerHTML={{ __html: text || "_" }} />,
  },
  {
    title: translator("questionBank.course"),
    dataIndex: ["attributes", "course"],
    key: "course",
    fixed: LEFT,
    width: 150,
    checked: true,
    visibility: SELECTABLE,
    render: (text: string) => text || "_",
  },
  {
    title: translator("questionBank.author"),
    dataIndex: ["attributes", "author"],
    key: "author",
    fixed: LEFT,
    width: 150,
    checked: true,
    visibility: SELECTABLE,
    render: (text: string) => text || "_",
  },
  {
    title: translator("questionBank.questionType"),
    dataIndex: ["attributes", "question_type"],
    key: "question_type",
    fixed: LEFT,
    width: 150,
    checked: true,
    visibility: SELECTABLE,
    render: (text: string) => text || "_",
  },
  {
    title: translator("questionBank.difficultyLevel"),
    dataIndex: ["attributes", "difficulty_level"],
    key: "difficulty_level",
    fixed: LEFT,
    width: 150,
    checked: true,
    visibility: SELECTABLE,
    render: (text: string) => text || "_",
  },
  {
    title: translator("employee.employeeRecord.columnTitle.action"),
    key: "operation",
    fixed: RIGHT,
    width: 150,
    visibility: FREEZE,
    checked: true,
    render: (item: IQuestionBankApiResponseData) => <ActionPopoverContainer item={item} />,
  },
];

export const programActionList: Array<IAction> = [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "questionBank.editModalTitle",
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "questionBank.deleteModalTitle",
  },
];

export const filterData = () => [
  {
    key: "question_type",
    title: translator("questionBank.questionType"),
    items: "question_types",
  },
  {
    key: "difficulty_level",
    title: translator("questionBank.difficultyLevel"),
    items: "difficulty_level",
  },
];

export const initialValue: IQuestionBankApiCreateResponse = {
  question_type: "",
  difficulty_level_uid: "",
  question: "",
  options: {},
  correct_answer: [],
};

export const difficultyLevelColumns = () => [
  {
    title: translator("questionBank.difficultyLevels.name"),
    dataIndex: ["attributes", "name"],
    key: "name",
  },
  {
    title: translator("questionBank.difficultyLevels.action"),
    dataIndex: "action",
    key: "action",
    render: (_: string, record: IDifficultyLevelApiResponseData) => <DifficultyLevelActionPopOver item={record} />,
  },
];

export const difficultyLevelActionList = () => [
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "questionBank.modal.deleteModalTitle",
  },
];

export const difficultyLevelnitialValue: IDifficultyLevelApiResponseAttributes = {
  uid: "",
  name: "",
};

export const extractPlainText = (htmlString: string): string => {
  if (!htmlString) return "";
  const div = document.createElement("div");
  div.innerHTML = htmlString;
  return div.textContent || div.innerText || "";
};
