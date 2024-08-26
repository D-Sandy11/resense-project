import React from "react";

import {
  ClassicEditor,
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
} from "ckeditor5";
import { CKEditor, CKEditorContext } from "@ckeditor/ckeditor5-react";

import "ckeditor5/ckeditor5.css";
import {
  AntdButton,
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
import Group from "antd/es/checkbox/Group";
import Checkbox from "antd/es/checkbox/Checkbox";
import { humanizeText } from "@/utils/textUtils";
import { SettingOutlined } from "@/core/AntdIconsWrappers";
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
  OpenDifficultyModel,
  IsStepsHeaderVisible,
}) => {
  console.log(questionType);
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
            <AntdFlex className="rs-org-steps-wrap py-1">
              <Steps
                className="rs-org-steps align-center jst-center"
                size="small"
                current={1}
                items={[
                  { title: translator("questionBank.modal.selectQuestionType") },
                  { title: translator("questionBank.modal.addQuestionContent") },
                ]}
              />
            </AntdFlex>
          )}
          <Item
            name="question"
            initialValue={initialValues?.question}
            rules={[{ required: true, message: translator("questionBank.validations.question") }]}
          >
            <CKEditorContext context={Context} contextWatchdog={ContextWatchdog}>
              <CustomAsteriskMark value={translator("questionBank.question")} />

              <CKEditor
                editor={ClassicEditor}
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
                  toolbar: [
                    "undo",
                    "redo",
                    "|",
                    "heading",
                    "|",
                    "bold",
                    "italic",
                    "underline",
                    "|",
                    "link",
                    "uploadImage",
                    "insertTable",
                    "blockQuote",
                    "mediaEmbed",
                    "|",
                    "bulletedList",
                    "numberedList",
                    "|",
                    "outdent",
                    "indent",
                  ],
                }}
                onChange={(event, editor) => {
                  const data = editor.getData();
                  form.setFieldsValue({ question: data });
                  console.log(event);
                }}
              />
            </CKEditorContext>
          </Item>
          <AntdRow>
            <AntdCol>
              <CustomAsteriskMark value={translator("questionBank.difficultyLevel")} />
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
                  placeholder={translator("questionBank.selectDifficultyLevel")}
                  options={difficultyLevel}
                  className="wp100"
                />
              </Item>
            </AntdCol>
            <AntdCol>
              <AntdButton
                className="rs-org-btn-icon"
                type="link"
                icon={<SettingOutlined />}
                onClick={OpenDifficultyModel}
              />
            </AntdCol>
          </AntdRow>

          {(questionType === "multiple_choice" ||
            questionType === "true_false" ||
            questionType == "multiple_response") && (
            <AntdFlex vertical gap={22}>
              <CustomAsteriskMark value={translator("questionBank.answerOption")} />

              {Object.entries(options ?? {}).map(([key]) => (
                <AntdRow gutter={20} className="px-0.5" key={key}>
                  <AntdCol>
                    <Text className="fs-5 fw-medium">{`${translator("questionBank.option")} ${key.toUpperCase()}`}</Text>{" "}
                  </AntdCol>
                  <AntdCol span={16}>
                    <Item
                      name={["options", key]}
                      rules={[{ required: true, message: translator("questionBank.validations.options") }]}
                    >
                      <AntdInput.TextArea
                        rows={4}
                        maxLength={500}
                        onChange={(e) => handleOptionChange?.(key, e.target.value)}
                      />
                    </Item>
                  </AntdCol>
                </AntdRow>
              ))}

              {(questionType === "multiple_choice" || questionType === "multiple_response") && (
                <AntdRow>
                  <AntdButton type="primary" onClick={handleAddOptions}>
                    {translator("questionBank.addNewOption")}
                  </AntdButton>
                </AntdRow>
              )}

              <AntdRow>
                <CustomAsteriskMark value={translator("questionBank.rightAnswer")} />
                {questionType === "multiple_choice" || questionType === "true_false" ? (
                  <Item
                    name="correct_answer"
                    initialValue={initialValues?.correct_answer?.at(0)}
                    rules={[{ required: true, message: translator("questionBank.validations.correct_answer") }]}
                  >
                    <AntdRadio.Group onChange={handleRadioChange} value={initialValues?.correct_answer?.at(0)}>
                      {Object.keys(options ?? {}).map((key) => (
                        <AntdRadio value={key} key={key}>
                          {`${translator("questionBank.option")} ${key.toUpperCase()}`}
                        </AntdRadio>
                      ))}
                    </AntdRadio.Group>
                  </Item>
                ) : (
                  <Item
                    name="correct_answer"
                    initialValue={initialValues?.correct_answer}
                    rules={[{ required: true, message: translator("questionBank.validations.correct_answer") }]}
                  >
                    <Group onChange={handleCheckBoxChange} value={initialValues?.correct_answer}>
                      {Object.keys(options ?? {}).map((key) => (
                        <Checkbox value={key} key={key}>
                          {`${translator("questionBank.option")} ${key.toUpperCase()}`}
                        </Checkbox>
                      ))}
                    </Group>
                  </Item>
                )}
              </AntdRow>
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
        </>
      )}
    </AntdForm>
  );
};

export default QuestionBankModalBody;
