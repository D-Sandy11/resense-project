import React, { useCallback, useEffect, useMemo, useState } from "react";
import dayjs from "dayjs";
import { skipToken } from "@reduxjs/toolkit/query";
import { useNavigate } from "react-router-dom";

import {
  useDeleteCurriculumSchemeMutation,
  useFetchCurriculumSchemesListQuery,
  useFetchCurriculumSchemesQuery,
  useUpdateCurriculumSchemeMutation,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/api";
import { useFetchEduLevelsQuery } from "@/features/Academics/EvaluationTools/Tools/api";
import curriculumSchemesApi from "@/features/Academics/ProgramManagement/CurriculumScheme/api";

import { useAppSelector, useAppDispatch } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import CurriculumSchemeModalBody from "@/features/Academics/ProgramManagement/CurriculumScheme/component/CurriculumSchemeModalBody";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import { AntdForm } from "@/core/AntdWrappers";

import { DELETE_FORM, UPDATE_FORM } from "@/features/Academics/ProgramManagement/CurriculumScheme/constants";
import { B_UG, C_PG, UG_PG } from "@/features/Academics/EvaluationTools/Tools/constants";
import { DELETE } from "@/features/Academics/CourseManagement/constants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";

import { transformPrograms } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";

import { IValueLabel } from "@/features/Academics/EvaluationTools/Tools/Tools";

import {
  ICreateCurriculumScheme,
  ICurriculumSchemeActionPopoverContainer,
  IErrorResponse,
  IModalProgramType,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";

const { CURRICULUM_SCHEMES_API } = API_TAG_TYPES;
const { CURR_SCHEME } = ACADEMICS_ROUTES;

const CurriculumSchemeActionPopoverContainer: React.FC<ICurriculumSchemeActionPopoverContainer> = ({
  item,
  actionList,
  handleSchemeInfoClick,
  dropDownProgramData,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");
  const [selectedEduLevel, setSelectedEduLevel] = useState<string>("");
  const [selectedEduLevelLabel, setSelectedEduLevelLabel] = useState<string>("");
  const [modalPrograms, setModalPrograms] = useState<IModalProgramType[]>([{ uid: "", program: "" }]);

  const dispatch = useAppDispatch();
  const [deleteCurriculumScheme] = useDeleteCurriculumSchemeMutation();
  const [updateCurriculumScheme] = useUpdateCurriculumSchemeMutation();

  const navigate = useNavigate();

  // use to fetch the organisation type
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const orgType = attributes.organisation_type;

  const [form] = AntdForm.useForm();
  const isDeleteAction = selectedAction === DELETE;
  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const { data: allEduLevels } = useFetchEduLevelsQuery();

  const { data } = useFetchCurriculumSchemesQuery(
    isModalOpen && !isDeleteAction ? { uid: item?.uid || "" } : skipToken,
  );

  const selectedCurriculumSchemeData = data?.data?.attributes;

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen((status) => !status);

  // to pass it in the edit field
  const matchedEduLevel = useMemo(() => {
    const eduLevelValue = selectedCurriculumSchemeData?.edu_level;

    if (eduLevelValue) {
      if (eduLevelValue === B_UG || eduLevelValue === C_PG) {
        return UG_PG;
      }

      return allEduLevels?.data.edu_levels_list.find((eduLevel) => eduLevel.value === eduLevelValue)?.label;
    }
  }, [selectedCurriculumSchemeData?.edu_level, allEduLevels?.data?.edu_levels_list]);

  // Handle select change
  const handleEduLevelChange = (value: string, label: IValueLabel) => {
    form.setFieldValue("edu_level", value);
    setSelectedEduLevel(label.value);
    setSelectedEduLevelLabel(label.label);
  };

  const { data: curriculumSchemesProgramListData } = useFetchCurriculumSchemesListQuery({
    edu_level: item?.edu_level || "",
  });

  const handleAddModalProgram = () => {
    const newModalPrograms = [...modalPrograms, { uid: "", program: "" }];
    setModalPrograms(newModalPrograms);

    const formFields: { [key: string]: string } = {};
    newModalPrograms.forEach((program, index) => {
      formFields[`programs ${index}`] = program.uid;
    });

    // Update form fields to reflect the deleted tool
    form.setFieldsValue(formFields);
  };

  const handleProgramChange = (index: number, value: string) => {
    const selectedProgram = dropDownProgramData?.find((item: IValueLabel) => item.value === value);

    if (selectedProgram) {
      const updatedPrograms = [...modalPrograms];

      // Update the uid and value of the selected program
      updatedPrograms[index] = {
        ...updatedPrograms[index],
        uid: value,
        program: selectedProgram?.label,
      };

      setModalPrograms(updatedPrograms);

      // Update form fields to reflect the deleted tool
      form.setFieldsValue({ [`programs ${index}`]: value });
    }
  };

  const handleRemoveProgram = useCallback(
    (indexToDelete: number) => {
      const updatedModalPrograms = modalPrograms?.filter((_, index) => index !== indexToDelete);
      setModalPrograms(updatedModalPrograms);

      const formFields: { [key: string]: string } = {};
      updatedModalPrograms.forEach((program, index) => {
        formFields[`programs ${index}`] = program.uid;
      });

      // Update form fields to reflect the deleted program
      form.setFieldsValue(formFields);
    },
    [modalPrograms, form],
  );

  const handleOnDelete = async () => {
    try {
      const response = await deleteCurriculumScheme(item?.uid || "");

      if (response?.data?.success) {
        toggleModal();
        form.resetFields();

        if (curriculumSchemesProgramListData?.data?.curriculum_scheme_list.length) {
          const firstSchemeId = curriculumSchemesProgramListData.data?.curriculum_scheme_list[0].value;

          // Set the first curriculum scheme ID as the selected scheme info
          handleSchemeInfoClick(firstSchemeId);
          navigate(CURR_SCHEME);
        }
      }
    } catch (error) {
      console.error("error during course curriculum deletion: ", error);
    }
  };

  // Function to transform form data
  const handleTransformData = (values: ICreateCurriculumScheme) => {
    const formValues = values as ICreateCurriculumScheme & { [key: string]: string };

    // Collect all programs from the form values into an array
    const program_uids = Object.keys(formValues)
      .filter((key) => key.startsWith("programs "))
      .map((key) => formValues[key]);

    // Format the approval date (using dayjs)
    const approvalDate = dayjs(values.approval_date).toISOString();

    // Prepare the payload object
    const payload = {
      edu_level: values.edu_level,
      name: values.name,
      code: values.code,
      scheme_type: values.scheme_type,
      approval_date: approvalDate, // formatted as ISO string
      program_uids,
    };

    return payload;
  };

  const handleOnUpdate = async (values: ICreateCurriculumScheme) => {
    const payload = handleTransformData(values);
    const response = await updateCurriculumScheme({ uid: item?.uid || "", curriculum_scheme: payload });
    if (response.data?.success) {
      toggleModal();
      dispatch(curriculumSchemesApi.util.invalidateTags([CURRICULUM_SCHEMES_API]));
      form.resetFields();
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  const modifiedEduLevelsList =
    allEduLevels?.data?.edu_levels_list.reduce<Array<{ value: string; label: string }>>((acc, item) => {
      if (item.value === B_UG || item.value === C_PG) {
        if (!acc.some((el) => el.value === B_UG)) {
          acc.push({ value: B_UG, label: UG_PG });
        }
      } else {
        acc.push(item);
      }
      return acc;
    }, []) || [];

  useEffect(() => {
    if (selectedCurriculumSchemeData) {
      const modalPrograms1 = transformPrograms(selectedCurriculumSchemeData?.program_list);
      setModalPrograms(modalPrograms1);
    }
  }, [selectedCurriculumSchemeData, form, setModalPrograms, isModalOpen]);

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
        <CurriculumSchemeModalBody
          form={form}
          eduLevels={modifiedEduLevelsList}
          selectedEduLevelValue={selectedEduLevel}
          selectedEduLevelLabel={selectedEduLevelLabel}
          formName={formName}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
          isDeleteAction={isDeleteAction}
          initialValues={selectedCurriculumSchemeData}
          curriculumSchemeName={item?.name}
          handleEduLevelChange={handleEduLevelChange}
          handleAddModalProgram={handleAddModalProgram}
          handleProgramChange={handleProgramChange}
          handleRemoveProgram={handleRemoveProgram}
          modalPrograms={modalPrograms}
          orgType={orgType}
          dropDownProgramData={dropDownProgramData}
          matchedEduLevel={matchedEduLevel}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default CurriculumSchemeActionPopoverContainer;
