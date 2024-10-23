import ActionPopoverContainer from "@/features/Academics/QuestionBank/containers/ActionPopOverContainer.tsx";
import DifficultyLevelActionPopOver from "@/features/Academics/QuestionBank/DifficultyLevel/containers/DifficultyLevelActionPopOver.tsx";

import translator from "@/i18n/translator";
import { FREEZE, RIGHT, SELECTABLE } from "@/shared/CustomColumnSelector/constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import { AntdTooltip } from "@/core/AntdWrappers";

import { DELETE, EDIT, QUESTION_TYPE } from "@/features/Academics/QuestionBank/constant.ts";
import {
  IDifficultyLevelApiResponseAttributes,
  IDifficultyLevelApiResponseData,
  IDifficultyLevelColumns,
  IQuestionBankApiCreateResponse,
  IQuestionBankApiResponseData,
  IQuestionBankColumns,
} from "@/features/Academics/QuestionBank/QuestionBank";

import "@/features/Academics/QuestionBank/components/style.scss";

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
      return { True: "", False: "" };
    case ESSAY:
      return { r: "" };
    default:
      return {};
  }
};

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const questionBankColumns: () => IQuestionBankColumns[] = () => [
  {
    title: translator("questionBank.titleName"),
    dataIndex: ["attributes", "question"],
    key: "question",
    checked: true,
    visibility: SELECTABLE,
    className: "custom-question-field",
    ...onCellStyle,
    render: (text: string) => {
      const plainText = extractPlainText(text);
      const previewText = plainText.length > 100 ? plainText.substring(0, 100) + "..." : plainText;

      return (
        <AntdTooltip title={plainText}>
          <div
            className="custom-question-field-text"
            data-full-text={plainText}
            dangerouslySetInnerHTML={{ __html: previewText || "_" }}
          />
        </AntdTooltip>
      );
    },
  },

  {
    title: translator("questionBank.course"),
    dataIndex: ["attributes", "course"],
    key: "course",
    checked: true,
    visibility: SELECTABLE,
    render: (text: string) => text || "_",
  },
  {
    title: translator("questionBank.author"),
    dataIndex: ["attributes", "author"],
    key: "created_by",
    checked: true,
    visibility: SELECTABLE,
    render: (text: string) => text || "_",
  },
  {
    title: translator("questionBank.questionType"),
    dataIndex: ["attributes", "question_type"],
    key: "question_type",
    checked: true,
    visibility: SELECTABLE,
    render: (text: string) => text || "_",
  },
  {
    title: translator("questionBank.difficultyLevel"),
    dataIndex: ["attributes", "difficulty_level"],
    key: "difficulty_level_uid",
    checked: true,
    visibility: SELECTABLE,
    render: (text: string) => text || "_",
  },
  {
    title: "",
    key: "operation",
    fixed: RIGHT,
    visibility: FREEZE,
    checked: true,
    ...onCellStyle(1),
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
    key: "difficulty_level_uid",
    title: translator("questionBank.difficultyLevel"),
    items: "difficulty_level",
  },
  {
    key: "created_by",
    title: translator("questionBank.author"),
    items: "author",
  },
];

export const initialValue: IQuestionBankApiCreateResponse = {
  question_type: "",
  difficulty_level_uid: "",
  question: "",
  options: {},
  correct_answer: [],
};

export const difficultyLevelColumns: () => IDifficultyLevelColumns[] = () => [
  {
    title: translator("questionBank.difficultyLevels.name"),
    dataIndex: ["attributes", "name"],
    key: "name",
    ...onCellStyle(980),
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    fixed: RIGHT,
    align: "center",
    ...onCellStyle(60),
    render: (_: string, record: IDifficultyLevelApiResponseData) => <DifficultyLevelActionPopOver item={record} />,
  },
];

export const difficultyLevelActionList = (is_deletable: boolean): IAction[] => {
  const actions = [];

  if (is_deletable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "questionBank.modal.deleteModalTitle",
    });
  }
  actions.push({
    key: EDIT,
    value: "modal.edit",
    modalTitle: "questionBank.editModalTitle",
  });
  return actions;
};

export const difficultyLevelnitialValue: IDifficultyLevelApiResponseAttributes = {
  name: "",
};

export const extractPlainText = (htmlString: string): string => {
  if (!htmlString) return "";
  const div = document.createElement("div");
  div.innerHTML = htmlString;
  return div.textContent || div.innerText || "";
};

export const updatedDifficultyLevelInitialValues = (difficultyLevel: IDifficultyLevelApiResponseAttributes) => ({
  name: difficultyLevel?.name,
});
