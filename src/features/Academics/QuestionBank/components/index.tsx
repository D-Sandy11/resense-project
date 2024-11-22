import React from "react";

import QuestionTypeModalBody from "@/features/Academics/QuestionBank/components/QuestionTypeModalBodyComponent.tsx";

import {
  AntdButton,
  AntdCard,
  AntdCol,
  AntdDivider,
  AntdFlex,
  AntdInput,
  AntdRow,
  AntdTypography,
  Breadcrumb,
} from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import translator from "@/i18n/translator";
import CustomFilterSelector from "@/shared/CustomFilterSelector";
import NewCustomModal from "@/shared/NewCustomModal";
import { CaretDownOutlined, ProfileFilled, SearchOutlined } from "@/core/AntdIconsWrappers";

import { IQuestionBankComponent } from "@/features/Academics/QuestionBank/QuestionBank";
import { FORM } from "@/features/Academics/QuestionBank/constant";
import { themeConfig } from "@/ThemeConfig";

const { Text } = AntdTypography;

const QuestionBankComponent: React.FC<IQuestionBankComponent> = ({
  isModalOpen,
  handleCreateClick,
  handleOnCancel,
  onDropdownChange,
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
  questionBankList,
  questionBankDropdownList,
  questionBankCount,
  form,
  options,
  questionType,
  handleAddOptions,
  handleOnCancelSubModal,
  isSubModalOpen,
  handleAddSubQuestion,
  handleSubModalSubmit,
  subQuestions,
  sub_question_form,
  handleDeleteSubQuestion,
  handleButtonClick,
  handleRemoveOption,
  handleSetOptions,
  handleOptionChange,
}) => {
  return (
    <AntdFlex vertical gap={12} className="flex-1 ovf-y" style={{ padding: "19px" }}>
      {/* Header Section */}
      <AntdFlex justify="space-between" align="center">
        <AntdFlex>
          <AntdTypography.Title level={5} className="fw-bold">
            {translator("questionBank.title")}
          </AntdTypography.Title>
          <Breadcrumb
            className="ml-0.5 pt-0.25"
            style={{ fontSize: "12px" }}
            items={[
              {
                title: translator("evaluationTools.parent"),
              },
              {
                title: <span style={{ color: "blue" }}>{translator("questionBank.title")}</span>,
              },
            ]}
          />
        </AntdFlex>

        <AntdButton type="primary" onClick={handleCreateClick}>
          {translator("questionBank.createButton")}
        </AntdButton>
      </AntdFlex>

      <AntdFlex vertical gap="middle" className="rs-card bg-light flex-1 ovf-y px-1 pt-1">
        <AntdCard className="rs-ord-add-card px-1">
          <AntdRow gutter={16}>
            <AntdCol>
              <CustomFilterSelector
                column={""}
                title={translator("questionBank.program")}
                items={[]}
                onApply={() => {}}
              />
            </AntdCol>
            <AntdCol>
              <AntdDivider type="vertical" className="py-1.5" style={{ height: "100%" }} />
            </AntdCol>
            <AntdCol>
              <CustomFilterSelector
                column={""}
                title={translator("questionBank.course")}
                items={[]}
                onApply={() => {}}
              />
            </AntdCol>
          </AntdRow>
        </AntdCard>

        {/* Search and Actions Section */}
        <AntdFlex justify="space-between">
          <AntdInput
            className="rs-search-box fs-3 p-0.5 rs-search-box-clear"
            placeholder={translator("questionBank.searchPlaceholder")}
            prefix={<SearchOutlined className="pr-0.5" style={{ color: themeConfig.token.secondaryGrey }} />}
            onChange={(e) => handleOnSearch(e.target.value)}
            allowClear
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
              <Text className="rs-org-btn-grey-text fs-3 fw-medium">{translator("questionBank.bulkEdit")}</Text>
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
              <Text className="rs-org-btn-grey-text fs-3 fw-medium">{translator("questionBank.importQuestion")}</Text>
            </AntdButton>

            <AntdButton
              type="link"
              disabled
              className="rs-org-btn-grey px-0.5"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              <Text className="rs-org-btn-grey-text fs-3 fw-medium">{translator("questionBank.assignToCourse")}</Text>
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
          <NewCustomModal
            formName={FORM}
            form={form}
            className="full-screen-modal"
            title={translator("questionBank.modal.createTitle")}
            isOpen={isModalOpen}
            closable={false}
            primaryButtonText={translator("questionBank.modal.createButton")}
            cancelText={translator("questionBank.modal.cancelButton")}
            handleOnCancel={handleOnCancel}
          >
            <QuestionTypeModalBody
              sub_question_form={sub_question_form}
              questionTypes={questionBankDropdownList?.question_types}
              onDropdownChange={onDropdownChange}
              form={form}
              handleOnSubmitForm={handleOnSubmitForm}
              options={options}
              questionType={questionType}
              handleAddOptions={handleAddOptions}
              isDeleteAction={false}
              questionBankDropdownList={questionBankDropdownList}
              handleButtonClick={handleButtonClick}
              handleOnCancelSubModal={handleOnCancelSubModal}
              isSubModalOpen={isSubModalOpen}
              handleAddSubQuestion={handleAddSubQuestion}
              handleSubModalSubmit={handleSubModalSubmit}
              subQuestions={subQuestions}
              handleDeleteSubQuestion={handleDeleteSubQuestion}
              handleRemoveOption={handleRemoveOption}
              handleSetOptions={handleSetOptions}
              handleOptionChange={handleOptionChange}
            />
          </NewCustomModal>
        )}
      </AntdFlex>
    </AntdFlex>
  );
};

export default QuestionBankComponent;
