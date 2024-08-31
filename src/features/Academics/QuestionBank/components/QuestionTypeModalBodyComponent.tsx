import React, { useState } from "react";

import QuestionBankModalBody from "@/features/Academics/QuestionBank/components/QuestionBankModalBody";
import ComprehensiveQuestionModalBody from "@/features/Academics/QuestionBank/components/ComprehensiveQuestionModalBody";

import { AntdRow, AntdCol, AntdSelect, AntdFlex, AntdDivider, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import { initialValue } from "@/features/Academics/QuestionBank/utils";

import { IQuestionTypeModalBody } from "@/features/Academics/QuestionBank/QuestionBank";
import { FORM, QUESTION_TYPE } from "@/features/Academics/QuestionBank/constant";

const { COMPREHENSION } = QUESTION_TYPE;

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
  handleRemoveOption,
  handleSetOptions,
}) => {
  const [selectedQuestionType, setSelectedQuestionType] = useState<string | undefined>(undefined);

  const handleSelect = (value: string) => {
    setSelectedQuestionType(value);
    onDropdownChange(value);
  };

  return (
    <AntdFlex vertical={true}>
      <AntdFlex vertical={true} gap={12}>
        <AntdTypography.Text className="fs-5 fw-medium">
          {translator("questionBank.selecttionAndAssignment")}
        </AntdTypography.Text>
        <AntdRow gutter={152}>
          <AntdCol span={8}>
            <CustomAsteriskMark value={translator("questionBank.questionType")} />
            <AntdSelect
              placeholder={translator("questionBank.selectQuestionType")}
              options={questionTypes}
              onChange={handleSelect}
              className="wp100"
            />
          </AntdCol>
          <AntdCol span={8}>
            <CustomAsteriskMark value={translator("questionBank.assignCourse")} />
            <AntdSelect
              placeholder={translator("questionBank.selectCourse")}
              onChange={handleSelect}
              className="wp100"
              disabled
            />
          </AntdCol>
        </AntdRow>
      </AntdFlex>
      <AntdDivider />

      <AntdFlex vertical={true} gap={12}>
        {selectedQuestionType &&
          (questionType === COMPREHENSION ? (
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
              handleSetOptions={handleSetOptions}
              options={options}
              handleRemoveOption={handleRemoveOption}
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
              handleButtonClick={handleButtonClick}
              handleRemoveOption={handleRemoveOption}
              isComprehensiveQuestion={false}
            />
          ))}
      </AntdFlex>
    </AntdFlex>
  );
};

export default QuestionTypeModalBody;
