import React, { useEffect, useState } from "react";
import { CKEditor, CKEditorContext } from "@ckeditor/ckeditor5-react";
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
} from "@/core/AntdWrappers";
import { DeleteOutlined, SettingOutlined } from "@/core/AntdIconsWrappers";
import Checkbox from "antd/es/checkbox/Checkbox";
import Group from "antd/es/checkbox/Group";
import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import { humanizeText } from "@/utils/textUtils";

import { IQuestionBankModalBody } from "@/features/Academics/QuestionBank/QuestionBank";

import { themeConfig } from "@/ThemeConfig";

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
  handleButtonClick,
  handleRemoveOption,
  isComprehensiveQuestion,
  questionTypes,
  handleSetOptions,
}) => {
  const [subQuestionType, setSubQuestionType] = useState("");
  const handleSelect = (value: string) => {
    setSubQuestionType(value);
    handleSetOptions?.(subQuestionType);
  };
  useEffect(() => {
    handleSetOptions?.(subQuestionType);
  }, [subQuestionType]);

  return (
    <AntdForm form={form} layout="vertical" initialValues={initialValues} name={formName} onFinish={handleOnSubmitForm}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {humanizeText(initialValues?.question_type || "")} ?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdFlex vertical={true}>
            {isComprehensiveQuestion && (
              <AntdFlex vertical={true} gap={12}>
                <AntdTypography.Text className="fs-5 fw-medium">
                  {translator("questionBank.selecttionAndAssignment")}
                </AntdTypography.Text>

                <CustomAsteriskMark value={translator("questionBank.questionType")} />
                <AntdRow gutter={152}>
                  <AntdCol span={8}>
                    <Item name="question_type">
                      <AntdSelect
                        placeholder={translator("questionBank.selectQuestionType")}
                        options={questionTypes}
                        onChange={(value) => handleSelect(value)}
                        className="wp100"
                      />
                    </Item>
                  </AntdCol>

                  <CustomAsteriskMark value={translator("questionBank.difficultyLevel")} />
                  <AntdCol span={8}>
                    <Item name="difficulty_level_uid">
                      <AntdSelect
                        placeholder={translator("questionBank.selectDifficultyLevel")}
                        options={difficultyLevel}
                        className="wp100"
                      />
                    </Item>
                  </AntdCol>
                </AntdRow>
              </AntdFlex>
            )}

            {((isComprehensiveQuestion && subQuestionType != "") || !isComprehensiveQuestion) && (
              <>
                <AntdFlex vertical={true} gap={12}>
                  <AntdTypography.Text className="fs-5 fw-medium">
                    {translator("questionBank.detail")}
                  </AntdTypography.Text>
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

                {!isComprehensiveQuestion && (
                  <AntdFlex vertical={true} gap={12}>
                    <AntdFlex gap={12}>
                      <AntdRow gutter={240}>
                        <AntdCol>
                          <CustomAsteriskMark value={translator("questionBank.difficultyLevel")} />
                        </AntdCol>
                        <AntdCol>
                          <SettingOutlined
                            style={{ color: themeConfig.token.secondaryGrey }}
                            onClick={handleButtonClick}
                          />
                        </AntdCol>
                      </AntdRow>
                    </AntdFlex>

                    <AntdRow gutter={152}>
                      <AntdCol span={8}>
                        <Item
                          name="difficulty_level_uid"
                          required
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
                    </AntdRow>
                  </AntdFlex>
                )}

                {(questionType === "multiple_choice" ||
                  questionType === "true_false" ||
                  questionType === "multiple_response" ||
                  subQuestionType === "multiple_choice" ||
                  subQuestionType === "true_false" ||
                  subQuestionType === "multiple_response") && (
                  <AntdCard className="rs-ord-add-card">
                    <AntdFlex vertical={true} gap={12} className="rs-ord-add-card-list px-1 py-0.75">
                      <CustomAsteriskMark value={translator("questionBank.answerOption")} />
                      {Object.entries(options ?? {}).map(([key, value], index) => (
                        <AntdRow gutter={50} className="px-0.5" key={key}>
                          <AntdCol>
                            <AntdTypography.Text className="fs-5 fw-medium">
                              {`${translator("questionBank.option")} ${key.toUpperCase()}`}
                            </AntdTypography.Text>
                          </AntdCol>
                          <AntdCol span={8}>
                            <Item
                              name={["options", key]}
                              rules={[{ required: true, message: translator("questionBank.validations.options") }]}
                            >
                              <AntdInput.TextArea
                                rows={4}
                                maxLength={500}
                                value={value}
                                onChange={(e) => handleOptionChange?.(key, e.target.value)}
                              />
                            </Item>
                          </AntdCol>
                          <AntdCol>
                            {Object.entries(options ?? {}).length > 2 && index >= 2 && (
                              <AntdButton
                                icon={<DeleteOutlined />}
                                onClick={() => handleRemoveOption?.(key)} // Add logic to remove the option
                                type="text"
                                className="p-0.5"
                              />
                            )}
                          </AntdCol>
                        </AntdRow>
                      ))}
                      {(questionType === "multiple_choice" ||
                        questionType === "multiple_response" ||
                        subQuestionType === "multiple_choice" ||
                        subQuestionType === "multiple_response") && (
                        <AntdRow>
                          <AntdButton
                            type="primary"
                            onClick={handleAddOptions}
                            disabled={Object.keys(options ?? {}).length >= 6}
                          >
                            {translator("questionBank.addNewOption")}
                          </AntdButton>
                        </AntdRow>
                      )}
                    </AntdFlex>
                  </AntdCard>
                )}

                {(questionType === "essay" || subQuestionType === "essay") && (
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
                {questionType != "essay" && subQuestionType != "essay" && (
                  <AntdFlex vertical={true} gap={12}>
                    <CustomAsteriskMark value={translator("questionBank.rightAnswer")} />
                    <AntdRow gutter={150}>
                      <AntdCol>
                        {questionType === "multiple_choice" ||
                        questionType === "true_false" ||
                        subQuestionType === "multiple_choice" ||
                        subQuestionType === "true_false" ? (
                          <Item
                            name="correct_answer"
                            rules={[{ required: true, message: translator("questionBank.validations.correct_answer") }]}
                            initialValue={
                              initialValues.correct_answer?.at(0)
                                ? form.setFieldValue("correct_answer", initialValues.correct_answer.at(0))
                                : ""
                            }
                          >
                            <AntdRadio.Group onChange={handleRadioChange}>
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
                      </AntdCol>
                    </AntdRow>
                  </AntdFlex>
                )}
              </>
            )}
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default QuestionBankModalBody;
