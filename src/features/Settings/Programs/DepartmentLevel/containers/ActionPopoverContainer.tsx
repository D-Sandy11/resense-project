/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { Form } from "antd";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import { programActionList, updatedCloseProgramInitialValues, updatedInitialValues } from "../../utils";
import { CLOSE_PROGRAM, DELETE, EDIT, PROGRAM_TYPES } from "@/features/Settings/constants";
import CustomConfirmDeleteModal from "@/shared/CustomConfirmDeleteModal";
import CloseProgram from "../../SharedComponents/CloseProgram";
import { AntdForm } from "@/core/AntdWrappers";
import {
  useCloseProgramMutation,
  useDeleteProgramMutation,
  useFetchCommYearOptionsQuery,
  useFetchDepartmentsOptionsQuery,
  useFetchEduLevelFacultyCommYearOptionsQuery,
  useFetchProgramQuery,
  useFetchYearOfImplementationOptionsQuery,
} from "../../api";
import { skipToken } from "@reduxjs/toolkit/query";
import { useFetchProgramStructureConstantsQuery } from "@/features/Settings/AcademicMasters/ProgramStructures/api";
import { FORM_KEYS } from "../../constants";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

const { COMMENCEMENT_YEAR, CLOSURE_YEAR, EDUCATION_LEVEL } = FORM_KEYS;
interface IActionPopoverContainer {
  item: any;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Maintaining the selected action name
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  //initial values for update form
  const [initialValues, setInitialValues] = useState<any | object>({});
  const [closeProgramInitialValues, setCloseProgramInitialValues] = useState<any | object>({});

  //Create a form instance
  const [form] = Form.useForm();

  const isEdit = selectedAction === EDIT;
  const isClose = selectedAction === CLOSE_PROGRAM;
  const isDelete = selectedAction === DELETE;

  const selectedCommencementYear = AntdForm.useWatch(COMMENCEMENT_YEAR, form);
  const selectedEducationLevel = AntdForm.useWatch(EDUCATION_LEVEL, form);

  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

  // Query to fetch system constants
  const { data: systemConstantsData } = useFetchProgramStructureConstantsQuery({
    value: [PROGRAM_TYPES],
  });

  // Query to fetch Departments data
  const { data: departmentsData } = useFetchDepartmentsOptionsQuery(
    selectedEducationLevel ? { edu_level: selectedEducationLevel } : skipToken,
  );

  // Query to fetch Education level data
  const { data: educationLevelAndCommencementYear } = useFetchEduLevelFacultyCommYearOptionsQuery({});

  // Query to fetch Commencement year  data
  const { data: commencementYearData } = useFetchCommYearOptionsQuery({ org_uid: org_uid });

  // Query to fetch Year of implementation data
  const { data: yearOfImplementationData } = useFetchYearOfImplementationOptionsQuery(
    selectedCommencementYear
      ? {
          year: selectedCommencementYear,
        }
      : skipToken,
  );

  //close program mutation
  const [deleteProgram] = useDeleteProgramMutation();

  //delete program mutation
  const [closeProgram] = useCloseProgramMutation();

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
      const response = await closeProgram({
        data: {
          program: {
            closure_year: values[CLOSURE_YEAR],
          },
        },
        programId: item.uid,
      });

      const { data } = response;

      if (data?.success) {
        toggleModal();
      }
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

  useEffect(() => {
    const newInitialValues = updatedCloseProgramInitialValues(programData);
    setCloseProgramInitialValues(newInitialValues);
    form.setFieldsValue(newInitialValues);
  }, [programData, form]);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      actionListArray={programActionList(programData?.status)}
      form={form}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      handleOnEditSubmit={handleOnEditSubmit}
      isEdit={isEdit}
      className={isDelete ? "rs-org-modal rs-org-modal-sm" : "rs-org-modal rs-org-modal-md"}
      initialValues={initialValues}
    >
      <AntdForm
        layout="vertical"
        initialValues={isDelete ? {} : closeProgramInitialValues}
        form={form}
        name={formName}
        onFinish={handleOnSubmit}
      >
        {isDelete ? (
          <CustomConfirmDeleteModal value={item.name} />
        ) : (
          <CloseProgram
            isDepartment={true}
            systemConstantsData={systemConstantsData?.data}
            departmentOptions={departmentsData?.data}
            eduLevelOptions={educationLevelAndCommencementYear?.data?.edu_level}
            commencementYearOptions={commencementYearData?.data?.academic_years_dropdown}
            yearOfImplementationOptions={yearOfImplementationData?.data?.academic_years_dropdown}
          />
        )}
      </AntdForm>
    </NewCustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
