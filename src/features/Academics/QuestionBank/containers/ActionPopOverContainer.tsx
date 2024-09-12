import React, { useEffect, useState } from "react";

import QuestionBankModalBody from "@/features/Academics/QuestionBank/components/QuestionBankModalBody.tsx";
import DifficultyLevelContainer from "@/features/Academics/QuestionBank/DifficultyLevel/containers/index";
import ComprehensiveQuestionModalBody from "@/features/Academics/QuestionBank/components/ComprehensiveQuestionModalBody.tsx";

import { useLocation, useNavigate } from "react-router-dom";
import { skipToken } from "@reduxjs/toolkit/query";
import { AntdForm } from "@/core/AntdWrappers";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import {
  useDeleteQuestionBankMutation,
  useFetchQuestionBankDropdownListQuery,
  useShowQuestionBankQuery,
  useUpdateQuestionBankMutation,
} from "@/features/Academics/QuestionBank/api";

import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";
import {
  getOptionsByType,
  initialValue,
  programActionList,
  updatedInitialValues,
} from "@/features/Academics/QuestionBank/utils";

import {
  IQuestionBankApiCreateResponse,
  IQuestionBankApiResponseAttributes,
  IQuestionBankApiResponseData,
  IQuestionBankEditApiRequestData,
  ISubQuestion,
} from "@/features/Academics/QuestionBank/QuestionBank";
import {
  DELETE,
  DELETE_FORM,
  DIFFICULTY_LEVEL_ROUTE,
  QUESTION_TYPE,
  UPDATE_FORM,
} from "@/features/Academics/QuestionBank/constant";

interface IActionPopoverContainer {
  item: IQuestionBankApiResponseData;
}

const { COMPREHENSION } = QUESTION_TYPE;

const { DIFFICULTY_LEVEL } = ACADEMICS_ROUTES;
const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath: string = location.pathname.split("/").pop() ?? "";

  const [form] = AntdForm.useForm();
  const [sub_question_form] = AntdForm.useForm();

  const [options, setOptions] = useState({});

  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [subQuestions, setSubQuestions] = useState<ISubQuestion[]>([]);

  const isDeleteAction = selectedAction === DELETE;
  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const [initialValues, setInitialValues] = useState<IQuestionBankApiCreateResponse>(initialValue);

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isSubModalOpen, seIsSubModalOpen] = useState(false);
  const toggleSubModal = () => seIsSubModalOpen(!isSubModalOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [updateQuestionBank] = useUpdateQuestionBankMutation();
  const [deleteQuestionBankMutation] = useDeleteQuestionBankMutation();
  const { data } = useShowQuestionBankQuery(isModalOpen ? { uid: item.attributes.uid } : skipToken);

  const showQuestionBank = data?.data?.attributes;

  const { data: questionBankDropdownList } = useFetchQuestionBankDropdownListQuery();

  const handleOnSubmitForm = async (values: IQuestionBankApiResponseAttributes) => {
    const payload: IQuestionBankEditApiRequestData =
      showQuestionBank?.question_type === COMPREHENSION
        ? {
            question_bank: {
              parent_question: {
                question: values.question,
              },
              sub_questions: subQuestions.map((subQuestion) => ({
                uid: subQuestion.uid,
                question_type: subQuestion.question_type,
                question: subQuestion.question,
                difficulty_level_uid: subQuestion.difficulty_level_uid,
                options: subQuestion.options,
                correct_answer: Array.isArray(subQuestion.correct_answer)
                  ? subQuestion.correct_answer.flat().filter((item): item is string => typeof item === "string")
                  : subQuestion.correct_answer
                    ? [subQuestion.correct_answer]
                    : undefined,
              })),
            },
          }
        : {
            question_bank: {
              difficulty_level_uid: values.difficulty_level_uid,
              question_type: values.question_type,
              correct_answer: Array.isArray(values.correct_answer)
                ? values.correct_answer.flat().filter((item): item is string => typeof item === "string")
                : values.correct_answer
                  ? [values.correct_answer]
                  : undefined,
              options: values.options,
              question: values.question,
            },
          };

    const response = await updateQuestionBank({
      id: item.attributes.uid ?? "",
      data: payload,
    });
    const { data } = response;
    if (data?.success) {
      toggleModal();
      form.resetFields();
    }
  };

  const handleOnDelete = async () => {
    const response = await deleteQuestionBankMutation(item.attributes.uid);
    const { data } = response;

    if (data?.success) {
      toggleModal();
    }
  };

  const handleAddOptions = () => {
    const keys = Object.keys(options);
    const nextKey = (keys.length + 1).toString();
    const updatedOptions = { ...options, [nextKey]: "" };
    setOptions(updatedOptions);
    form.setFieldsValue({ options: updatedOptions });
  };

  const handleAddSubQuestion = () => {
    toggleSubModal();
  };

  const handleOnCancelSubModal = () => {
    toggleSubModal();
  };

  const handleSubModalSubmit = (
    subQuestionData: ISubQuestion,
    isSubQuestion = false,
    editingIndex: number | null = null,
  ) => {
    const previousQuestionType = editingIndex !== null ? subQuestions[editingIndex]?.question_type : "";

    // Ensure correct_answer is an array of strings or undefined
    const normalizedCorrectAnswer: string[] | undefined = subQuestionData.correct_answer
      ? Array.isArray(subQuestionData.correct_answer)
        ? subQuestionData.correct_answer.filter((answer): answer is string => answer !== undefined)
        : [subQuestionData.correct_answer]
      : undefined;

    const updatedSubQuestionData: ISubQuestion = {
      ...(editingIndex !== null ? subQuestions[editingIndex] : {}),
      ...subQuestionData,
      question_type: subQuestionData.question_type || previousQuestionType,
      correct_answer: normalizedCorrectAnswer, // Ensure correct_answer is always a string array or undefined
    };

    if (editingIndex !== null) {
      const updatedSubQuestions = [...subQuestions];
      updatedSubQuestions[editingIndex] = updatedSubQuestionData;
      setSubQuestions(updatedSubQuestions);
    } else {
      setSubQuestions((prevSubQuestions) => [...prevSubQuestions, updatedSubQuestionData]);
    }

    if (!isSubQuestion) handleOnCancelSubModal();
    sub_question_form.resetFields();
  };

  const handleDeleteSubQuestion = (indexToDelete: number) => {
    const updatedSubQuestions = subQuestions.filter((_, index) => index !== indexToDelete);
    setSubQuestions(updatedSubQuestions);
  };

  const handleButtonClick = () => {
    navigate(DIFFICULTY_LEVEL);
  };

  const handleRemoveOption = (key: string) => {
    const updatedOptions: Record<string, string> = { ...options };
    delete updatedOptions[key];
    const reorderedOptions: Record<string, string> = {};
    Object.values(updatedOptions).forEach((value, index) => {
      reorderedOptions[String(index + 1)] = value;
    });

    setOptions(reorderedOptions);

    form.setFields(
      Object.entries(reorderedOptions).map(([newKey, value]) => ({
        name: ["options", newKey],
        value,
      })),
    );
  };

  const handleSetOptions = (questionType: string) => {
    setOptions(getOptionsByType(questionType));
  };

  const handleOptionChange = (key: string, newValue: string) => {
    setOptions((prevOptions) => ({
      ...prevOptions,
      [key]: newValue, // Update the specific option with the new value
    }));
    form.setFieldsValue({ [`options ${key}`]: newValue });
  };

  useEffect(() => {
    if (showQuestionBank) {
      setSubQuestions(showQuestionBank?.sub_questions || []);
    }
  }, [showQuestionBank]);

  useEffect(() => {
    const newInitialValues = updatedInitialValues(showQuestionBank);
    setInitialValues(newInitialValues);

    form.setFieldsValue(newInitialValues);
  }, [showQuestionBank, form]);

  useEffect(() => {
    if (showQuestionBank) {
      setOptions(showQuestionBank?.options ?? "");
    }
  }, [showQuestionBank, isModalOpen]);

  return (
    <>
      {currentPath === DIFFICULTY_LEVEL_ROUTE ? (
        <DifficultyLevelContainer />
      ) : (
        <NewCustomActionPopoverComponent
          formName={formName}
          actionListArray={programActionList}
          form={form}
          isOpen={isOpen}
          togglePopoverOpen={togglePopoverOpen}
          isModalOpen={isModalOpen}
          toggleModal={toggleModal}
          selectedAction={selectedAction || ""}
          setSelectedAction={setSelectedAction}
          className={!isDeleteAction ? "full-screen-modal" : "rs-org-modal rs-org-modal-sm"}
        >
          {showQuestionBank?.question_type === COMPREHENSION ? (
            <ComprehensiveQuestionModalBody
              form={form}
              sub_question_form={sub_question_form}
              formName={formName}
              handleOnSubmitForm={isDeleteAction ? handleOnDelete : handleOnSubmitForm}
              difficultyLevel={questionBankDropdownList?.data?.difficulty_level}
              questionTypes={questionBankDropdownList?.data?.question_types}
              initialValues={initialValues}
              handleAddOptions={handleAddOptions}
              options={options}
              isDeleteAction={isDeleteAction}
              handleOnCancelSubModal={handleOnCancelSubModal}
              isSubModalOpen={isSubModalOpen}
              handleAddSubQuestion={handleAddSubQuestion}
              handleSubModalSubmit={handleSubModalSubmit}
              subQuestions={subQuestions}
              handleDeleteSubQuestion={handleDeleteSubQuestion}
              handleButtonClick={handleButtonClick}
              handleRemoveOption={handleRemoveOption}
              handleSetOptions={handleSetOptions}
              handleOptionChange={handleOptionChange}
            />
          ) : (
            <QuestionBankModalBody
              form={form}
              formName={formName}
              handleOnSubmitForm={isDeleteAction ? handleOnDelete : handleOnSubmitForm}
              difficultyLevel={questionBankDropdownList?.data?.difficulty_level}
              options={options}
              questionType={showQuestionBank?.question_type || ""}
              initialValues={initialValues}
              handleAddOptions={handleAddOptions}
              isDeleteAction={isDeleteAction}
              handleButtonClick={handleButtonClick}
              isSubQuestion={false}
              questionTypes={questionBankDropdownList?.data?.question_types}
              handleRemoveOption={handleRemoveOption}
              handleSetOptions={handleSetOptions}
              isEditSubQuestion={false}
              handleOptionChange={handleOptionChange}
            />
          )}
        </NewCustomActionPopoverComponent>
      )}
    </>
  );
};
export default ActionPopoverContainer;
