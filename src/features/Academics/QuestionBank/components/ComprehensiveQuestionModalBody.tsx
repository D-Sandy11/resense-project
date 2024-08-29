import React, { useState, useEffect } from "react";
import {
  ClassicEditor,
  Context,
  ContextWatchdog,
  Autoformat,
  BlockQuote,
  Bold,
  CKFinder,
  CKFinderUploadAdapter,
  Essentials,
  Heading,
  Image,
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
} from "ckeditor5";
import { CKEditor, CKEditorContext } from "@ckeditor/ckeditor5-react";

import "ckeditor5/ckeditor5.css";
import {
  AntdButton,
  AntdCol,
  AntdFlex,
  AntdForm,
  AntdRow,
  AntdSelect,
  AntdTypography,
  Steps,
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { IComprehensiveQuestionModalBody } from "../QuestionBank";
import CustomModal from "@/shared/CustomModal";
import QuestionBankModalBody from "./QuestionBankModalBody";
import { initialValue } from "../utils";
import { FORM } from "../constant";
import { humanizeText } from "@/utils/textUtils";
import { SettingOutlined } from "@/core/AntdIconsWrappers";

const { Text } = AntdTypography;
const { Item } = AntdForm;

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
  handleEditSubQuestion,
  handleSubModalSubmit,
  subQuestions,
  editingIndex,
  comprehensive_question_form,
  handleSubQuestionType,
  subQuestionType,
  subOptions,
  handleDeleteSubQuestion,
  handleButtonClick,
}) => {
  console.log(difficultyLevel);
  const [isQuestionTypeSelected, setIsQuestionTypeSelected] = useState(false);
  const [isDifficultyLevelSelected, setIsDifficultyLevelSelected] = useState(false);

  useEffect(() => {
    setIsQuestionTypeSelected(!!subQuestionType);
  }, [subQuestionType]);

  useEffect(() => {
    const selectedDifficultyLevel = comprehensive_question_form.getFieldValue("difficulty_level_uid");
    setIsDifficultyLevelSelected(!!selectedDifficultyLevel);
  }, [comprehensive_question_form]);

  const isAddSubQuestionDisabled = !(isQuestionTypeSelected && isDifficultyLevelSelected);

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
          <AntdFlex vertical className="pt-3.5">
            <AntdRow gutter={50}>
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
                        Image,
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
                      comprehensive_question_form.setFieldsValue({ question: data });
                    }}
                  />
                </CKEditorContext>
              </Item>
            </AntdRow>

            <CustomAsteriskMark value={translator("questionBank.difficultyLevel")} />
            <AntdRow gutter={50}>
              <AntdCol span={6}>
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
                    onChange={(value) => setIsDifficultyLevelSelected(!!value)}
                  />
                </Item>
              </AntdCol>
              <AntdCol span={6}>
                <AntdButton
                  className="rs-org-btn-icon"
                  type="link"
                  icon={<SettingOutlined />}
                  onClick={OpenDifficultyModel}
                />
              </AntdCol>
            </AntdRow>
            <CustomAsteriskMark value={translator("questionBank.questionType")} />
            <AntdRow gutter={50}>
              <AntdCol span={6}>
                <Item
                  name="question_type"
                  required
                  rules={[
                    {
                      required: true,
                      message: translator("questionBank.validations.questionType"),
                    },
                  ]}
                >
                  <AntdSelect
                    placeholder={translator("questionBank.selectQuestionType")}
                    className="wp100"
                    options={questionTypes}
                    onChange={(value) => {
                      handleSubQuestionType(value);
                      setIsQuestionTypeSelected(!!value);
                    }}
                  />
                </Item>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={50}>
              <AntdButton type="primary" onClick={handleAddSubQuestion} disabled={isAddSubQuestionDisabled}>
                {translator("questionBank.subQuestion")}
              </AntdButton>
            </AntdRow>

            {subQuestions.map((subQuestion, index) => (
              <AntdFlex gap={6} key={index} className="rs-ord-add-card-list px-1 py-0.75">
                <AntdFlex gap={1} className="wp100 flex-1">
                  {`Sub Question ${index + 1}: ${subQuestion.question_type}`}
                </AntdFlex>
                <AntdButton type="link" onClick={() => handleEditSubQuestion(index)}>
                  Edit
                </AntdButton>
                <AntdButton type="link" onClick={() => handleDeleteSubQuestion(index)}>
                  DELETE
                </AntdButton>
              </AntdFlex>
            ))}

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
                  options={editingIndex !== null ? subQuestions[editingIndex]?.options : subOptions}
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
                  IsStepsHeaderVisible={false}
                  handleButtonClick={handleButtonClick}
                />
              </CustomModal>
            )}
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default ComprehensiveQuestionModalBody;
