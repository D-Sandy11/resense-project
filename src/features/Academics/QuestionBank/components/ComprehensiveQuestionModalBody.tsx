import React from "react";
import {
  Context,
  Bold,
  Italic,
  ContextWatchdog,
  Heading,
  Image, // Added Image plugin
  Link,
  Underline,
  InlineEditor,
} from "ckeditor5";
import { CKEditor, CKEditorContext } from "@ckeditor/ckeditor5-react";
import Group from "antd/es/checkbox/Group";
import { Checkbox } from "antd";

import QuestionBankModalBody from "@/features/Academics/QuestionBank/components/QuestionBankModalBody";

import {
  AntdButton,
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
import translator from "@/i18n/translator";
import CustomModal from "@/shared/CustomModal";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import { initialValue, stripHtmlTags } from "@/features/Academics/QuestionBank/utils";
import { humanizeText } from "@/utils/textUtils";

import { FORM } from "@/features/Academics/QuestionBank/constant";
import { IComprehensiveQuestionModalBody } from "@/features/Academics/QuestionBank/QuestionBank";

import "ckeditor5/ckeditor5.css";

const { Text } = AntdTypography;
const { Item } = AntdForm;
const { Panel } = AntdCollapse;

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
              <AntdTypography.Text className="fs-5 fw-medium">{translator("questionBank.detail")}</AntdTypography.Text>
              <AntdRow gutter={152}>
                <AntdCol span={24}>
                  <Item
                    name="question"
                    initialValue={initialValues?.question}
                    rules={[{ required: true, message: translator("questionBank.validations.question") }]}
                  >
                    <CKEditorContext context={Context} contextWatchdog={ContextWatchdog}>
                      <CKEditor
                        editor={InlineEditor}
                        data={initialValues?.question}
                        config={{
                          plugins: [Bold, Heading, Image, Italic, Link, Underline],
                          toolbar: ["bold", "italic", "underline", "link"],
                        }}
                        onChange={(event, editor) => {
                          const data = editor.getData();
                          form.setFieldsValue({ question: data });
                          console.log(event);
                        }}
                      />
                    </CKEditorContext>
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
                          {stripHtmlTags(item.question ?? "")}
                        </Text>
                      </AntdSpace>
                      {/* <ActionPopoverContainer item={item} /> */}
                    </AntdFlex>
                  }
                  key={index}
                >
                  <AntdFlex vertical className="collapse-card-list">
                    <AntdFlex vertical className="collapse-card-body">
                      <CustomAsteriskMark value={translator("questionBank.question")} />
                      <Text className="fs-4">{stripHtmlTags(item.question ?? "")}</Text>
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
                          {item.question_type === "multiple_choice" || item.question_type === "true_false" ? (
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
                                  <Checkbox value={key} key={key} checked={item.correct_answer?.includes(key)}>
                                    {`${translator("questionBank.option")} ${key.toUpperCase()}`}
                                  </Checkbox>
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
