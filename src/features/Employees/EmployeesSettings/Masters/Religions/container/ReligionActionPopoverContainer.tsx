import React, { useEffect, useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import { AntdForm } from "@/core/AntdWrappers";
import religionsApi, {
  useDeleteReligionMutation,
  useFetchSingleReligionQuery,
  useUpdateReligionMutation,
} from "@/features/Employees/EmployeesSettings/Masters/Religions/api";
import { useAppDispatch } from "@/redux/reduxHooks";

import translator from "@/i18n/translator";

import {
  IReligionActionPopoverContainer,
  IReligionsPayload,
} from "@/features/Employees/EmployeesSettings/Masters/Religions/Religions";

import {
  DELETE,
  DELETE_FORM,
  EDIT,
  UPDATE_FORM,
} from "@/features/Employees/EmployeesSettings/Masters/Religions/constants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import ReligionsModalBody from "@/features/Employees/EmployeesSettings/Masters/Religions/component/ReligionsModalBody";
import castesApi from "@/features/Employees/EmployeesSettings/Masters/Castes/api";

const { RELIGIONS, CASTES } = API_TAG_TYPES;

const ReligionActionPopoverContainer: React.FC<IReligionActionPopoverContainer> = ({ item, actionList }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const dispatch = useAppDispatch();

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  const { data, refetch: refetchReligion } = useFetchSingleReligionQuery(
    isModalOpen && item?.attributes?.uid ? { uid: item.attributes.uid } : skipToken,
  );

  const initialValues = data?.data?.attributes;

  const [updateReligion] = useUpdateReligionMutation();
  const [deleteReligion] = useDeleteReligionMutation();

  const [form] = AntdForm.useForm();

  const handleOnUpdate = async (values: IReligionsPayload) => {
    const response = await updateReligion({ uid: item?.attributes?.uid, religion: values });
    const { data } = response;
    if (data?.success) {
      dispatch(religionsApi.util.invalidateTags([RELIGIONS]));
      dispatch(castesApi.util.invalidateTags([CASTES]));

      toggleModal();
    }
  };

  const handleOnDelete = async () => {
    try {
      const response = await deleteReligion(item.attributes.uid);

      if (response.data?.success) {
        dispatch(religionsApi.util.invalidateTags([RELIGIONS]));
        dispatch(castesApi.util.invalidateTags([CASTES]));
        toggleModal();
      }
    } catch (error) {
      console.error("Error during tool deletion:", error);
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      refetchReligion();
    }
  }, [isModalOpen, refetchReligion]);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      actionListArray={actionList}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={
        isDeleteAction
          ? "rs-org-modal rs-org-modal-sm scrollable-modal"
          : "rs-org-modal rs-org-modal-md scrollable-modal"
      }
    >
      {isModalOpen && (
        <ReligionsModalBody
          isEditAction={isEditAction}
          isDeleteAction={isDeleteAction}
          form={form}
          formName={formName}
          title={translator("employeeMasters.religions.editb")}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
          initialValues={initialValues}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default ReligionActionPopoverContainer;
