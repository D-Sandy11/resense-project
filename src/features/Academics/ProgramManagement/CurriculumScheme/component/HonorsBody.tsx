import { AntdButton, AntdCard, AntdFlex, AntdSelect } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import React from "react";
import { honorsColumns } from "../utils";
import { CustomTable } from "@/shared/CustomTable";
import { IHonorsBody, IValueLabel } from "../CurriculumScheme";
import NewCustomModal from "@/shared/NewCustomModal";
import { CREATE_HONORS_FORM } from "../constants";
import HonorsModalBody from "./HonorsModalBody";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const formName1 = CREATE_HONORS_FORM;

const HonorsBody: React.FC<IHonorsBody> = ({
  honorsListData,
  curriculumSchemeProgramDropdown,
  curriculumSchemeName,
  isModalOpenHonors,
  toggleModalOpenHonors,
  honors_form,
  handleFormSubmit,
  handleOnCancel,
  selectedProgramLabel,
  selectedProgramValue,
  curriculumSchemeData,
  handleProgramDropdownChange,
  handleEditHonor,
  honorsList,
  handleAddHonor,
  handleRemoveHonor,
  useGlobalPrefix,
  handleGlobalPrefixChange,
}) => {
  return (
    <AntdFlex vertical className="flex-1 ovf-y">
      <AntdFlex className="ml-1 mt-1">{translator("programManagement.honors.title")}</AntdFlex>
      <AntdFlex justify="end">
        <AntdButton onClick={toggleModalOpenHonors}> {translator("programManagement.honors.create")}</AntdButton>
      </AntdFlex>

      <AntdFlex className="wp-100">
        <AntdCard className="wp-100" style={{ flexGrow: 1, flexBasis: "100%" }}>
          <CustomAsteriskMark value={translator("programManagement.honors.program")} />
          <AntdSelect
            className="my-0.5 mx-1"
            onChange={(value, option) => handleProgramDropdownChange(value, option as IValueLabel)}
            value={selectedProgramLabel}
            options={curriculumSchemeProgramDropdown}
            style={{ width: "13vw" }}
          />
        </AntdCard>
      </AntdFlex>

      {/* Honors Table Section */}
      <AntdFlex vertical>
        <CustomTable
          scroll={{ x: true, y: "true" }}
          dataSource={honorsListData ?? []}
          columns={honorsColumns(curriculumSchemeProgramDropdown ?? [])}
          className="rs-org-scroll-table"
        />
      </AntdFlex>

      {isModalOpenHonors && (
        <NewCustomModal
          form={honors_form}
          formName={formName1}
          title={translator("programManagement.honors.create")}
          isOpen={isModalOpenHonors}
          closable={false}
          footer={null}
          handleOnCancel={handleOnCancel}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <HonorsModalBody
            form={honors_form}
            formName={formName1}
            handleFormSubmit={handleFormSubmit}
            programDropdown={curriculumSchemeProgramDropdown}
            handleEditHonor={handleEditHonor}
            selectedProgramLabel={selectedProgramLabel}
            selectedProgramValue={selectedProgramValue}
            curriculumSchemeName={curriculumSchemeName}
            curriculumSchemeData={curriculumSchemeData}
            honorsList={honorsList}
            handleAddHonor={handleAddHonor}
            handleRemoveHonor={handleRemoveHonor}
            useGlobalPrefix={useGlobalPrefix}
            handleGlobalPrefixChange={handleGlobalPrefixChange}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default HonorsBody;
