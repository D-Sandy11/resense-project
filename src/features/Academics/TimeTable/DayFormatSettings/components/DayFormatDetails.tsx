import React from "react";
import { AntdButton, AntdCard, AntdFlex, AntdSwitch, AntdTypography } from "@/core/AntdWrappers";

import CreateDayFormatModal from "@/features/Academics/TimeTable/DayFormatSettings/components/CreateDayFormatModal";
import CustomListWithSearch from "@/features/Academics/TimeTable/DayFormatSettings/containers/CustomListWithSearch";

import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import translator from "@/i18n/translator";

import { UNIVERSITY } from "@/features/Settings/constants";
import { tableColumns } from "@/features/Academics/TimeTable/DayFormatSettings/utils";
import { ISchemeContentProps } from "@/features/Academics/TimeTable/DayFormatSettings/DayformatSettings";

const DayFormatComponent: React.FC<ISchemeContentProps> = ({
  sideBarData,
  handleDayFormatClick,
  tableData,
  heading,
  footer,
  handleToggleSwitch,
  toggleSwitch,
  isActiveDashboard,
  isModalOpen,
  toggleModal,
  handleOnCancel,
  form,
  handleFormSubmit,
  selectedEducationalUnit,
  orgType,

  formName,
  actionListArray,
  isEditDeleteModalOpen,
  togglePopoverOpen,
  setSelectedAction,
  toggleEditDeleteModal,
  selectedAction,
  isOpen,
  handleOnEditSubmit,
  handleOnDeleteSubmit,
  isDeleteAction,
  dayFormatName,
  handleAddSession,
  handleAddRecess,
  handleDeleteRow,
  handleEndTimeChange,
  handleStartTimeChange,
  isSearchEmpty,
  setIsSearchEmpty,
}) => {
  return (
    <AntdFlex className="flex-1 ovf-y ml-1 mt-1" gap={12}>
      <AntdFlex className="flex-1 ovf-y" style={{ display: "flex", flexDirection: "column" }}>
        <AntdFlex
          className="mr-1 mb-1"
          style={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}
        >
          <AntdTypography.Title level={5}>
            {translator(isActiveDashboard ? "dayFormats.label.active" : "dayFormats.label.inActive")}
          </AntdTypography.Title>
          {isActiveDashboard && (
            <AntdButton
              onClick={toggleModal}
              type="primary"
              disabled={!selectedEducationalUnit?.label && orgType === UNIVERSITY}
            >
              {translator("dayFormats.modal.createFormat")}
            </AntdButton>
          )}
        </AntdFlex>
        {sideBarData.length === 0 ? (
          <AntdFlex justify="center" align="middle" className="flex-1">
            <AntdTypography.Text>
              {translator(
                isActiveDashboard ? "dayFormats.noFormatsCreatedYet" : "dayFormats.noInactiveFormatsAvailable",
              )}
            </AntdTypography.Text>
          </AntdFlex>
        ) : (
          <AntdFlex>
            <AntdFlex vertical={true} className="ovf-y">
              <CustomListWithSearch
                year={sideBarData}
                title={translator(
                  isActiveDashboard ? "dayFormats.sidebarheading" : "dayFormats.sidebarheadingInactive",
                )}
                onYearClick={handleDayFormatClick}
                defaultSelectedYear={sideBarData?.[0]?.value}
                setIsSearchEmpty={setIsSearchEmpty}
                isModalOpen={isModalOpen || isOpen}
              />
            </AntdFlex>
            {isSearchEmpty ? (
              <AntdFlex justify="center" align="center" style={{ paddingBottom: "200px" }} className="flex-1">
                <AntdTypography.Text style={{ fontSize: "14px" }}>
                  {translator("dayFormats.noFormatsCreatedYet")}
                </AntdTypography.Text>
              </AntdFlex>
            ) : (
              <AntdFlex vertical gap="middle" className="flex-1 ovf-y mr-1 ml-1">
                <AntdCard className="flex-1 ovf-auto">
                  <AntdFlex justify="space-between" className="pb-1">
                    <AntdTypography.Title level={5}>{heading}</AntdTypography.Title>
                    <AntdFlex style={{ display: "flex", alignItems: "center" }}>
                      <AntdSwitch
                        style={{ backgroundColor: toggleSwitch ? "green" : "red", marginRight: "10px" }}
                        value={toggleSwitch}
                        onChange={handleToggleSwitch}
                      />
                      <AntdFlex>
                        <NewCustomActionPopoverComponent
                          formName={formName}
                          actionListArray={actionListArray}
                          form={form}
                          isOpen={isEditDeleteModalOpen}
                          togglePopoverOpen={togglePopoverOpen}
                          isModalOpen={isOpen}
                          toggleModal={toggleEditDeleteModal}
                          selectedAction={selectedAction}
                          setSelectedAction={setSelectedAction}
                          className="rs-org-modal rs-org-modal-md scrollable-modal"
                        >
                          <CreateDayFormatModal
                            handleFormSubmit={isDeleteAction ? handleOnDeleteSubmit : handleOnEditSubmit}
                            selectedEducationalUnit={selectedEducationalUnit}
                            orgType={orgType}
                            form={form}
                            formName={formName}
                            dayFormatName={dayFormatName}
                            handleAddSession={handleAddSession}
                            handleAddRecess={handleAddRecess}
                            handleDeleteRow={handleDeleteRow}
                            handleEndTimeChange={handleEndTimeChange}
                            handleStartTimeChange={handleStartTimeChange}
                          />
                        </NewCustomActionPopoverComponent>
                      </AntdFlex>
                    </AntdFlex>
                  </AntdFlex>

                  <CustomTable
                    dataSource={tableData}
                    footer={() => (
                      <AntdTypography.Text
                        style={{ fontWeight: 400, color: "#6b7484", fontSize: "11px" }}
                        className="fs-3 footer-text mx-0.1"
                      >
                        {footer}
                      </AntdTypography.Text>
                    )}
                    columns={tableColumns}
                    isPagination={false}
                  />
                </AntdCard>
              </AntdFlex>
            )}
          </AntdFlex>
        )}
      </AntdFlex>
      {isModalOpen && (
        <NewCustomModal
          form={form}
          formName={formName}
          title={translator("dayFormats.modal.createFormat")}
          isOpen={isModalOpen}
          closable={false}
          centered={true}
          primaryButtonText={translator("dayFormats.button.create")}
          cancelText={translator("dayFormats.button.cancel")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
        >
          <CreateDayFormatModal
            form={form}
            formName={formName}
            handleFormSubmit={handleFormSubmit}
            selectedEducationalUnit={selectedEducationalUnit}
            orgType={orgType}
            dayFormatName={dayFormatName}
            handleAddSession={handleAddSession}
            handleAddRecess={handleAddRecess}
            handleDeleteRow={handleDeleteRow}
            handleEndTimeChange={handleEndTimeChange}
            handleStartTimeChange={handleStartTimeChange}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default DayFormatComponent;
