import React, { useState } from "react";
import { useFormik } from "formik";

import AdditionalProgramModalBody from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/components/AdditionalProgramModalBody";
import CustomConfirmDeleteModal from "@/shared/CustomConfirmDeleteModal";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";

import {
  useDeleteProgramAdditionalRequirementMutation,
  useUpdateProgramAdditionalRequirementMutation,
} from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/api";
import {
  initialValues,
  programActionList,
  validationSchema,
} from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/utils";
import {
  IDeleteProgramRequirementResponse,
  IProgramData,
  IProgramRequestData,
  IProgramRequirement,
  IUpdateProgramRequirementResponse,
} from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/requirement";
import { DELETE, EDIT } from "@/features/Settings/constants";

interface IActionPopoverContainer {
  item: IProgramRequirement;
}

const ActionPopover: React.FC<IActionPopoverContainer> = ({ item }) => {
  console.log(item);

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  //state to maintain selected action
  const [selectedAction, setSelectedAction] = useState("");

  // Update faculty of study mutation
  const [updateProgramAdditionalRequirementMutation] = useUpdateProgramAdditionalRequirementMutation();

  // Delete faculty of study mutation
  const [deleteProgramAdditionalRequirementMutation] = useDeleteProgramAdditionalRequirementMutation();

  const isDeleteAction = selectedAction === DELETE;

  const handleOnUpdate = async (values: IProgramData) => {
    const programData: IProgramRequestData = {
      program_requirement: {
        name: values.program,
      },
    };
    const response: IUpdateProgramRequirementResponse = await updateProgramAdditionalRequirementMutation({
      programId: item.attributes.uid,
      data: programData,
    });
    const { data } = response;

    if (data?.success) {
      toggleModal();
      formik.resetForm();
    }
  };

  //On Delete Button Click Event
  const handleOnDelete = async () => {
    const response: IDeleteProgramRequirementResponse = await deleteProgramAdditionalRequirementMutation(
      item.attributes.uid,
    );

    const { data } = response;

    if (data?.success) {
      toggleModal();
    }
  };

  const handleOnSubmit = (values: IProgramData) => {
    switch (selectedAction) {
      case EDIT:
        return handleOnUpdate(values);
      case DELETE:
        return handleOnDelete();
      default:
        break;
    }
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: item ? { program: item.attributes.name } : initialValues,
    validationSchema: validationSchema,
    onSubmit: (values) => handleOnSubmit(values),
  });

  return (
    <CustomActionPopoverComponent
      actionListArray={programActionList(item?.attributes?.is_removable)}
      formik={formik}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      width={600}
      isPrimaryButtonDisabled={!isDeleteAction && !(formik.isValid && formik.dirty)}
      className="rs-org-modal rs-org-modal-md"
    >
      {isDeleteAction ? (
        <CustomConfirmDeleteModal value={item.attributes.name} />
      ) : (
        <AdditionalProgramModalBody formik={formik} />
      )}
    </CustomActionPopoverComponent>
  );
};

export default ActionPopover;
