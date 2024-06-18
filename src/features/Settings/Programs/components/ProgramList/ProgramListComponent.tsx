import React from "react";
import { AntdButton, AntdFlex } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import CustomModal from "@/shared/CustomModal";
import { IProgramListComponentProps } from "@/features/Settings/Programs/program";
import ProgramInfoContainer from "@/features/Settings/Programs/containers/OnboardProgram/ProgramInfoContainer";

const ProgramListComponent: React.FC<IProgramListComponentProps> = ({
  isProdgramInfoModalOpen,
  toggleProdgramInfoModalOpen,
  handleFormSubmit,
}) => {
  return (
    <AntdFlex>
      <AntdFlex justify="space-between" className="rs-edit-btn p-abs">
        <AntdFlex>
          <AntdButton type="primary" ghost onClick={toggleProdgramInfoModalOpen} className="d-flex align-center">
            {translator("settings.program.button.createProgram")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>
      <CustomModal
        title={translator("settings.program.programInfo.title")}
        isOpen={isProdgramInfoModalOpen}
        closable={false}
        footer={null}
        primaryButtonText={translator("settings.program.button.saveNext")}
        secondaryButtonText={translator("settings.program.button.saveDraft")}
        cancelText={translator("settings.program.button.cancel")}
        handlePrimaryButtonClick={handleFormSubmit}
        handleOnCancel={toggleProdgramInfoModalOpen}
        handleSecondaryButtonClick={handleFormSubmit}
        className="full-screen-modal"
      >
        <ProgramInfoContainer />
      </CustomModal>
    </AntdFlex>
  );
};

export default ProgramListComponent;
