import React, { useEffect, useState } from "react";

import { DELETE, EDIT } from "@/features/Academics/CourseManagement/constants";

import { AntdForm } from "@/core/AntdWrappers";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import { DELETE_FORM, EDIT_FORM } from "@/features/Settings/AcademicMasters/MinorQualificationTitles/constants";

import { minorsQualificationTitlesActionList } from "@/features/Settings/AcademicMasters/MinorQualificationTitles/utils";

import MinorQualificationTitleModalBody from "@/features/Settings/AcademicMasters/MinorQualificationTitles/component/MinorQualificationTitleModalBody";

import minorQualificationTitlesApi, {
  useDeleteMinorQualificationTitleMutation,
  useFetchMinorQualificationTitleQuery,
  useUpdateMinorQualificationTitleMutation,
} from "@/features/Settings/AcademicMasters/MinorQualificationTitles/api";

import { generateUID } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";

import { skipToken } from "@reduxjs/toolkit/query";

import { IFormValues } from "@/features/Settings/AcademicMasters/MinorQualificationTitles/MinorQualificationTitles";

import { IMinorQualificationActionPopoverContainer } from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { useAppDispatch } from "@/redux/reduxHooks";

const { MINOR_QUAL_LIST, MINOR_QUAL } = API_TAG_TYPES;

const MinorQualificationActionPopoverContainer: React.FC<IMinorQualificationActionPopoverContainer> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");
  const [qualificationList, setQualificationList] = useState([{ uid: generateUID(), title: "" }]);

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;
  const formName = isDeleteAction ? DELETE_FORM : EDIT_FORM;

  const [form] = AntdForm.useForm();
  const [updateMinorQualificationTitle] = useUpdateMinorQualificationTitleMutation();
  const [deleteMinorQualificationTitle] = useDeleteMinorQualificationTitleMutation();

  const dispatch = useAppDispatch();

  const { data, refetch: refetchMinorQualificationTitles } = useFetchMinorQualificationTitleQuery(
    isModalOpen ? { uid: item.attributes.uid } : skipToken,
  );
  const minorQualificationTitle = data?.data?.attributes;

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const handleEditQualification = (uid: string, updatedFields: { title?: string }) => {
    setQualificationList((prevList) =>
      prevList.map((qualification) =>
        qualification.uid === uid ? { ...qualification, ...updatedFields } : qualification,
      ),
    );
  };

  const handleOnUpdate = async (values: IFormValues) => {
    try {
      // Transform form values into the desired API structure
      const titles = Object.keys(values)
        .filter((key) => key.startsWith("qualification_title_")) // Only the keys starting with "qualification_title_"
        .map((key) => ({
          uid: key.split("qualification_title_")[1], // Extract the uid from the key
          title: values[key], // Map the input value to the title field
        }));

      const payload = {
        minor_qualification_title: {
          minor_qualification_titles: titles, // Assign the array of title objects
        },
      };

      // Send the update request
      const response = await updateMinorQualificationTitle({
        uid: item.attributes.uid,
        minor_qualification_title: payload,
      });

      if (response?.data?.success) {
        toggleModal();
        form.resetFields();
        dispatch(minorQualificationTitlesApi.util.invalidateTags([MINOR_QUAL_LIST]));
        setQualificationList([{ uid: generateUID(), title: "" }]);
      }
    } catch (err) {
      console.log("Error updating minor qualification", err);
    }
  };

  const handleOnDelete = async () => {
    try {
      const response = await deleteMinorQualificationTitle(item.attributes.uid);
      const { data } = response;

      if (data?.success) {
        toggleModal();
        form.resetFields();
        dispatch(minorQualificationTitlesApi.util.invalidateTags([MINOR_QUAL]));
        dispatch(minorQualificationTitlesApi.util.invalidateTags([MINOR_QUAL_LIST]));
      }
    } catch (err) {
      console.error("Error deleting honors", err);
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      refetchMinorQualificationTitles();
    }
  }, [isModalOpen, refetchMinorQualificationTitles]);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      actionListArray={minorsQualificationTitlesActionList(item.attributes.is_deleteable)}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={
        isDeleteAction
          ? "rs-org-modal rs-org-modal-sm scrollable-modal"
          : "rs-org-modal rs-org-modal-md scrollable-modal"
      }
    >
      {isModalOpen && (
        <MinorQualificationTitleModalBody
          form={form}
          formName={formName}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
          initialValues={minorQualificationTitle}
          isEditAction={isEditAction}
          isDeleteAction={isDeleteAction}
          qualificationList={qualificationList}
          handleEditQualification={handleEditQualification}
          setQualificationList={setQualificationList}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default MinorQualificationActionPopoverContainer;
