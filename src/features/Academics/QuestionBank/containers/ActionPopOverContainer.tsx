import React from "react";

import { AntdForm } from "@/core/AntdWrappers";

import {
  IQuestionBankApiCreateResponse,
  IQuestionBankApiResponseAttributes,
  IQuestionBankApiResponseData,
  IQuestionBankEditApiRequestData,
  ISubQuestion,
} from "../QuestionBank";
import { useEffect, useState } from "react";
import {
  useDeleteQuestionBankMutation,
  useFetchQuestionBankDropdownListQuery,
  useShowQuestionBankQuery,
  useUpdateQuestionBankMutation,
} from "../api";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import { getOptionsByType, initialValue, programActionList, updatedInitialValues } from "../utils";
import QuestionBankModalBody from "../components/QuestionBankModalBody";
import { DELETE, DELETE_FORM, DIFFICULTY_LEVEL_ROUTE, UPDATE_FORM } from "../constant";
import { skipToken } from "@reduxjs/toolkit/query";
import ComprehensiveQuestionModalBody from "../components/ComprehensiveQuestionModalBody";
import { useLocation, useNavigate } from "react-router-dom";
import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";
import DifficultyLevelContainer from "../DifficultyLevel/containers";
// import ComprehensiveQuestionModalBody from "../components/ComprehensiveQuestionModalBody";

interface IActionPopoverContainer {
  item?: IQuestionBankApiResponseData;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  const { DIFFICULTY_LEVEL } = ACADEMICS_ROUTES;

  const navigate = useNavigate();
  const location = useLocation();
  const currentPath: string = location.pathname.split("/").pop() ?? "";

  // Create form instance
  const [form] = AntdForm.useForm();
  const [comprehensive_question_form] = AntdForm.useForm();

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
      item?.attributes.question_type === "comprehension"
        ? {
            question_bank: {
              parent_question: {
                question: values.question,
              },
              sub_questions: subQuestions.map((subQuestion) => ({
                uid: subQuestion.uid,
                question_type: subQuestion.question_type,
                question: subQuestion.question,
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

  const [options, setOptions] = useState<{ [key: string]: string } | undefined>({ a: "" });
  const [answer, setAnswer] = useState<string[]>();

  useEffect(() => {
    if (showQuestionBank) {
      setOptions(showQuestionBank?.options);
      setAnswer(showQuestionBank.correct_answer);
    }
  }, [showQuestionBank]);

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedKey = e.target.value;
    setAnswer([selectedKey]);
  };
  const handleCheckBoxChange = (selectedKey: string) => {
    setAnswer((prevAnswers) => {
      // Check if the selected key is already in the list
      if (prevAnswers?.includes(selectedKey)) {
        // Remove the key if it already exists (uncheck)
        return prevAnswers.filter((key) => key !== selectedKey);
      } else {
        // Append the key if it does not exist (check)
        return [...(prevAnswers ?? ""), selectedKey];
      }
    });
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

  const OpenDifficultyModel = () => {
    toggleModal();
    // setShowDifficultyLevel(true);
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

  const handleSubModalSubmit = (subQuestionData: IQuestionBankApiCreateResponse) => {
    // Add the subQuestionType to the subQuestionData and ensure `uid` is preserved or created
    const updatedSubQuestionData = {
      ...subQuestionData,
      question_type: subQuestionType, // Ensure the question_type is correctly set
      uid: editingIndex !== null ? subQuestions[editingIndex]?.uid : subQuestionData.uid || Math.random().toString(8), // Preserve or create `uid`
    };

    if (editingIndex !== null) {
      // If editing, replace the existing sub-question with the new data
      const updatedSubQuestions = [...subQuestions];
      updatedSubQuestions[editingIndex] = updatedSubQuestionData;
      setSubQuestions(updatedSubQuestions);
    } else {
      // If adding a new sub-question, append it to the array
      setSubQuestions([...subQuestions, updatedSubQuestionData]);
    }

    handleOnCancelSubModal(); // Close the sub-modal after adding/editing
  };

  const handleSubQuestionType = (value: string) => {
    setSubQuestionType(value);
  };

  useEffect(() => {
    setSubOptions(getOptionsByType(subQuestionType));
  }, [subQuestionType]);

  const handleDeleteSubQuestion = (indexToDelete: number) => {
    const updatedSubQuestions = subQuestions.filter((_, index) => index !== indexToDelete);
    setSubQuestions(updatedSubQuestions);
  };

  // Route path change effect

  const handleButtonClick = () => {
    navigate(DIFFICULTY_LEVEL); // Replace with your desired route
  };

  return (
    <>
      {currentPath === DIFFICULTY_LEVEL_ROUTE ? (
        <DifficultyLevelContainer />
      ) : (
        <NewCustomActionPopoverComponent
          formName={formName}
          actionListArray={programActionList}
          form={item?.attributes.question_type === "comprehension" ? comprehensive_question_form : form}
          isOpen={isOpen}
          togglePopoverOpen={togglePopoverOpen}
          isModalOpen={isModalOpen}
          toggleModal={toggleModal}
          selectedAction={selectedAction || ""}
          setSelectedAction={setSelectedAction}
          className={!isDeleteAction ? "full-screen-modal" : "rs-org-modal rs-org-modal-sm"}
        >
          {item?.attributes.question_type === "comprehension" ? (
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
              OpenDifficultyModel={OpenDifficultyModel}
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
              IsStepsHeaderVisible={false}
              handleButtonClick={handleButtonClick}
            />
          )}
        </NewCustomActionPopoverComponent>
      )}
    </>
  );
};
export default ActionPopoverContainer;
