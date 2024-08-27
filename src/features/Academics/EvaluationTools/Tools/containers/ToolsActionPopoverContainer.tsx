import React, { useCallback, useEffect, useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";

import ToolsModalBody from "../components/ToolsModalBody";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import { AntdForm } from "@/core/AntdWrappers";
import {
  useDeleteToolMutation,
  useFetchDropdownDataQuery,
  useFetchEduLevelsQuery,
  useFetchToolDetailsQuery,
  useToggleToolMutation,
  useUpdateToolMutation,
} from "@/features/Academics/EvaluationTools/Tools/api";

import {
  initialValue,
  updatedInitialValues,
  DELETE_FORM,
  UPDATE_FORM,
  ACTIVATE_FORM,
  DEACTIVATE_FORM,
} from "@/features/Academics/EvaluationTools/Tools/utils";

import { DELETE } from "@/features/Academics/CourseManagement/constants";
import { ACTIVATE, DEACTIVATE } from "@/features/Settings/constants";
import {
  IToolFormValues,
  IToolsActionPopoverContainer,
  IToolsCreateValues,
} from "@/features/Academics/EvaluationTools/Tools/Tools";

const ToolsActionPopoverContainer: React.FC<IToolsActionPopoverContainer> = ({ item, actionList }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");
  const [initialValues, setInitialValues] = useState<IToolFormValues | undefined>(initialValue);

  const { data: toolsDropdownData } = useFetchDropdownDataQuery({
    edu_level: item.attributes.edu_level || "",
    is_active: true,
  });

  const isDeleteAction = selectedAction === DELETE;

  const isActivateAction = selectedAction === ACTIVATE;
  const isDeactivateAction = selectedAction === DEACTIVATE;

  const formName = isDeleteAction
    ? DELETE_FORM
    : isActivateAction
      ? ACTIVATE_FORM
      : isDeactivateAction
        ? DEACTIVATE_FORM
        : UPDATE_FORM;

  const [deleteTool] = useDeleteToolMutation();
  const [updateTool] = useUpdateToolMutation();
  const [toggleTool] = useToggleToolMutation();
  // const [deactivateTool] = useDeactivateToolMutation();

  const { data } = useFetchToolDetailsQuery(isModalOpen && !isDeleteAction ? { uid: item.attributes.uid } : skipToken);

  const { data: allEduLevels } = useFetchEduLevelsQuery();

  const showTools = data?.data?.attributes;
  const [form] = AntdForm.useForm();

  useEffect(() => {
    if (showTools) {
      const newInitialValues = updatedInitialValues(showTools);
      setInitialValues(newInitialValues);
      form.setFieldsValue(newInitialValues);
    }
  }, [showTools, form]);

  // to pass it in the edit field
  const matchedEduLevel = allEduLevels?.data.edu_levels_list.find(
    (eduLevel) => eduLevel.value === showTools?.edu_level,
  )?.label;

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // handle update function for Edit Tool
  const handleOnUpdate = useCallback(
    async (values: IToolsCreateValues) => {
      try {
        const response = await updateTool({
          uid: showTools?.uid || "",
          tool: values,
        });
        if (response?.data?.success) {
          toggleModal();
        }
      } catch (error) {
        console.error(error);
      }
    },
    [showTools, toggleModal, updateTool],
  );

  const handleOnDelete = async () => {
    try {
      const response = await deleteTool(item.attributes.uid || "");

      if (response.data?.success) {
        toggleModal();
      }
    } catch (error) {
      console.error("Error during tool deletion:", error);
    }
  };

  const handleOnActivate = async () => {
    try {
      const response = await toggleTool({ uid: item.attributes.uid, is_active: true }).unwrap();

      if (response?.success) {
        toggleModal();
      }
      // Show success message or trigger a re-fetch of data
    } catch (error) {
      console.error("Failed to activate tool:", error);
      // Handle error, perhaps show a notification
    }
  };

  const handleOnDeactivate = async () => {
    try {
      const response = await toggleTool({ uid: item.attributes.uid, is_active: false }).unwrap();
      // Show success message or trigger a re-fetch of data
      if (response?.success) {
        toggleModal();
      }
    } catch (error) {
      console.error("Failed to deactivate tool:", error);
      // Handle error, perhaps show a notification
    }
  };

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      actionListArray={actionList}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={!isDeleteAction ? "rs-org-modal rs-org-modal-md" : "rs-org-modal rs-org-modal-sm"}
    >
      <ToolsModalBody
        formName={formName}
        form={form}
        handleFormSubmit={
          isDeleteAction
            ? handleOnDelete
            : isActivateAction
              ? handleOnActivate
              : isDeactivateAction
                ? handleOnDeactivate
                : handleOnUpdate
        }
        initialValues={initialValues}
        isDeleteAction={isDeleteAction}
        isActivateAction={isActivateAction}
        isDeactivateAction={isDeactivateAction}
        toolName={item.attributes.tool_name}
        chooseMethodValues={toolsDropdownData}
        eduLevelOnEdit={matchedEduLevel}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default ToolsActionPopoverContainer;
