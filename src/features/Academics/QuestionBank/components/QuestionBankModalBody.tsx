import React from "react";

import {
  Context,
  Bold,
  Essentials,
  Italic,
  Paragraph,
  ContextWatchdog,
  Autoformat,
  Base64UploadAdapter,
  BlockQuote,
  CKFinder,
  CKFinderUploadAdapter,
  Heading,
  Image, // Added Image plugin
  ImageCaption,
  ImageResize,
  ImageStyle,
  ImageToolbar,
  ImageUpload,
  Indent,
  IndentBlock,
  Link,
  List,
  MediaEmbed,
  Mention,
  PasteFromOffice,
  PictureEditing,
  Table,
  TableColumnResize,
  TableToolbar,
  TextTransformation,
  Underline,
  InlineEditor,
} from "ckeditor5";
import { CKEditor, CKEditorContext } from "@ckeditor/ckeditor5-react";

import "ckeditor5/ckeditor5.css";
import {
  AntdButton,
  AntdCard,
  AntdCol,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRadio,
  AntdRow,
  AntdSelect,
  AntdTypography,
  Steps,
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { IQuestionBankModalBody } from "../QuestionBank";
import Checkbox from "antd/es/checkbox/Checkbox";
import { humanizeText } from "@/utils/textUtils";
import { PlusOutlined, SettingOutlined } from "@/core/AntdIconsWrappers";
const { Text } = AntdTypography;
const { Item } = AntdForm;

const QuestionBankModalBody: React.FC<IQuestionBankModalBody> = ({
  form,
  formName,
  difficultyLevel,
  handleOnSubmitForm,
  options,
  handleRadioChange,
  questionType,
  handleCheckBoxChange,
  isDeleteAction,
  initialValues,
  handleAddOptions,
  handleOptionChange,
  IsStepsHeaderVisible,
  handleButtonClick,
}) => {
  return (
    <AntdForm form={form} layout="vertical" initialValues={initialValues} name={formName} onFinish={handleOnSubmitForm}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {humanizeText("xyz")} ?
          </Text>
        </AntdFlex>
      ) : (
        <>
          {IsStepsHeaderVisible && (
            <AntdFlex className="rs-org-steps-wrap rs-org-fixed-steps bg-light">
              <Steps
                className="rs-org-steps align-center"
                size="small"
                current={1}
                items={[
                  { title: translator("questionBank.modal.selectQuestionType") },
                  { title: translator("questionBank.modal.addQuestionContent") },
                ]}
              />
            </AntdFlex>
          )}
          <AntdFlex vertical className="pt-3.5">
            <CustomAsteriskMark value={translator("questionBank.question")} />
            <AntdRow gutter={50}>
              <AntdCol
                span={24}
                style={{
                  border: "0.5px solid #d9d9d9", // Adding a light gray border
                }}
              >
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
                        plugins: [
                          Autoformat,
                          BlockQuote,
                          Bold,
                          CKFinder,
                          CKFinderUploadAdapter,
                          Essentials,
                          Heading,
                          Image, // Ensure Image plugin is loaded
                          ImageCaption,
                          ImageResize,
                          ImageStyle,
                          ImageToolbar,
                          ImageUpload,
                          Base64UploadAdapter,
                          Indent,
                          IndentBlock,
                          Italic,
                          Link,
                          List,
                          MediaEmbed,
                          Mention,
                          Paragraph,
                          PasteFromOffice,
                          PictureEditing,
                          Table,
                          TableColumnResize,
                          TableToolbar,
                          TextTransformation,
                          Underline,
                        ],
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
            <CustomAsteriskMark value={translator("questionBank.difficultyLevel")} />
            <AntdRow gutter={50}>
              <AntdCol span={8}>
                <Item
                  name="difficulty_level_uid"
                  rules={[
                    {
                      required: true,
                      message: translator("questionBank.validations.difficultyLevel"),
                    },
                  ]}
                >
                  <AntdSelect
                    value={initialValues.difficulty_level_uid}
                    placeholder={translator("questionBank.selectDifficultyLevel")}
                    options={difficultyLevel}
                    className="wp100"
                  />
                </Item>
              </AntdCol>
              <AntdCol span={8}>
                <AntdButton
                  className="rs-org-btn-icon"
                  type="link"
                  icon={<SettingOutlined />}
                  onClick={handleButtonClick}
                />
              </AntdCol>
            </AntdRow>

            {(questionType === "multiple_choice" ||
              questionType === "true_false" ||
              questionType === "multiple_response") && (
              <AntdFlex vertical gap={22}>
                <CustomAsteriskMark value={translator("questionBank.answerOption")} />
                <AntdCard
                  className="rs-ord-add-card"
                  title={translator("visiosnAndMission.universityOrInstitue.mission_components")}
                >
                  <AntdFlex vertical>
                    <AntdRadio.Group onChange={handleRadioChange}>
                      {Object.entries(options ?? {}).map(([key, value]) => (
                        <AntdFlex key={key} className="rs-ord-add-card-list px-1 py-0.75" gap={12}>
                          <AntdFlex gap={12} className="wp100 flex-1">
                            <Item
                              className="wp100 mb-0"
                              name={["options", key]}
                              rules={[{ required: true, message: translator("questionBank.validations.options") }]}
                            >
                              <AntdInput
                                placeholder={`${translator("questionBank.option")} ${key.toUpperCase()}`}
                                defaultValue={value}
                                value={value}
                                onChange={(e) => handleOptionChange?.(key, e.target.value)}
                              />
                            </Item>
                          </AntdFlex>
                          <AntdFlex align="center">
                            {questionType === "multiple_choice" || questionType === "true_false" ? (
                              <AntdRadio value={key} key={key} />
                            ) : (
                              <Checkbox
                                value={key}
                                onChange={() => handleCheckBoxChange(key)}
                                checked={initialValues.correct_answer?.includes(key)}
                              />
                            )}
                          </AntdFlex>
                        </AntdFlex>
                      ))}
                    </AntdRadio.Group>

                    {(questionType === "multiple_choice" || questionType === "multiple_response") && (
                      <AntdFlex className="rs-ord-add-card-footer px-1 py-0.25">
                        <AntdButton
                          type="primary"
                          className="footer-action-btn mr-0.5 text-light"
                          icon={<PlusOutlined />}
                          onClick={handleAddOptions}
                        />
                        <AntdTypography.Text className="fs-3 footer-text">Add</AntdTypography.Text>
                      </AntdFlex>
                    )}
                  </AntdFlex>
                </AntdCard>
              </AntdFlex>
            )}

            {questionType === "essay" && (
              <AntdFlex vertical gap={22}>
                <CustomAsteriskMark value={translator("questionBank.refernceAnswer")} />
                {Object.entries(options ?? {}).map(([key]) => (
                  <Item
                    name={["options", key]}
                    key={key}
                    rules={[{ required: true, message: translator("questionBank.validations.refrence_answer") }]}
                  >
                    <AntdInput.TextArea
                      rows={4}
                      maxLength={500}
                      // value={value}
                      onChange={(e) => handleOptionChange?.("a", e.target.value)}
                    />
                  </Item>
                ))}
              </AntdFlex>
            )}
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default QuestionBankModalBody;
