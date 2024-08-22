/* eslint-disable react/prop-types */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AntdForm } from "@/core/AntdWrappers";

import {
  IQuestionBankApiRequestData,
  IQuestionBankApiResponseAttributes,
  IQuestionBankApiResponseData,
} from "../QuestionBank";
import { useAppDispatch } from "@/redux/reduxHooks";
import { useEffect, useState } from "react";
import {
  useDeleteQuestionBankMutation,
  useFetchQuestionBankDropdownListQuery,
  useShowQuestionBankQuery,
  useUpdateQuestionBankMutation,
} from "../api";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import { initialValue, programActionList, updatedInitialValues } from "../utils";
import QuestionBankModalBody from "../components/CreateQuestionBankModalBody";
import { DELETE, DELETE_FORM, UPDATE_FORM } from "../constant";
import { skipToken } from "@reduxjs/toolkit/query";

interface IActionPopoverContainer {
  item: IQuestionBankApiResponseData;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  // Create form instance
  const [form] = AntdForm.useForm();
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  const isDeleteAction = selectedAction === DELETE;
  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const [initialValues, setInitialValues] = useState<IQuestionBankApiResponseAttributes | undefined>(initialValue);

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [updateQuestionBank] = useUpdateQuestionBankMutation();
  const [deleteQuestionBankMutation] = useDeleteQuestionBankMutation();
  const { data } = useShowQuestionBankQuery(isModalOpen ? { uid: item.attributes.uid } : skipToken);

  const showCourseCategory = data?.data?.attributes;

  const { data: questionBankDropdownList } = useFetchQuestionBankDropdownListQuery();

  const handleOnSubmitForm = async (values) => {
    const questionBankData: IQuestionBankApiRequestData = {
      question_bank: {
        difficulty_level_uid: values.difficulty_level_uid,
        question_type: values.questionType,
        correct_answer: values.correct_answer,
        options: values.options,
        question: values.question,
      },
    };
    const response = await updateQuestionBank({
      id: item.attributes.uid,
      data: questionBankData,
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

  useEffect(() => {
    const newInitialValues = updatedInitialValues(showCourseCategory);
    setInitialValues(newInitialValues);

    form.setFieldsValue(newInitialValues);
  }, [showCourseCategory, form]);

  const [options, setOptions] = useState({ a: "" });
  const [answer, setAnswer] = useState<any>([]);

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedKey = e.target.value;
    setAnswer([selectedKey]);
  };

  const handleCheckBoxChange = (selectedKey: string[]) => {
    setAnswer(selectedKey);
  };

  useEffect(() => {
    if (showCourseCategory) {
      setOptions(showCourseCategory?.options);
      setAnswer(showCourseCategory.correct_answer);
    }
  }, [showCourseCategory]);

  return (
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
      className={!isDeleteAction ? "rs-org-modal rs-org-modal-md" : "rs-org-modal rs-org-modal-sm"}
    >
      <QuestionBankModalBody
        form={form}
        formName={formName}
        handleOnSubmitForm={isDeleteAction ? handleOnDelete : handleOnSubmitForm}
        difficultyLevel={questionBankDropdownList?.data?.difficulty_level}
        options={options}
        answer={answer}
        handleRadioChange={handleRadioChange}
        questionType={showCourseCategory?.question_type}
        handleCheckBoxChange={handleCheckBoxChange}
        isDeleteAction={isDeleteAction}
        initialValues={initialValues}
      />
    </NewCustomActionPopoverComponent>
  );
};
export default ActionPopoverContainer;
