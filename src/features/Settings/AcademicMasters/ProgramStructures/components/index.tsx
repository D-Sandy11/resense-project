/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import { AntdButton, AntdFlex, Typography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import ProgramStructureModalBody from "@/features/Settings/AcademicMasters/ProgramStructures/components/ProgramStructureModalBody";
import NewCustomModal from "@/shared/NewCustomModal";
import ConfirmationModal from "@/shared/ConfirmationModal";

import translator from "@/i18n/translator";

import {
  IComponents,
  IProgramColumns,
  IProgramStructure,
  IProgramStructureItem,
  ITermTypeData,
} from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import programColumns, { initialValues } from "@/features/Settings/AcademicMasters/ProgramStructures/utils";

const { Text } = Typography;

export interface IProgramStructuresComponent {
  isModalOpen: boolean;
  toggleModal: () => void;
  //TODO: Need to fix this type
  form: any;
  handleOnCancel: () => void;
  programStructureList: Array<IProgramStructureItem> | undefined;
  isLoading: boolean;
  handleOnNameSubmit: () => void;
  selectOptions: any;
  handleOnSubmit: (values: IProgramStructure) => void;
  noOfClasses: string;
  components: IComponents;
  columns: IProgramColumns[];
  handleOnAddTermType: () => void;
  handleOnDeleteTermType: () => void;
  termTypeDataSource: ITermTypeData[];
  isPromotionAlgoNo: boolean;
  handleOnNoClassesChange?: (value: number) => void;
  handleOnAcademicPatternChange?: (value: string) => void;
  handleOnAcademicAndExamPatternChange?: (value: string) => void;
  handleOnAdditionalMandatoryInternship?: (value: string) => void;
  isPromotionAlgoDisabled: boolean;
  isEditSelected: boolean;
  handleCancel: () => void;
  isConfirmationModalVisible: boolean;
  toggleConfirmationModal: () => void;
}

const ProgramStructuresComponent: React.FC<IProgramStructuresComponent> = ({
  isModalOpen,
  toggleModal,
  form,
  programStructureList,
  handleOnCancel,
  isLoading,
  handleOnNameSubmit,
  selectOptions,
  handleOnSubmit,
  noOfClasses,
  components,
  columns,
  handleOnAddTermType,
  handleOnDeleteTermType,
  termTypeDataSource,
  isPromotionAlgoNo,
  handleOnNoClassesChange,
  handleOnAcademicPatternChange,
  handleOnAcademicAndExamPatternChange,
  handleOnAdditionalMandatoryInternship,
  isPromotionAlgoDisabled,
  isEditSelected,
  handleCancel,
  isConfirmationModalVisible,
  toggleConfirmationModal,
}) => {
  const formName = "programStructures";

  return (
    <AntdFlex vertical className="flex-1 ovf-y p-1" gap="middle">
      <AntdFlex justify="space-between" align="center">
        <Text className="fs-5 fw-bold">{translator("settings.academicMasters.programStructure.title")}</Text>
        <AntdButton type="primary" onClick={toggleModal}>
          {translator("settings.academicMasters.programStructure.createTitle")}
        </AntdButton>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y">
        <CustomTable
          isLoading={isLoading}
          isPagination={{ showSizeChanger: true }}
          dataSource={programStructureList || []}
          columns={programColumns()}
          scroll={{ x: true, y: "true" }}
        />
      </AntdFlex>

      <NewCustomModal
        form={form}
        formName={formName}
        title={translator("settings.academicMasters.programStructure.createTitle")}
        isOpen={isModalOpen}
        footer={null}
        width={1000}
        closable={false}
        primaryButtonText={translator("settings.academicMasters.createButton")}
        cancelText={translator("settings.academicMasters.cancel")}
        handleOnCancel={handleOnCancel}
        className="full-screen-modal"
      >
        <ProgramStructureModalBody
          formName={formName}
          isDeleteSelected={false}
          isEditSelected={isEditSelected}
          form={form}
          handleOnNameSubmit={handleOnNameSubmit}
          selectOptions={selectOptions}
          handleOnSubmit={handleOnSubmit}
          noOfClasses={noOfClasses}
          components={components}
          columns={columns}
          initialValues={initialValues}
          handleOnAddTermType={handleOnAddTermType}
          handleOnDeleteTermType={handleOnDeleteTermType}
          termTypeDataSource={termTypeDataSource}
          isPromotionAlgoNo={isPromotionAlgoNo}
          handleOnNoClassesChange={handleOnNoClassesChange}
          handleOnAcademicPatternChange={handleOnAcademicPatternChange}
          handleOnAcademicAndExamPatternChange={handleOnAcademicAndExamPatternChange}
          handleOnAdditionalMandatoryInternship={handleOnAdditionalMandatoryInternship}
          isPromotionAlgoDisabled={isPromotionAlgoDisabled}
        />
      </NewCustomModal>
      <ConfirmationModal
        isModalOpen={isConfirmationModalVisible}
        confirmationTitle={translator("settings.academicMasters.programStructure.confirmationTitle")}
        confirmationMsg={translator("settings.academicMasters.programStructure.confirmationMsg")}
        onConfirmOk={() => {
          handleCancel(); // Close the main modal and reset form on confirm
        }}
        confirmationPrimaryText={translator("settings.academicMasters.programStructure.confirmationPrimaryText")}
        onConfirmCancel={toggleConfirmationModal} // Just close the confirmation modal on cancel
        confirmationCancelText={translator("settings.academicMasters.programStructure.confirmationCancelText")}
        isDanger={true}
        className="rs-org-modal rs-org-modal-sm"
      />
    </AntdFlex>
  );
};

export default ProgramStructuresComponent;
