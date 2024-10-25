import React, { useEffect, useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";

import {
  ICasteCategoriesPayload,
  ICasteCategoryActionPopoverContainer,
} from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/CasteCategories";
import CasteCategoriesModalBody from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/component/CasteCategoriesModalBody";
import {
  useDeleteCasteCategoryMutation,
  useFetchSingleCasteCategoryQuery,
  useUpdateCasteCategoryMutation,
} from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/api";

import { AntdForm } from "@/core/AntdWrappers";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import translator from "@/i18n/translator";

import {
  DELETE,
  DELETE_FORM,
  EDIT,
  UPDATE_FORM,
} from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/constants";

const CasteCategoryActionPopoverContainer: React.FC<ICasteCategoryActionPopoverContainer> = ({ item, actionList }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  const { data, refetch: refetchCasteCategory } = useFetchSingleCasteCategoryQuery(
    isModalOpen ? { uid: item.attributes.uid } : skipToken,
  );

  const [updateCasteCategory] = useUpdateCasteCategoryMutation();
  const [deleteCasteCategory] = useDeleteCasteCategoryMutation();

  const initialValues = data?.data?.attributes;

  const [form] = AntdForm.useForm();

  useEffect(() => {
    if (isModalOpen) {
      refetchCasteCategory();
    }
  }, [isModalOpen, refetchCasteCategory]);

  const handleOnUpdate = async (values: ICasteCategoriesPayload) => {
    const response = await updateCasteCategory({ uid: item?.attributes?.uid, caste_category: values });
    const { data } = response;
    if (data?.success) {
      toggleModal();
    }
  };

  const handleOnDelete = async () => {
    try {
      const response = await deleteCasteCategory(item.attributes.uid || "");

      if (response.data?.success) {
        toggleModal();
      }
    } catch (error) {
      console.error("Error during caste category deletion:", error);
    }
  };

  // return <div>CasteCategoryActionPopoverContainer</div>;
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
        <CasteCategoriesModalBody
          isEditAction={isEditAction}
          isDeleteAction={isDeleteAction}
          form={form}
          formName={formName}
          title={translator("employeeMasters.casteCategories.edit")}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
          initialValues={initialValues}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default CasteCategoryActionPopoverContainer;
