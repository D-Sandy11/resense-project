import React from "react";

import { AntdButton, AntdCard, AntdCol, AntdFlex, AntdInput, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";

import translator from "@/i18n/translator";

import { initialValue } from "../utils";
import { IQuestionBankComponent } from "../QuestionBank";
import CustomModal from "@/shared/CustomModal";
import QuestionTypeModalBody from "./QuestionTypeModalBody";
import QuestionBankModalBody from "./QuestionBankModalBody";
import { FORM } from "../constant";
import ComprehensiveQuestionModalBody from "./ComprehensiveQuestionModalBody";
import CustomFilterSelector from "@/shared/CustomFilterSelector";
import { CaretDownOutlined, ProfileFilled } from "@/core/AntdIconsWrappers";

const { Search } = AntdInput;

const QuestionBankComponent: React.FC<IQuestionBankComponent> = ({
  isModalOpen,
  handleCreateClick,
  handleOnCancel,
  onDropdownChange,
  handleSelectChange,
  handleOnSubmitForm,
  isLoading,
  handleOnSearch,
  handleTableChange,
  selectedRowKeys,
  onSelectChange,
  filteredColumns,
  setCurrentPage,
  setPageSize,
  pageSize,
  isStep1,
  questionBankList,
  questionBankDropdownList,
  questionBankCount,
  form,
  options,
  handleRadioChange,
  questionType,
  handleCheckBoxChange,
  handleAddOptions,
  handleOptionChange,
  OpenDifficultyModel,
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
}) => {
  return (
    <AntdFlex vertical gap={12} className="flex-1 ovf-y">
      {/* Header Section */}
      <AntdFlex justify="space-between" align="center">
        <AntdTypography.Title level={5} className="fw-bold">
          {translator("questionBank.title")}
        </AntdTypography.Title>
        <AntdButton type="primary" onClick={handleCreateClick}>
          {translator("questionBank.createButton")}
        </AntdButton>
      </AntdFlex>

      <AntdFlex vertical gap="middle" className="rs-card bg-light flex-1 ovf-y px-1 pt-1">
        <AntdCard style={{ padding: "1px" }}>
          <AntdRow gutter={16}>
            <AntdRow>
              <AntdCol>
                <CustomFilterSelector
                  column={""}
                  title={translator("questionBank.program")}
                  items={[]}
                  onApply={() => {}}
                />
              </AntdCol>
            </AntdRow>
            <AntdRow>
              <AntdCol>
                <CustomFilterSelector
                  column={""}
                  title={translator("questionBank.course")}
                  items={[]}
                  onApply={() => {}}
                />
              </AntdCol>
            </AntdRow>
          </AntdRow>
        </AntdCard>

        {/* Search and Actions Section */}
        <AntdFlex justify="space-between">
          <Search
            className="rs-search-box rs-search-box-clear"
            placeholder={translator("employee.employeeRecord.searchEmployeePlaceholder")}
            onSearch={(value) => handleOnSearch(value)}
            allowClear
            style={{ width: "178px" }}
          />
          <AntdFlex>
            <AntdButton
              type="link"
              disabled
              className="rs-org-btn-grey px-0.5"
              onClick={(e) => {
                e.preventDefault();
              }}
              icon={<ProfileFilled />}
            >
              <AntdTypography.Text className="rs-org-btn-grey-text fs-0.75 fw-medium">
                {translator("questionBank.bulkEdit")}
              </AntdTypography.Text>
              <CaretDownOutlined className="rs-org-btn-grey-right-icon" />
            </AntdButton>

            <AntdButton
              type="link"
              disabled
              className="rs-org-btn-grey px-0.5"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              <AntdTypography.Text className="rs-org-btn-grey-text fs-0.75 fw-medium">
                {translator("questionBank.importQuestion")}
              </AntdTypography.Text>
            </AntdButton>

            <AntdButton
              type="link"
              disabled
              className="rs-org-btn-grey px-0.5"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              <AntdTypography.Text className="rs-org-btn-grey-text fs-0.75 fw-medium">
                {translator("questionBank.assignToCourse")}
              </AntdTypography.Text>
            </AntdButton>
          </AntdFlex>
        </AntdFlex>
        {/* Question Bank Table Section */}
        <AntdFlex className="flex-1 ovf-auto">
          <CustomTable
            scroll={{ x: true, y: "true" }}
            rowSelection={{ selectedRowKeys, onChange: onSelectChange }}
            isPagination={{
              showQuickJumper: false,
              pageSize: pageSize,
              total: questionBankCount,
              showSizeChanger: true,
              onChange: (page, pageSize) => {
                setCurrentPage(page);
                setPageSize(pageSize);
              },
            }}
            dataSource={questionBankList.map((item) => ({ ...item, key: item.id }))}
            columns={filteredColumns}
            isLoading={isLoading}
            onChange={handleTableChange}
            className="rs-org-scroll-table"
          />
        </AntdFlex>

        {/* Modal for Creating Question Bank */}
        {isModalOpen && (
          <CustomModal
            className="full-screen-modal"
            title={translator("questionBank.modal.createTitle")}
            isOpen={isModalOpen}
            footer={null}
            closable={false}
            primaryButtonText={
              isStep1 ? translator("questionBank.modal.nextButton") : translator("questionBank.modal.createButton")
            }
            cancelText={translator("questionBank.modal.cancelButton")}
            handlePrimaryButtonClick={
              questionType === "comprehension" ? comprehensive_question_form.submit : form.submit
            }
            handleOnCancel={handleOnCancel}
          >
            {isStep1 ? (
              <QuestionTypeModalBody
                questionTypes={questionBankDropdownList?.question_types}
                onDropdownChange={onDropdownChange}
                handleSelectChange={handleSelectChange}
              />
            ) : questionType === "comprehension" ? (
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
                OpenDifficultyModel={OpenDifficultyModel}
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
                OpenDifficultyModel={OpenDifficultyModel}
                IsStepsHeaderVisible={true}
              />
            )}
          </CustomModal>
        )}
      </AntdFlex>
    </AntdFlex>
  );
};

export default QuestionBankComponent;
