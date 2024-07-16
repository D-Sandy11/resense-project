/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import ProgramStructureModalBody from "@/features/Settings/AcademicMasters/ProgramStructures/components/ProgramStructureModalBody";
import NewCustomModal from "@/shared/NewCustomModal";

import {
  IClassDetailData,
  IComponents,
  IProgramColumns,
  IProgramStructure,
  IProgramStructureItem,
} from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import programColumns, { initialValues } from "@/features/Settings/AcademicMasters/ProgramStructures/utils";
import translator from "@/i18n/translator";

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
  dataSource: IClassDetailData[];
  columns: IProgramColumns[];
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
  dataSource,
  columns,
}) => {
  const formName = "programStructures";

  return (
    <AntdFlex className="flex-1 ovf-y px-0.75 py-1.5">
      <AntdFlex vertical className="flex-1 ovf-y px-0.5">
        <AntdTypography.Title level={4}>
          {translator("settings.academicMasters.programStructure.title")}
        </AntdTypography.Title>
        <AntdFlex justify="end">
          <AntdButton type="primary" onClick={toggleModal}>
            {translator("settings.academicMasters.programStructure.createTitle")}
          </AntdButton>
        </AntdFlex>
        <AntdFlex className="flex-1 ovf-y">
          <CustomTable
            isLoading={isLoading}
            isPagination={false}
            dataSource={programStructureList || []}
            columns={programColumns()}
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
            form={form}
            handleOnNameSubmit={handleOnNameSubmit}
            selectOptions={selectOptions}
            handleOnSubmit={handleOnSubmit}
            noOfClasses={noOfClasses}
            components={components}
            dataSource={dataSource}
            columns={columns}
            initialValues={initialValues}
          />
        </NewCustomModal>
      </AntdFlex>
    </AntdFlex>
  );
};

export default ProgramStructuresComponent;
