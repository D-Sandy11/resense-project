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
  questionType,
  handleAddOptions,
  questionBankDropdownList,
  handleButtonClick,
  handleOnCancelSubModal,
  isSubModalOpen,
  handleAddSubQuestion,
  handleSubModalSubmit,
  subQuestions,
  sub_question_form,
  handleDeleteSubQuestion,
  handleRemoveOption,
  handleSetOptions,
  handleOptionChange,
}) => {
  const [selectedQuestionType, setSelectedQuestionType] = useState<string | undefined>(undefined);

  const handleSelect = (value: string) => {
    form.resetFields();
    setSelectedQuestionType(value);
    handleSetOptions(value);
    onDropdownChange(value);
  };

  return (
    <AntdFlex vertical={true}>
      <AntdFlex vertical={true} gap={22}>
        <AntdTypography.Text className="fs-5 fw-medium">
          {translator("questionBank.selecttionAndAssignment")}
        </AntdTypography.Text>
        <AntdRow gutter={152} className="px-0.5">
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

      {selectedQuestionType &&
        (questionType === COMPREHENSION ? (
          <ComprehensiveQuestionModalBody
            form={form}
            sub_question_form={sub_question_form}
            formName={FORM}
            handleOnSubmitForm={handleOnSubmitForm}
            difficultyLevel={questionBankDropdownList?.difficulty_level}
            questionTypes={questionBankDropdownList?.question_types}
            initialValues={initialValue}
            handleAddOptions={handleAddOptions}
            isDeleteAction={false}
            handleOnCancelSubModal={handleOnCancelSubModal}
            isSubModalOpen={isSubModalOpen}
            handleAddSubQuestion={handleAddSubQuestion}
            handleSubModalSubmit={handleSubModalSubmit}
            subQuestions={subQuestions}
            handleDeleteSubQuestion={handleDeleteSubQuestion}
            handleButtonClick={handleButtonClick}
            handleSetOptions={handleSetOptions}
            options={options}
            handleRemoveOption={handleRemoveOption}
            handleOptionChange={handleOptionChange}
          />
        ) : (
          <QuestionBankModalBody
            form={form}
            formName={FORM}
            handleOnSubmitForm={handleOnSubmitForm}
            difficultyLevel={questionBankDropdownList?.difficulty_level}
            options={options}
            questionType={questionType}
            initialValues={initialValue}
            handleAddOptions={handleAddOptions}
            isDeleteAction={false}
            handleButtonClick={handleButtonClick}
            handleRemoveOption={handleRemoveOption}
            isSubQuestion={false}
            isEditSubQuestion={false}
            handleOptionChange={handleOptionChange}
          />
        ))}
    </AntdFlex>
  );
};

export default QuestionTypeModalBody;
