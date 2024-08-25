import React, { useCallback, useEffect, useState } from "react";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import { skipToken } from "@reduxjs/toolkit/query";
import { AntdForm } from "@/core/AntdWrappers";

import {
  initialValue,
  updatedInitialValues,
  DELETE_FORM,
  UPDATE_FORM,
} from "@/features/Academics/EvaluationTools/Tools/utils";

import { DELETE } from "@/features/Academics/CourseManagement/constants";
import ToolsModalBody from "../components/ToolsModalBody";
import {
  IToolFormValues,
  IToolsActionPopoverContainer,
  IToolsCreateValues,
} from "@/features/Academics/EvaluationTools/Tools/Tools";
import {
  useDeleteToolMutation,
  useFetchDropdownDataQuery,
  useFetchEduLevelsQuery,
  useFetchToolDetailsQuery,
  useUpdateToolMutation,
} from "@/features/Academics/EvaluationTools/Tools/api";
// import { ACTIVATE, DEACTIVATE } from "@/features/Settings/constants";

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
  // TODO: to implement the activate and deactivate the tools
  // const isActivateAction = selectedAction === ACTIVATE;
  // const isDeactivateAction = selectedAction === DEACTIVATE;

  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const [deleteTool] = useDeleteToolMutation();
  const [updateTool] = useUpdateToolMutation();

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
        handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        initialValues={initialValues}
        isDeleteAction={isDeleteAction}
        toolName={item.attributes.tool_name}
        chooseMethodValues={toolsDropdownData}
        eduLevelOnEdit={matchedEduLevel}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default ToolsActionPopoverContainer;
