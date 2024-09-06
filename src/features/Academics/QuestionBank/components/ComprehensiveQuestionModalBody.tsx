import React, { useEffect, useState } from "react";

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

import { QUESTION_TYPE, SUB_QUESTION_FORM } from "@/features/Academics/QuestionBank/constant";
import { IComprehensiveQuestionModalBody } from "@/features/Academics/QuestionBank/QuestionBank";
import ComprehensionQuestionActionPopoverContainer from "../containers/ComprehensionQuestionActionPopoverContainer";

const { Text } = AntdTypography;
const { Item } = AntdForm;
const { Panel } = AntdCollapse;

const { ESSAY, TRUE_FALSE, MULTIPLE_CHOICE, MULTIPLE_RESPONSE } = QUESTION_TYPE;

const ComprehensiveQuestionModalBody: React.FC<IComprehensiveQuestionModalBody> = ({
  form,
  formName,
  difficultyLevel,
  handleOnSubmitForm,
  isDeleteAction,
  initialValues,
  handleAddOptions,
  questionTypes,
  isSubModalOpen,
  handleOnCancelSubModal,
  handleAddSubQuestion,
  handleSubModalSubmit,
  subQuestions,
  sub_question_form,
  handleButtonClick,
  handleSetOptions,
  options,
  handleRemoveOption,
  handleDeleteSubQuestion,
}) => {
  const [questionCount, setQuestionCount] = useState(0);

  useEffect(() => {
    setQuestionCount(subQuestions.length + 1);
  }, [subQuestions]);

  return (
    <AntdForm form={form} layout="vertical" initialValues={initialValues} name={formName} onFinish={handleOnSubmitForm}>
      {isDeleteAction ? (
        <AntdFlex className="text-truncate">
          <Text>
            {translator("deleteConfirmationModalMsg")}
            {humanizeText(extractPlainText(initialValues?.question ?? "") || "")} ?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdFlex vertical={true}>
            <AntdFlex vertical={true} gap={22}>
              <Text className="fs-5 fw-medium">{translator("questionBank.detail")}</Text>
              <AntdRow gutter={152}>
                <AntdCol span={24}>
                  <Item
                    name="question"
                    rules={[{ required: true, message: translator("questionBank.validations.question") }]}
                    validateTrigger={["onBlur", "onChange"]}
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

            <AntdFlex justify="space-between" gap={22}>
              <Text className="fs-5 fw-medium">{translator("questionBank.subQuestions")}</Text>
              <AntdButton type="primary" onClick={handleAddSubQuestion}>
                {translator("questionBank.subQuestion")}
              </AntdButton>
            </AntdFlex>

            <AntdFlex vertical={true} gap={22}>
              <AntdFlex vertical className="flex-1 ovf-y">
                <AntdCollapse accordion className="rs-org-collapse vission-mission-collapse">
                  {subQuestions.map((item, index) => (
                    <Panel
                      header={
                        <AntdFlex className="rs-org-collapse-head" justify="space-between" align="middle" gap={20}>
                          <AntdSpace size={30} className="flex-1">
                            <Text className="rs-org-collapse-head-text fs-4 fw-medium">{`${index + 1}.${item.question_type}`}</Text>
                            <Text className="rs-org-collapse-head-text fs-4 fw-medium">|</Text>
                            <Text className="rs-org-collapse-head-text fs-4 fw-medium">
                              {extractPlainText(item.question ?? "")}
                            </Text>
                          </AntdSpace>
                          <ComprehensionQuestionActionPopoverContainer
                            item={subQuestions[index]}
                            index={index}
                            difficultyLevel={difficultyLevel ?? []}
                            handleSubModalSubmit={handleSubModalSubmit}
                            handleDeleteSubQuestion={handleDeleteSubQuestion}
                          />
                        </AntdFlex>
                      }
                      key={index}
                    >
                      <AntdFlex vertical className="collapse-card-list">
                        <AntdFlex vertical className="collapse-card-body" gap={20}>
                          <AntdFlex vertical>
                            <CustomAsteriskMark value={translator("questionBank.question")} />
                            <Text className="fs-4 form-text">{extractPlainText(item.question ?? "")}</Text>
                          </AntdFlex>

                          {item.question_type !== ESSAY && (
                            <>
                              <AntdFlex vertical>
                                <CustomAsteriskMark value={translator("questionBank.option")} />
                                {Object.entries(item.options ?? {}).map(([key, value]) => (
                                  <AntdFlex vertical={true} gap={22} key={key}>
                                    <AntdRow gutter={22}>
                                      <AntdCol>
                                        <Text>{`${translator("questionBank.option")} ${key}`}</Text>
                                      </AntdCol>
                                      <AntdCol>
                                        <Text>{value}</Text>
                                      </AntdCol>
                                    </AntdRow>
                                  </AntdFlex>
                                ))}
                              </AntdFlex>
                            </>
                          )}

                          {item.question_type === ESSAY && (
                            <AntdFlex vertical>
                              <CustomAsteriskMark value={translator("questionBank.referenceAnswer")} />

                              {Object.entries(item.options ?? {}).map(([key, value]) => (
                                <AntdFlex vertical={true} gap={12} key={key}>
                                  <AntdRow gutter={60}>
                                    <Text>{value}</Text>
                                  </AntdRow>
                                </AntdFlex>
                              ))}
                            </AntdFlex>
                          )}

                          {(item.question_type === MULTIPLE_CHOICE ||
                            item.question_type === MULTIPLE_RESPONSE ||
                            item.question_type === TRUE_FALSE) && (
                            <>
                              <AntdFlex vertical>
                                <CustomAsteriskMark value={translator("questionBank.rightAnswer")} />
                                {item.question_type === MULTIPLE_CHOICE ||
                                item.question_type === MULTIPLE_RESPONSE ||
                                item.question_type === TRUE_FALSE ? (
                                  <AntdRadio.Group value={item.correct_answer?.at(0)}>
                                    {Object.keys(item.options ?? {}).map((key) => (
                                      <AntdRadio value={key} key={key}>
                                        {`${translator("questionBank.option")} ${key}`}
                                      </AntdRadio>
                                    ))}
                                  </AntdRadio.Group>
                                ) : (
                                  <Group value={item?.correct_answer}>
                                    {Object.keys(item.options ?? {}).map((key) => (
                                      <AntdCheckbox value={key} key={key} checked={item.correct_answer?.includes(key)}>
                                        {`${translator("questionBank.option")} ${key})}`}
                                      </AntdCheckbox>
                                    ))}
                                  </Group>
                                )}
                              </AntdFlex>
                            </>
                          )}
                        </AntdFlex>
                      </AntdFlex>
                    </Panel>
                  ))}
                </AntdCollapse>
              </AntdFlex>
            </AntdFlex>
          </AntdFlex>

          {isSubModalOpen && (
            <CustomModal
              className="rs-org-modal rs-org-modal-md"
              title={`${translator("questionBank.modal.subQuestionCreateTitle")} ${questionCount}`}
              isOpen={isSubModalOpen}
              footer={null}
              closable={false}
              primaryButtonText={translator("questionBank.modal.add")}
              cancelText={translator("questionBank.modal.cancelButton")}
              handlePrimaryButtonClick={sub_question_form.submit}
              handleOnCancel={handleOnCancelSubModal}
            >
              <QuestionBankModalBody
                form={sub_question_form}
                formName={SUB_QUESTION_FORM}
                handleOnSubmitForm={handleSubModalSubmit}
                difficultyLevel={difficultyLevel}
                options={options}
                questionType={""}
                initialValues={initialValue}
                handleAddOptions={handleAddOptions}
                isDeleteAction={false}
                handleButtonClick={handleButtonClick}
                isSubQuestion={true}
                isEditSubQuestion={false}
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
