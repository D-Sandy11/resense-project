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
import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";

interface IActionPopoverContainer {
  item?: IQuestionBankApiResponseData;
}

const { COMPREHENSION } = QUESTION_TYPE;

const { DIFFICULTY_LEVEL } = ACADEMICS_ROUTES;
const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath: string = location.pathname.split("/").pop() ?? "";

  const [form] = AntdForm.useForm();
  const [comprehensive_question_form] = AntdForm.useForm();

  const [options, setOptions] = useState<{ [key: string]: string } | undefined>({ a: "" });
  const [answer, setAnswer] = useState<string[]>();

  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [subQuestions, setSubQuestions] = useState<ISubQuestion[]>([]);

  const isDeleteAction = selectedAction === DELETE;
  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const [initialValues, setInitialValues] = useState<IQuestionBankApiCreateResponse>(initialValue);

  const [subQuestionType, setSubQuestionType] = useState<string>("");
  const [subOptions, setSubOptions] = useState({});
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isSubModalOpen, seIsSubModalOpen] = useState(false);
  const toggleSubModal = () => seIsSubModalOpen(!isSubModalOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [updateQuestionBank] = useUpdateQuestionBankMutation();
  const [deleteQuestionBankMutation] = useDeleteQuestionBankMutation();
  const { data } = useShowQuestionBankQuery(isModalOpen ? { uid: item?.attributes.uid } : skipToken);

  const showQuestionBank = data?.data?.attributes;

  const { data: questionBankDropdownList } = useFetchQuestionBankDropdownListQuery();

  const handleOnSubmitForm = async (values: IQuestionBankApiResponseAttributes) => {
    const payload: IQuestionBankEditApiRequestData =
      item?.attributes.question_type === COMPREHENSION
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
                correct_answer: subQuestion.correct_answer,
              })),
            },
          }
        : {
            question_bank: {
              difficulty_level_uid: values.difficulty_level_uid,
              question_type: values.question_type,
              correct_answer: answer,
              options: values.options,
              question: values.question,
            },
          };

    const response = await updateQuestionBank({
      id: item?.attributes.uid ?? "",
      data: payload,
    });
    const { data } = response;
    if (data?.success) {
      toggleModal();
      form.resetFields();
    }
  };

  const handleOnDelete = async () => {
    const response = await deleteQuestionBankMutation(item?.attributes.uid);
    const { data } = response;

    if (data?.success) {
      toggleModal();
    }
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedKey = e.target.value;
    setAnswer([selectedKey]);
  };

  const handleCheckBoxChange = (selectedKey: string[]) => {
    setAnswer(selectedKey);
  };

  const handleAddOptions = () => {
    const keys = Object.keys(options || {});
    const lastKey = keys[keys.length - 1];
    const nextKey = String.fromCharCode(lastKey.charCodeAt(0) + 1);
    const updatedOptions = { ...options, [nextKey]: "" };
    setOptions(updatedOptions);
  };

  const handleOptionChange = (key: string, value: string) => {
    const updatedOptions = { ...options, [key]: value };
    setOptions(updatedOptions);
  };

  const handleAddSubQuestion = () => {
    setEditingIndex(null);
    toggleSubModal();
  };

  const handleEditSubQuestion = (index: number) => {
    setEditingIndex(index);
    setSubQuestionType(subQuestions[index].question_type ?? "");
    toggleSubModal();
  };

  const handleOnCancelSubModal = () => {
    toggleSubModal();
  };

  const handleSubModalSubmit = (subQuestionData: ISubQuestion) => {
    const updatedSubQuestionData = {
      ...subQuestionData,
      question_type: subQuestionType,
      uid: editingIndex !== null ? subQuestions[editingIndex]?.uid : subQuestionData.uid || Math.random().toString(8), // Preserve or create `uid`
    };

    if (editingIndex !== null) {
      const updatedSubQuestions = [...subQuestions];
      updatedSubQuestions[editingIndex] = updatedSubQuestionData;
      setSubQuestions(updatedSubQuestions);
    } else {
      setSubQuestions([...subQuestions, updatedSubQuestionData]);
    }

    handleOnCancelSubModal();
  };

  const handleSubQuestionType = (value: string) => {
    setSubQuestionType(value);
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
    setOptions(updatedOptions);
  };

  useEffect(() => {
    setSubOptions(getOptionsByType(subQuestionType));
  }, [subQuestionType]);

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
      setOptions(showQuestionBank?.options);
      setAnswer(showQuestionBank.correct_answer);
    }
  }, [showQuestionBank]);

  return (
    <>
      {currentPath === DIFFICULTY_LEVEL_ROUTE ? (
        <DifficultyLevelContainer />
      ) : (
        <NewCustomActionPopoverComponent
          formName={formName}
          actionListArray={programActionList}
          form={item?.attributes.question_type === COMPREHENSION ? comprehensive_question_form : form}
          isOpen={isOpen}
          togglePopoverOpen={togglePopoverOpen}
          isModalOpen={isModalOpen}
          toggleModal={toggleModal}
          selectedAction={selectedAction || ""}
          setSelectedAction={setSelectedAction}
          className={!isDeleteAction ? "full-screen-modal" : "rs-org-modal rs-org-modal-sm"}
        >
          {item?.attributes.question_type === COMPREHENSION ? (
            <ComprehensiveQuestionModalBody
              form={form}
              comprehensive_question_form={comprehensive_question_form}
              formName={formName}
              handleOnSubmitForm={handleOnSubmitForm}
              difficultyLevel={questionBankDropdownList?.data?.difficulty_level}
              handleRadioChange={handleRadioChange}
              questionTypes={questionBankDropdownList?.data?.question_types}
              handleCheckBoxChange={handleCheckBoxChange}
              initialValues={initialValues}
              handleAddOptions={handleAddOptions}
              handleOptionChange={handleOptionChange}
              isDeleteAction={false}
              handleOnCancelSubModal={handleOnCancelSubModal}
              toggleSubModal={toggleSubModal}
              isSubModalOpen={isSubModalOpen}
              handleAddSubQuestion={handleAddSubQuestion}
              handleEditSubQuestion={handleEditSubQuestion}
              handleSubModalSubmit={handleSubModalSubmit}
              subQuestions={subQuestions}
              editingIndex={editingIndex}
              handleSubQuestionType={handleSubQuestionType}
              subQuestionType={subQuestionType}
              subOptions={subOptions}
              handleDeleteSubQuestion={handleDeleteSubQuestion}
              handleButtonClick={handleButtonClick}
              handleRemoveOption={handleRemoveOption}
            />
          ) : (
            <QuestionBankModalBody
              form={form}
              formName={formName}
              handleOnSubmitForm={isDeleteAction ? handleOnDelete : handleOnSubmitForm}
              difficultyLevel={questionBankDropdownList?.data?.difficulty_level}
              options={options}
              handleRadioChange={handleRadioChange}
              questionType={showQuestionBank?.question_type ?? ""}
              handleCheckBoxChange={handleCheckBoxChange}
              isDeleteAction={isDeleteAction}
              initialValues={initialValues}
              handleButtonClick={handleButtonClick}
              isComprehensiveQuestion={false}
              handleRemoveOption={handleRemoveOption}
              handleAddOptions={handleAddOptions}
            />
          )}
        </NewCustomActionPopoverComponent>
      )}
    </>
  );
};
export default ActionPopoverContainer;
