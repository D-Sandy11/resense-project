import React, { useCallback, useEffect, useRef, useState } from "react";
import dayjs from "dayjs";
import CurriculumSchemeComponent from "@/features/Academics/ProgramManagement/CurriculumScheme/component";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import { AntdForm } from "@/core/AntdWrappers";
import { useFetchEduLevelsQuery } from "@/features/Academics/EvaluationTools/Tools/api";
import { B_UG, C_PG, UG_PG } from "@/features/Academics/EvaluationTools/Tools/constants";
import { IValueLabel } from "@/features/Academics/EvaluationTools/Tools/Tools";
import {
  ICreateCurriculumScheme,
  IErrorResponse,
  IModalProgramType,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import {
  useFetchCurriculumSchemesListQuery,
  useCreateCurriculumSchemeMutation,
  useFetchCurriculumSchemesQuery,
  // useFetchHonorsListQuery,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/api";

const CurriculumScheme: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEduLevel, setSelectedEduLevel] = useState<string>("");

  const [selectedEduLevelLabel, setSelectedEduLevelLabel] = useState<string>("");
  const [selectedSchemeInfoFromList, setSelectedSchemeInfoFromList] = useState<string>("");

  const [modalPrograms, setModalPrograms] = useState<IModalProgramType[]>([{ uid: "", program: "" }]);
  const [createCurriculumScheme] = useCreateCurriculumSchemeMutation();

  const [form] = AntdForm.useForm();

  // use to fetch the organisation type
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const orgType = attributes.organisation_type;

  // Fetching education levels
  const { data: allEduLevels, isFetching: isEduLevelsFetching } = useFetchEduLevelsQuery();
  const { data: curriculumSchemesProgramListData } = useFetchCurriculumSchemesListQuery({
    edu_level: selectedEduLevel,
  });

  const { data: selectedCurriculumSchemeData } = useFetchCurriculumSchemesQuery({
    uid: selectedSchemeInfoFromList,
  });

  const singleCurriculumSchemeDataToSend = selectedCurriculumSchemeData?.data?.attributes;
  const curriculumSchemeList = curriculumSchemesProgramListData?.data?.curriculum_scheme_list;
  const selectedScheme = curriculumSchemeList?.find((scheme) => scheme.value === selectedSchemeInfoFromList);

  // Transforming the curriculum_scheme_list to the format [{ value: '', label: '' }]
  const curriculumSchemeOptions = curriculumSchemesProgramListData?.data?.curriculum_scheme_list.map((scheme) => ({
    value: scheme.value,
    label: scheme.label,
  }));

  const dropDownProgramData = curriculumSchemesProgramListData?.data?.programs_list;

  // Ref to handle the initial fetch logic
  const initialFetchHandled = useRef(false);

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

  // Handle select change
  const handleEduLevelChange = (value: string, label: IValueLabel) => {
    form.setFieldValue("edu_level", value);
    setSelectedEduLevel(label.value);
    setSelectedEduLevelLabel(label.label);
  };

  // Toggle modal visibility
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  // Handle modal cancel action
  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
    setModalPrograms([{ uid: "", program: "" }]);
  };

  // Set initial selected education level when the data is available
  useEffect(() => {
    if (!isEduLevelsFetching && allEduLevels?.data.edu_levels_list.length && !initialFetchHandled.current) {
      const firstEduLevel = allEduLevels.data.edu_levels_list[0];

      if (firstEduLevel.value === B_UG || firstEduLevel.value === C_PG) {
        setSelectedEduLevel(B_UG);
        setSelectedEduLevelLabel(UG_PG);
      } else {
        // Otherwise, set it normally
        setSelectedEduLevel(firstEduLevel.value);
        setSelectedEduLevelLabel(firstEduLevel.label);
      }
      // Mark initial fetch as handled to avoid resetting
      initialFetchHandled.current = true;
    }
  }, [isEduLevelsFetching, allEduLevels, modifiedEduLevelsList]);

  const handleSchemeInfoClick = (id: string) => {
    setSelectedSchemeInfoFromList(id);
  };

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
    const selectedProgram = dropDownProgramData?.find((item) => item.value === value);
    if (selectedProgram) {
      const updatedPrograms = [...modalPrograms];

      // Update the uid and value of the selected program
      updatedPrograms[index] = {
        ...updatedPrograms[index],
        uid: value,
        program: selectedProgram?.label,
      };

      setModalPrograms(updatedPrograms);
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
    [modalPrograms, form], // Dependencies for useCallback
  );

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

  const handleOnCreateSubmit = async (values: ICreateCurriculumScheme) => {
    // Transform the form data into the required payload
    const payload = handleTransformData(values);

    const response = await createCurriculumScheme(payload);

    if (response?.data?.success) {
      toggleModalOpen();
      form.resetFields();
      setModalPrograms([{ uid: "", program: "" }]);
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  return (
    <CurriculumSchemeComponent
      eduLevels={modifiedEduLevelsList}
      selectedEduLevel={selectedEduLevel}
      selectedEduLevelLabel={selectedEduLevelLabel}
      form={form}
      isModalOpen={isModalOpen}
      toggleModalOpen={toggleModalOpen}
      handleOnCancel={handleOnCancel}
      modalPrograms={modalPrograms}
      handleAddModalProgram={handleAddModalProgram}
      handleProgramChange={handleProgramChange}
      curriculumSchemeOptions={curriculumSchemeOptions || [{ value: "", label: "" }]}
      dropDownProgramData={dropDownProgramData || [{ value: "", label: "" }]}
      handleRemoveProgram={handleRemoveProgram}
      handleFormSubmit={handleOnCreateSubmit}
      handleEduLevelChange={handleEduLevelChange}
      handleSchemeInfoClick={handleSchemeInfoClick}
      selectedSchemeInfoFromList={selectedSchemeInfoFromList}
      curriculumSchemeData={singleCurriculumSchemeDataToSend}
      selectedScheme={selectedScheme}
      orgType={orgType}
    />
  );
};

export default CurriculumScheme;
