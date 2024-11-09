import React, { useCallback, useState } from "react";
import { DELETE, EDIT } from "@/features/Academics/CourseManagement/constants";
import {
  ICreateHonor,
  IHonorsActionPopoverContainer,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import { AntdForm } from "@/core/AntdWrappers";
import {
  DELETE_HONORS_FORM,
  UPDATE_HONORS_FORM,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/constants";
import {
  useDeleteHonorMutation,
  useFetchHonorQuery,
  useUpdateHonorMutation,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/api";
import { skipToken } from "@reduxjs/toolkit/query";
import HonorsModalBody from "@/features/Academics/ProgramManagement/CurriculumScheme/Honors/component/HonorsModalBody";
import { generateUID } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";

const HonorsActionPopoverContainer: React.FC<IHonorsActionPopoverContainer> = ({
  item,
  actionList,
  curriculumSchemeProgramDropdown,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const [form] = AntdForm.useForm();
  const [deleteHonor] = useDeleteHonorMutation();
  const [updateHonor] = useUpdateHonorMutation();

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_HONORS_FORM : UPDATE_HONORS_FORM;

  const { data } = useFetchHonorQuery(isModalOpen && !isDeleteAction ? { uid: item?.attributes?.uid } : skipToken);
  const initialValues = data?.data?.attributes;

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen((status) => !status);

  const [honorsList, setHonorsList] = useState([{ uid: generateUID(), name: "", code: "" }]);

  const handleEditHonor = useCallback(
    (uid: string, updatedHonor: { name?: string; code?: string }) => {
      setHonorsList((prevHonorsList) =>
        prevHonorsList.map((honor) => (honor.uid === uid ? { ...honor, ...updatedHonor } : honor)),
      );
    },
    [honorsList],
  );

  const handleOnDelete = async () => {
    try {
      const response = await deleteHonor(item.attributes.uid);
      const { data } = response;

      if (data?.success) {
        toggleModal();
        form.resetFields();
      }
    } catch (err) {
      console.error("Error deleting honors", err);
    }
  };

  const transformHonorData = (formValues: ICreateHonor) => {
    const { scheme_uid, program_uid, ...honorFields } = formValues;

    // Initialize honors array
    const honors: { name: string; code: string }[] = [];

    // Iterate over form fields to extract honor name and code pairs
    Object.keys(honorFields).forEach((key) => {
      if (key.startsWith("honor_name_")) {
        const honorId = key.replace("honor_name_", ""); // Extract ID from key

        // Use type assertion only on the dynamic honor fields, not the entire object
        const honorName = honorFields[key as keyof typeof honorFields] as unknown as string;
        const honorCode = honorFields[`honor_code_${honorId}` as keyof typeof honorFields] as unknown as string;

        if (honorName && honorCode) {
          honors.push({
            name: honorName,
            code: honorCode,
          });
        }
      }
    });

    // Build final object in the required format
    const honorPayload = {
      scheme_uid: scheme_uid,
      program_uid: program_uid,
      honors: honors,
    };

    return honorPayload;
  };

  const handleOnUpdate = async (values: ICreateHonor) => {
    try {
      const payload = transformHonorData(values);
      const response = await updateHonor({
        uid: item.attributes.uid,
        honor: payload,
      });
      const { data } = response;
      if (data?.success) {
        toggleModal();
        form.resetFields();
      }
    } catch (err) {
      console.error("Error updating honors", err);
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
      className={
        isDeleteAction
          ? "rs-org-modal rs-org-modal-sm scrollable-modal"
          : "rs-org-modal rs-org-modal-md scrollable-modal"
      }
    >
      {isModalOpen && (
        <HonorsModalBody
          form={form}
          formName={formName}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
          isDeleteAction={isDeleteAction}
          isEditAction={isEditAction}
          honorsName={item?.attributes?.name}
          initialValues={initialValues}
          programDropdown={curriculumSchemeProgramDropdown}
          handleEditHonor={handleEditHonor}
          honorsList={honorsList}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default HonorsActionPopoverContainer;
