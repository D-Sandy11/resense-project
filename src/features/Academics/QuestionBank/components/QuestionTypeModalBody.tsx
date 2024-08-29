import React, { useState } from "react";

import { AntdRow, AntdCol, AntdSelect, AntdFlex, Steps } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { IQuestionTypeModalBody } from "../QuestionBank";
import QuestionBankModalBody from "./QuestionBankModalBody";
import { initialValue } from "../utils";
import { FORM } from "../constant";
import ComprehensiveQuestionModalBody from "./ComprehensiveQuestionModalBody";

const QuestionTypeModalBody: React.FC<IQuestionTypeModalBody> = ({
  questionTypes,
  onDropdownChange,
  form,
  handleOnSubmitForm,
  options,
  handleRadioChange,
  questionType,
  handleCheckBoxChange,
  handleAddOptions,
  handleOptionChange,
  IsStepsHeaderVisible,
  questionBankDropdownList,
  handleButtonClick,
  handleOnCancelSubModal,
  toggleSubModal,
  isSubModalOpen,
  handleAddSubQuestion,
  handleEditSubQuestion,
  handleSubModalSubmit,
  subQuestions,
  editingIndex,
  comprehensive_question_form,
  handleSubQuestionType,
  subQuestionType,
  subOptions,
  handleDeleteSubQuestion,
}) => {
  const [selectedQuestionType, setSelectedQuestionType] = useState<string | undefined>(undefined);

  const handleSelect = (value: string) => {
    setSelectedQuestionType(value);
    onDropdownChange(value); // Callback for parent state handling
  };

  return (
    <AntdFlex vertical={true} gap={"middle"}>
      {IsStepsHeaderVisible && (
        <AntdFlex className="rs-org-steps-wrap rs-org-fixed-steps bg-light">
          <Steps
            className="rs-org-steps align-center"
            size="small"
            current={0}
            items={[
              { title: translator("questionBank.modal.selectQuestionType") },
              { title: translator("questionBank.modal.addQuestionContent") },
            ]}
          />
        </AntdFlex>
      )}

      <AntdRow gutter={[32, 32]} style={{ marginTop: "20px" }}>
        {/* Dropdown Section (30% width) */}
        <AntdCol span={7}>
          <AntdFlex vertical className="pt-3.5" style={{ paddingRight: "16px", borderRight: "1px solid #e8e8e8" }}>
            <CustomAsteriskMark value={translator("questionBank.questionType")} />
            <AntdSelect
              placeholder={translator("questionBank.selectQuestionType")}
              className="wp100 mt-2"
              options={questionTypes}
              onChange={handleSelect}
            />
          </AntdFlex>
        </AntdCol>

        {/* Form Section (70% width) */}
        <AntdCol span={17} style={{ paddingLeft: "16px" }}>
          {selectedQuestionType && questionType === "comprehension" ? (
            <ComprehensiveQuestionModalBody
              form={form}
              comprehensive_question_form={comprehensive_question_form}
              formName={FORM}
              handleOnSubmitForm={handleOnSubmitForm}
              difficultyLevel={questionBankDropdownList?.difficulty_level}
              handleRadioChange={handleRadioChange}
              questionTypes={questionBankDropdownList?.question_types}
              handleCheckBoxChange={handleCheckBoxChange}
              initialValues={initialValue}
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
            />
          ) : (
            <QuestionBankModalBody
              form={form}
              formName={FORM}
              handleOnSubmitForm={handleOnSubmitForm}
              difficultyLevel={questionBankDropdownList?.difficulty_level}
              options={options}
              handleRadioChange={handleRadioChange}
              questionType={questionType}
              handleCheckBoxChange={handleCheckBoxChange}
              initialValues={initialValue}
              handleAddOptions={handleAddOptions}
              handleOptionChange={handleOptionChange}
              isDeleteAction={false}
              IsStepsHeaderVisible={true}
              handleButtonClick={handleButtonClick}
            />
          )}
        </AntdCol>
      </AntdRow>
    </AntdFlex>
  );
};

export default QuestionTypeModalBody;
