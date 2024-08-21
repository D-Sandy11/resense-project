/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { Form } from "antd";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import { programActionList, steps, updatedInitialValues } from "../../utils";
import { CLOSE_PROGRAM, DELETE, EDIT, PROGRAM_TYPES } from "@/features/Settings/constants";
import CustomStepperModal from "@/shared/CustomStepperModal";
import CustomConfirmDeleteModal from "@/shared/CustomConfirmDeleteModal";
import CloseProgram from "../../SharedComponents/CloseProgram";
import { AntdForm } from "@/core/AntdWrappers";
import { useDeleteProgramMutation, useFetchProgramQuery } from "../../api";
import { skipToken } from "@reduxjs/toolkit/query";
import { useFetchProgramStructureConstantsQuery } from "@/features/Settings/AcademicMasters/ProgramStructures/api";

interface IActionPopoverContainer {
  item: any;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Query to fetch system constants
  const { data: systemConstantsData } = useFetchProgramStructureConstantsQuery({
    value: [PROGRAM_TYPES],
  });

  // Maintaining the selected action name
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  //initial values for update form
  const [initialValues, setInitialValues] = useState<any | object>({});

  //Create a form instance
  const [form] = Form.useForm();

  const isEdit = selectedAction === EDIT;
  const isClose = selectedAction === CLOSE_PROGRAM;
  const isDelete = selectedAction === DELETE;

  //delete program mutation
  const [deleteProgram] = useDeleteProgramMutation();

  //Query to fetch selected program  data
  const { data, refetch } = useFetchProgramQuery(
    (isClose || isEdit) && isModalOpen
      ? {
          uid: item.uid,
        }
      : skipToken,
  );

  const programData = data?.data?.attributes;

  const formName = isDelete ? "deleteProgram" : "editProgram";

  const handleOnEditSubmit = (values: any, currentStep: any) => {
    console.log("hehe", values, currentStep);
  };

  const handleOnSubmit = async (values: any) => {
    console.log(values);

    if (isClose) {
      // TODO: handle on close program
      // const response = await deleteProgram({ data: values, uid: item.uid });
      // const { data } = response;
      // if (data?.success) {
      //   toggleModal();
      // }
    } else if (isDelete) {
      const response = await deleteProgram(item.uid);

      const { data } = response;
      if (data?.success) {
        toggleModal();
      }
    } else return;
  };

  //Refetch data only if modal opened
  useEffect(() => {
    if ((isEdit || isClose) && isModalOpen) {
      refetch();
    }
  }, [refetch, isModalOpen, isEdit, isClose]);

  useEffect(() => {
    const newInitialValues = updatedInitialValues(programData);
    setInitialValues(newInitialValues);
    form.setFieldsValue(newInitialValues);
  }, [programData, form]);

  return isEdit ? (
    <>
      <CustomStepperModal
        className="full-screen-modal"
        title={"Edit Department-Level Program"}
        isOpen={isModalOpen}
        footer={null}
        width={1000}
        closable={false}
        primaryButtonText={"Continue"}
        cancelText={"Cancel"}
        handleOnCancel={toggleModal}
        handleOnSubmit={handleOnEditSubmit}
        steps={steps}
      />
    </>
  ) : (
    <NewCustomActionPopoverComponent
      formName={formName}
      actionListArray={programActionList}
      form={form}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      className={isDelete ? "rs-org-modal rs-org-modal-sm" : "rs-org-modal rs-org-modal-md"}
    >
      <AntdForm
        layout="vertical"
        initialValues={isDelete ? {} : initialValues}
        form={form}
        name={formName}
        onFinish={handleOnSubmit}
      >
        {isDelete ? (
          <CustomConfirmDeleteModal value={item.name} />
        ) : (
          <CloseProgram isDepartment={true} systemConstantsData={systemConstantsData?.data} />
        )}
      </AntdForm>
    </NewCustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
