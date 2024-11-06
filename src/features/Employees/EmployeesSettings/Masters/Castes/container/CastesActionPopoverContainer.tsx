import React, { useEffect, useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";

import {
  ICastesActionPopoverContainer,
  ICastesPayload,
} from "@/features/Employees/EmployeesSettings/Masters/Castes/Castes";
import CastesModalBody from "@/features/Employees/EmployeesSettings/Masters/Castes/component/CastesModalBody";

import { AntdForm } from "@/core/AntdWrappers";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import {
  useDeleteCasteMutation,
  useFetchSingleCasteQuery,
  useUpdateCasteMutation,
} from "@/features/Employees/EmployeesSettings/Masters/Castes/api";
import religionsApi, { useFetchReligionsQuery } from "@/features/Employees/EmployeesSettings/Masters/Religions/api";
import { useAppDispatch } from "@/redux/reduxHooks";

import translator from "@/i18n/translator";

import {
  DELETE,
  DELETE_FORM,
  EDIT,
  UPDATE_FORM,
} from "@/features/Employees/EmployeesSettings/Masters/Castes/constants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { RELIGIONS } = API_TAG_TYPES;

const CastesActionPopoverContainer: React.FC<ICastesActionPopoverContainer> = ({ item, actionList }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const dispatch = useAppDispatch();

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const { data, refetch: refetchCaste } = useFetchSingleCasteQuery(
    isModalOpen ? { uid: item.attributes.uid } : skipToken,
  );

  const { data: religionsData } = useFetchReligionsQuery();

  const religionsValueLabelData = religionsData?.data?.map((religion) => {
    return { value: religion.attributes.uid, label: religion.attributes.name };
  });

  const [updateCaste] = useUpdateCasteMutation();
  const [deleteCaste] = useDeleteCasteMutation();

  const initialValues = data?.data?.attributes;

  const [form] = AntdForm.useForm();

  const handleOnUpdate = async (values: ICastesPayload) => {
    const response = await updateCaste({ uid: item?.attributes?.uid, caste: values });
    const { data } = response;
    if (data?.success) {
      toggleModal();
      dispatch(religionsApi.util.invalidateTags([RELIGIONS]));
    }
  };

  const handleOnDelete = async () => {
    try {
      const response = await deleteCaste(item.attributes.uid);

      if (response.data?.success) {
        toggleModal();
        dispatch(religionsApi.util.invalidateTags([RELIGIONS]));
      }
    } catch (error) {
      console.error("Error during caste deletion:", error);
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      refetchCaste();
    }
  }, [isModalOpen, refetchCaste]);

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
        <CastesModalBody
          isEditAction={isEditAction}
          isDeleteAction={isDeleteAction}
          form={form}
          formName={formName}
          title={translator("employeeMasters.castes.edit")}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
          initialValues={initialValues}
          religionsValueLabelData={religionsValueLabelData || []}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default CastesActionPopoverContainer;
