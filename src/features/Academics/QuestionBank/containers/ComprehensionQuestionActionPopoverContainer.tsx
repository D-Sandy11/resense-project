import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import QuestionBankModalBody from "@/features/Academics/QuestionBank/components/QuestionBankModalBody.tsx";
import DifficultyLevelContainer from "@/features/Academics/QuestionBank/DifficultyLevel/containers/index";

import { AntdForm } from "@/core/AntdWrappers";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import { programActionList } from "@/features/Academics/QuestionBank/utils";

import { IDropdownValues, ISubQuestion } from "@/features/Academics/QuestionBank/QuestionBank";
import {
  DELETE,
  DIFFICULTY_LEVEL_ROUTE,
  SUB_QUESTION_DELETE_FORM,
  SUB_QUESTION_UPDATE_FORM,
} from "@/features/Academics/QuestionBank/constant";
import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";

interface IComprehensionQuestionActionPopoverContainer {
  item: ISubQuestion;
  difficultyLevel: IDropdownValues[];
  handleSubModalSubmit: (subQuestionData: ISubQuestion, isSubQuestion: boolean, editingIndex: number | null) => void;
  handleDeleteSubQuestion: (indexToDelete: number) => void;
  index: number;
}

const { DIFFICULTY_LEVEL } = ACADEMICS_ROUTES;
const ComprehensionQuestionActionPopoverContainer: React.FC<IComprehensionQuestionActionPopoverContainer> = ({
  item,
  difficultyLevel,
  handleSubModalSubmit,
  handleDeleteSubQuestion,
  index,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath: string = location.pathname.split("/").pop() ?? "";

  const [form] = AntdForm.useForm();

  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  const [options, setOptions] = useState<{ [key: string]: string } | undefined>({ a: "" });

  const isDeleteAction = selectedAction === DELETE;
  const formName = isDeleteAction ? SUB_QUESTION_DELETE_FORM : SUB_QUESTION_UPDATE_FORM;

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const handleOnSubmitForm = async (values: ISubQuestion) => {
    handleSubModalSubmit(values, true, index);
    form.resetFields();
    toggleModal();
  };

  const handleOnDelete = async () => {
    handleDeleteSubQuestion(index);
    toggleModal();
  };

  const handleButtonClick = () => {
    navigate(DIFFICULTY_LEVEL);
  };

  const handleAddOptions = (isSubQuestion = false) => {
    const keys = Object.keys(options || {});
    const nextKey = (keys.length + 1).toString();
    const updatedOptions = { ...options, [nextKey]: "" };
    setOptions(updatedOptions);
    if (isSubQuestion) form.setFieldsValue({ options: updatedOptions });
  };

  const handleRemoveOption = (key: string, isSubQuestion = false) => {
    const updatedOptions: Record<string, string> = { ...options };
    delete updatedOptions[key];
    const reorderedOptions: Record<string, string> = {};
    Object.values(updatedOptions).forEach((value, index) => {
      reorderedOptions[String(index + 1)] = value;
    });

    setOptions(reorderedOptions);
    if (isSubQuestion) form.setFieldsValue({ options: reorderedOptions });
  };

  const handleOptionChange = (key: string, newValue: string) => {
    setOptions((prevOptions) => ({
      ...prevOptions,
      [key]: newValue,
    }));
  };

  useEffect(() => {
    if (item) {
      setOptions(item.options);
    }
  }, [isModalOpen]);

  return (
    <>
      {currentPath === DIFFICULTY_LEVEL_ROUTE ? (
        <DifficultyLevelContainer />
      ) : (
        <NewCustomActionPopoverComponent
          formName={`${formName}_${index}`}
          actionListArray={programActionList}
          form={form}
          isOpen={isOpen}
          togglePopoverOpen={togglePopoverOpen}
          isModalOpen={isModalOpen}
          toggleModal={toggleModal}
          selectedAction={selectedAction || ""}
          setSelectedAction={setSelectedAction}
          className={!isDeleteAction ? "rs-org-modal rs-org-modal-md scrollable-modal" : "rs-org-modal rs-org-modal-sm"}
        >
          <QuestionBankModalBody
            form={form}
            formName={`${formName}_${index}`}
            handleOnSubmitForm={isDeleteAction ? handleOnDelete : handleOnSubmitForm}
            difficultyLevel={difficultyLevel}
            options={options}
            questionType={item?.question_type ?? ""}
            isDeleteAction={isDeleteAction}
            initialValues={item}
            handleButtonClick={handleButtonClick}
            isSubQuestion={true}
            isEditSubQuestion={true}
            handleRemoveOption={handleRemoveOption}
            handleAddOptions={handleAddOptions}
            handleOptionChange={handleOptionChange}
          />
        </NewCustomActionPopoverComponent>
      )}
    </>
  );
};
export default ComprehensionQuestionActionPopoverContainer;
