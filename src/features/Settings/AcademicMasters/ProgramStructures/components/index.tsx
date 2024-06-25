import React from "react";

import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";
import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import ProgramStructureModalBody from "./ProgramStructureModalBody";
import { FormikProps } from "formik";
import { IProgramStructureItem } from "../programStructure";
import programColumns from "../utils";

export interface IProgramStructuresComponent {
  isModalOpen: boolean;
  handleCreateFacultyClick: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  formik: FormikProps<any>;
  handleOnCancel: () => void;
  programStructureList: Array<IProgramStructureItem> | undefined;
  isLoading: boolean;
}
const ProgramStructuresComponent: React.FC<IProgramStructuresComponent> = ({
  isModalOpen,
  handleCreateFacultyClick,
  formik,
  programStructureList,
  handleOnCancel,
  isLoading,
}) => {
  return (
    <AntdFlex className="flex-1 ovf-y px-0.75 py-1.5">
      <AntdFlex vertical className="flex-1 ovf-y px-0.5">
        <AntdTypography.Title level={4}>
          {translator("settings.academicMasters.programStructure.title")}
        </AntdTypography.Title>
        <AntdFlex justify="end">
          <AntdButton type="primary" disabled onClick={handleCreateFacultyClick}>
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

        <CustomModal
          title={translator("settings.academicMasters.programStructure.createTitle")}
          isOpen={isModalOpen}
          footer={null}
          width={1000}
          closable={false}
          primaryButtonText={translator("settings.academicMasters.createButton")}
          cancelText={translator("settings.academicMasters.cancel")}
          handlePrimaryButtonClick={formik.handleSubmit}
          handleOnCancel={handleOnCancel}
          className="full-screen-modal"
        >
          <ProgramStructureModalBody formik={formik} />
        </CustomModal>
      </AntdFlex>
    </AntdFlex>
  );
};

export default ProgramStructuresComponent;
