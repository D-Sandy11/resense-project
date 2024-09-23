import React, { useEffect, useState } from "react";

import BoardOfStudiesModalBody from "@/features/Settings/BoardOfStudies/BoardOfStudy/components/BoardOfStudiesModalBody";

import { AntdForm } from "@/core/AntdWrappers";
import { skipToken } from "@reduxjs/toolkit/query";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import {
  useDeleteBoardOfStudyMutation,
  useFetchFacultyOfStudyQuery,
  useShowBoardOfStudyQuery,
  useUpdateBoardOfStudyMutation,
} from "@/features/Settings/BoardOfStudies/BoardOfStudy/api";

import {
  boardOfStudiesActionList,
  initialValue,
  mapFaculty,
  updatedInitialValues,
} from "@/features/Settings/BoardOfStudies/BoardOfStudy/utils";

import {
  IActionPopoverContainer,
  IBoardOfStudy,
  IBoardOfStudyType,
  IFaculty,
} from "@/features/Settings/BoardOfStudies/BoardOfStudies";
import { DELETE_FORM, EDIT, UPDATE_FORM } from "@/features/Settings/BoardOfStudies/BoardOfStudy/constant";
import { DELETE } from "@/utils/constants/apiConstants";

const ActionPopover: React.FC<IActionPopoverContainer> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const [facultyData, setFacultyData] = useState<Array<{ value: string; label: string }>>([]);
  const [subFacultyData, setSubFacultyData] = useState<Array<{ value: string; label: string }>>([]);
  const [initialValues, setInitialValues] = useState<IBoardOfStudyType | undefined>(initialValue);
  const { data: dropdownData, isSuccess: isDropdownDataSucess } = useFetchFacultyOfStudyQuery();

  const isDeleteAction = selectedAction === DELETE;
  const isEditSelected = selectedAction === EDIT;
  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const [updateBoardOfStudyMutation] = useUpdateBoardOfStudyMutation();
  const [deleteBoardOfStudyMutation] = useDeleteBoardOfStudyMutation();

  const { data, refetch } = useShowBoardOfStudyQuery(isEditSelected ? { uid: item.attributes.uid } : skipToken);

  const showBoardOfStudy = data?.data?.attributes;

  const [form] = AntdForm.useForm();

  useEffect(() => {
    if (initialValues?.faculty_of_study_uid) {
      handleFacultyChange(initialValues.faculty_of_study_uid);
    }
  }, [initialValues?.faculty_of_study_uid]);

  useEffect(() => {
    if (
      subFacultyData.length &&
      initialValues?.subfaculty_of_study &&
      form.getFieldValue("faculty_of_study_uid") == initialValues?.faculty_of_study_uid
    ) {
      form.setFieldsValue({
        subfaculty_of_study: initialValues?.subfaculty_of_study,
      });
    }
  }, [subFacultyData, initialValues?.subfaculty_of_study, form]);

  useEffect(() => {
    if (isDropdownDataSucess) {
      setFacultyData(mapFaculty(dropdownData));
    }
  }, [dropdownData, isDropdownDataSucess]);

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const handleFacultyChange = (selectedFacultyValue: string) => {
    const selectedLevel = dropdownData?.data?.faculty?.find((level: IFaculty) => level.value === selectedFacultyValue);
    if (selectedLevel) {
      setSubFacultyData(selectedLevel.sub_faculty || []);
      form.setFieldsValue({ subfaculty_of_study: [] });
    }
  };

  const handleOnUpdate = async (values: IBoardOfStudyType) => {
    const boardOfStudiesData: IBoardOfStudy = {
      board_of_study: {
        name: values.name,
        code: values.code,
        faculty_of_study_uid: values.faculty_of_study_uid,
        subfaculty_of_study: values.subfaculty_of_study,
      },
    };

    const response = await updateBoardOfStudyMutation({
      id: item.attributes.uid,
      data: boardOfStudiesData,
    });
    const { data } = response;

    if (data?.success) {
      toggleModal();
      form.resetFields();
    }
  };

  const handleOnDelete = async () => {
    const response = await deleteBoardOfStudyMutation(item.attributes.uid);
    const { data } = response;

    if (data?.success) {
      toggleModal();
    }
  };

  useEffect(() => {
    if (selectedAction === EDIT && isModalOpen) {
      refetch();
    }
  }, [selectedAction, refetch, isModalOpen]);

  useEffect(() => {
    if (showBoardOfStudy) {
      const newInitialValues = updatedInitialValues(showBoardOfStudy);
      setInitialValues(newInitialValues);

      form.setFieldsValue(newInitialValues);
    }
  }, [showBoardOfStudy, form]);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      actionListArray={boardOfStudiesActionList(item.attributes.is_editable, item.attributes.is_deletable)}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={!isDeleteAction ? "rs-org-modal rs-org-modal-md" : "rs-org-modal rs-org-modal-sm"}
    >
      <BoardOfStudiesModalBody
        formName={formName}
        form={form}
        isDeleteAction={isDeleteAction}
        handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        facultyData={facultyData}
        subFacultyData={subFacultyData}
        handleFacultyChange={handleFacultyChange}
        initialValues={initialValues}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default ActionPopover;
