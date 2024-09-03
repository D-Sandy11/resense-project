import React, { useEffect, useState } from "react";
import Checkbox from "antd/es/checkbox/Checkbox";
import Group from "antd/es/checkbox/Group";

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
import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import CustomCkEditor from "@/shared/CustomCkEditor";

import { humanizeText } from "@/utils/textUtils";
import { extractPlainText } from "@/features/Academics/QuestionBank/utils.tsx";

import { IQuestionBankModalBody } from "@/features/Academics/QuestionBank/QuestionBank";

import { themeConfig } from "@/ThemeConfig";
import { QUESTION_TYPE } from "@/features/Academics/QuestionBank/constant";

import "./style.scss";

const { Text } = AntdTypography;
const { Item } = AntdForm;
const { ESSAY, TRUE_FALSE, MULTIPLE_CHOICE, MULTIPLE_RESPONSE } = QUESTION_TYPE;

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

  useEffect(() => {
    if (
      initialValues.correct_answer &&
      Array.isArray(initialValues.correct_answer) &&
      (initialValues.question_type == MULTIPLE_CHOICE || initialValues.question_type == TRUE_FALSE)
    ) {
      const singleCorrectAnswer = initialValues.correct_answer[0] || "";
      form.setFieldsValue({ correct_answer: singleCorrectAnswer });
    }
  }, [initialValues]);

  return (
    <AntdForm form={form} layout="vertical" initialValues={initialValues} name={formName} onFinish={handleOnSubmitForm}>
      {isDeleteAction ? (
        <AntdFlex className="text-truncate">
          <Text>
            {translator("deleteConfirmationModalMsg")}{" "}
            {humanizeText(extractPlainText(initialValues?.question ?? "") || "")} ?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdFlex vertical={true}>
            {isComprehensiveQuestion && (
              <AntdFlex vertical={true} gap={22}>
                <AntdTypography.Text className="fs-5 fw-medium">
                  {translator("questionBank.selecttionAndAssignment")}
                </AntdTypography.Text>

                <CustomAsteriskMark value={translator("questionBank.questionType")} />
                <AntdRow gutter={152} className="px-0.5">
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
                <AntdFlex vertical={true} gap={22}>
                  <AntdTypography.Text className="fs-5 fw-medium">
                    {translator("questionBank.detail")}
                  </AntdTypography.Text>

                  <AntdRow gutter={152} className="px-0.5">
                    <AntdCol span={16}>
                      <CustomAsteriskMark value={translator("questionBank.question")} />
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

                {!isComprehensiveQuestion && (
                  <AntdFlex vertical={true} gap={22}>
                    <AntdRow gutter={152} className="px-0.5">
                      <AntdCol span={8}>
                        <AntdFlex gap={22} align="middle">
                          <CustomAsteriskMark value={translator("questionBank.difficultyLevel")} />
                          <AntdButton
                            icon={<SettingOutlined />}
                            onClick={handleButtonClick}
                            style={{
                              color: themeConfig.token.secondaryGrey,
                              marginLeft: "auto", // Pushes the button to the end of the flex container
                            }}
                            type="text"
                          />
                        </AntdFlex>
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

                {(questionType === MULTIPLE_CHOICE ||
                  questionType === TRUE_FALSE ||
                  questionType === MULTIPLE_RESPONSE ||
                  subQuestionType === MULTIPLE_CHOICE ||
                  subQuestionType === TRUE_FALSE ||
                  subQuestionType === MULTIPLE_RESPONSE) && (
                  <>
                    <AntdFlex vertical={true} gap={22} className="px-0.5">
                      <AntdRow>
                        <AntdCol span={16}>
                          <CustomAsteriskMark value={translator("questionBank.answerOption")} />
                          <AntdCard className="rs-ord-add-card" style={{ backgroundColor: "#FAFAFA" }}>
                            <AntdFlex vertical={true} gap={22} className="rs-ord-add-card-list px-1 py-1.5">
                              {Object.entries(options ?? {}).map(([key, value], index) => (
                                <AntdRow gutter={50} className="px-0.5" key={key}>
                                  <AntdCol>
                                    <AntdTypography.Text className="fs-5 fw-medium">
                                      {questionType === TRUE_FALSE
                                        ? `${key} ${translator("questionBank.option")}`
                                        : `${translator("questionBank.option")} ${key.toUpperCase()}`}
                                    </AntdTypography.Text>
                                  </AntdCol>
                                  <AntdCol span={18}>
                                    <Item
                                      name={["options", key]}
                                      rules={[
                                        { required: true, message: translator("questionBank.validations.options") },
                                      ]}
                                      initialValue={value}
                                    >
                                      <AntdInput.TextArea
                                        rows={4}
                                        maxLength={800}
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
                              {(questionType === MULTIPLE_CHOICE ||
                                questionType === MULTIPLE_RESPONSE ||
                                subQuestionType === MULTIPLE_CHOICE ||
                                subQuestionType === MULTIPLE_RESPONSE) && (
                                <AntdRow>
                                  <AntdButton
                                    style={{ color: themeConfig.token.secondaryGrey }}
                                    onClick={handleAddOptions}
                                    disabled={Object.keys(options ?? {}).length >= 6}
                                  >
                                    {translator("questionBank.addNewOption")}
                                  </AntdButton>
                                </AntdRow>
                              )}
                            </AntdFlex>
                          </AntdCard>
                        </AntdCol>
                      </AntdRow>
                    </AntdFlex>
                  </>
                )}

                {(questionType === ESSAY || subQuestionType === ESSAY) && (
                  <AntdFlex vertical className="px-0.5">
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
                          onChange={(e) => handleOptionChange?.("r", e.target.value)}
                        />
                      </Item>
                    ))}
                  </AntdFlex>
                )}

                {questionType != ESSAY && subQuestionType != ESSAY && (
                  <AntdFlex vertical={true} gap={22} style={{ marginTop: "22px" }}>
                    <AntdRow gutter={150} className="px-0.5">
                      <AntdCol>
                        <CustomAsteriskMark value={translator("questionBank.rightAnswer")} />
                        {questionType === MULTIPLE_CHOICE ||
                        questionType === TRUE_FALSE ||
                        subQuestionType === MULTIPLE_CHOICE ||
                        subQuestionType === TRUE_FALSE ? (
                          <Item
                            name="correct_answer"
                            rules={[{ required: true, message: translator("questionBank.validations.correct_answer") }]}
                          >
                            <AntdRadio.Group onChange={handleRadioChange} value={form.getFieldValue("correct_answer")}>
                              {Object.keys(options ?? {}).map((key) => (
                                <AntdRadio value={key} key={key}>
                                  {questionType === TRUE_FALSE
                                    ? `${key} ${translator("questionBank.option")}`
                                    : `${translator("questionBank.option")} ${key.toUpperCase()}`}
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
                            <Group onChange={handleCheckBoxChange}>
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
