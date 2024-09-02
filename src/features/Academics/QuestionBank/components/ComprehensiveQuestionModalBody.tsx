import React from "react";

import QuestionBankModalBody from "@/features/Academics/QuestionBank/components/QuestionBankModalBody";

import {
  AntdButton,
  AntdCheckbox,
  AntdCol,
  AntdCollapse,
  AntdDivider,
  AntdFlex,
  AntdForm,
  AntdRadio,
  AntdRow,
  AntdSpace,
  AntdTypography,
} from "@/core/AntdWrappers";
import Group from "antd/es/checkbox/Group";
import translator from "@/i18n/translator";
import CustomModal from "@/shared/CustomModal";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import CustomCkEditor from "@/shared/CustomCkEditor";

import { initialValue, extractPlainText } from "@/features/Academics/QuestionBank/utils";
import { humanizeText } from "@/utils/textUtils";

import { FORM, QUESTION_TYPE } from "@/features/Academics/QuestionBank/constant";
import { IComprehensiveQuestionModalBody } from "@/features/Academics/QuestionBank/QuestionBank";

const { Text } = AntdTypography;
const { Item } = AntdForm;
const { Panel } = AntdCollapse;

const { TRUE_FALSE, MULTIPLE_CHOICE } = QUESTION_TYPE;

const ComprehensiveQuestionModalBody: React.FC<IComprehensiveQuestionModalBody> = ({
  form,
  formName,
  difficultyLevel,
  handleOnSubmitForm,
  handleRadioChange,
  handleCheckBoxChange,
  isDeleteAction,
  initialValues,
  handleAddOptions,
  handleOptionChange,
  OpenDifficultyModel,
  questionTypes,
  isSubModalOpen,
  handleOnCancelSubModal,
  toggleSubModal,
  handleAddSubQuestion,
  handleSubModalSubmit,
  subQuestions,
  editingIndex,
  comprehensive_question_form,
  subQuestionType,
  handleButtonClick,
  handleSetOptions,
  options,
  handleRemoveOption,
}) => {
  return (
    <AntdForm
      form={comprehensive_question_form}
      layout="vertical"
      initialValues={initialValues}
      name={formName}
      onFinish={handleOnSubmitForm}
    >
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {humanizeText("xyz")}?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdFlex vertical={true}>
            <AntdFlex vertical={true} gap={12}>
              <Text className="fs-5 fw-medium">{translator("questionBank.detail")}</Text>
              <AntdRow gutter={152}>
                <AntdCol span={24}>
                  <Item
                    name="question"
                    initialValue={initialValues?.question}
                    rules={[{ required: true, message: translator("questionBank.validations.question") }]}
                  >
                    <CustomCkEditor
                      editorType={"Inline"}
                      data={initialValues?.question}
                      toolbar={["bold", "italic", "underline", "link"]}
                      onChange={(content) => {
                        form.setFieldsValue({ question: content });
                      }}
                    />
                  </Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
            <AntdDivider />
          </AntdFlex>

          <AntdRow>
            <AntdButton type="primary" onClick={handleAddSubQuestion}>
              {translator("questionBank.subQuestion")}
            </AntdButton>
          </AntdRow>

          <AntdFlex vertical className="flex-1 ovf-y">
            <AntdCollapse accordion className="rs-org-collapse vission-mission-collapse">
              {subQuestions.map((item, index) => (
                <Panel
                  header={
                    <AntdFlex className="rs-org-collapse-head" justify="space-between" align="middle" gap={20}>
                      <AntdSpace size={30} className="flex-1">
                        <Text className="rs-org-collapse-head-text fs-4 fw-medium">{`${item.question_type}`}</Text>
                        <Text className="rs-org-collapse-head-text fs-4 fw-medium">|</Text>
                        <Text className="rs-org-collapse-head-text fs-4 fw-medium">
                          {extractPlainText(item.question ?? "")}
                        </Text>
                      </AntdSpace>
                    </AntdFlex>
                  }
                  key={index}
                >
                  <AntdFlex vertical className="collapse-card-list">
                    <AntdFlex vertical className="collapse-card-body">
                      <CustomAsteriskMark value={translator("questionBank.question")} />
                      <Text className="fs-4">{extractPlainText(item.question ?? "")}</Text>
                      {Object.entries(item.options ?? {}).map(([key, value]) => (
                        <AntdFlex vertical={true} gap={12} key={key}>
                          <AntdRow gutter={60} key={key}>
                            <AntdCol>
                              <Text>{`${translator("questionBank.option")} ${key.toUpperCase()}`}</Text>
                            </AntdCol>
                            <AntdCol>
                              <Text>{value}</Text>
                            </AntdCol>
                          </AntdRow>
                        </AntdFlex>
                      ))}
                      <AntdRow>
                        <AntdCol>
                          <CustomAsteriskMark value={translator("questionBank.rightAnswer")} />
                        </AntdCol>
                        <AntdCol>
                          {item.question_type === MULTIPLE_CHOICE || item.question_type === TRUE_FALSE ? (
                            <Item
                              name="correct_answer"
                              rules={[
                                { required: true, message: translator("questionBank.validations.correct_answer") },
                              ]}
                            >
                              <AntdRadio.Group onChange={handleRadioChange}>
                                {Object.keys(item.options ?? {}).map((key) => (
                                  <AntdRadio value={key} key={key}>
                                    {`${translator("questionBank.option")} ${key.toUpperCase()}`}
                                  </AntdRadio>
                                ))}
                              </AntdRadio.Group>
                            </Item>
                          ) : (
                            <Item
                              name="correct_answer"
                              initialValue={item?.correct_answer}
                              rules={[
                                { required: true, message: translator("questionBank.validations.correct_answer") },
                              ]}
                            >
                              <Group value={item?.correct_answer}>
                                {Object.keys(item.options ?? {}).map((key) => (
                                  <AntdCheckbox value={key} key={key} checked={item.correct_answer?.includes(key)}>
                                    {`${translator("questionBank.option")} ${key.toUpperCase()}`}
                                  </AntdCheckbox>
                                ))}
                              </Group>
                            </Item>
                          )}
                        </AntdCol>
                      </AntdRow>
                    </AntdFlex>
                  </AntdFlex>
                </Panel>
              ))}
            </AntdCollapse>
          </AntdFlex>

          {isSubModalOpen && (
            <CustomModal
              className="rs-org-modal rs-org-modal-md"
              title={translator("questionBank.modal.createTitle")}
              isOpen={isSubModalOpen}
              footer={null}
              closable={false}
              primaryButtonText={translator("questionBank.modal.createButton")}
              cancelText={translator("questionBank.modal.cancelButton")}
              handlePrimaryButtonClick={form.submit}
              handleOnCancel={handleOnCancelSubModal}
            >
              <QuestionBankModalBody
                form={form}
                formName={FORM}
                handleOnSubmitForm={handleSubModalSubmit}
                difficultyLevel={difficultyLevel}
                options={editingIndex !== null ? subQuestions[editingIndex]?.options : options}
                handleRadioChange={handleRadioChange}
                questionType={editingIndex !== null ? subQuestions[editingIndex].question_type : subQuestionType}
                handleCheckBoxChange={handleCheckBoxChange}
                initialValues={editingIndex !== null ? subQuestions[editingIndex] : initialValue}
                handleAddOptions={handleAddOptions}
                handleOptionChange={handleOptionChange}
                isDeleteAction={false}
                OpenDifficultyModel={OpenDifficultyModel}
                isSubModalOpen={isSubModalOpen}
                toggleSubModal={toggleSubModal}
                handleOnCancelSubModal={handleOnCancelSubModal}
                handleButtonClick={handleButtonClick}
                isComprehensiveQuestion={true}
                questionTypes={questionTypes}
                handleSetOptions={handleSetOptions}
                handleRemoveOption={handleRemoveOption}
              />
            </CustomModal>
          )}
        </>
      )}
    </AntdForm>
  );
};

export default ComprehensiveQuestionModalBody;
