import React, { useCallback, useEffect, useRef, useState, useMemo } from "react";
import { useLocation } from "react-router-dom";

import dayjs from "dayjs";
import CurriculumSchemeComponent from "@/features/Academics/ProgramManagement/CurriculumScheme/component";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import { AntdForm } from "@/core/AntdWrappers";
import { useFetchEduLevelsQuery } from "@/features/Academics/EvaluationTools/Tools/api";
import { B_UG, C_PG, TIER_I, UG_PG } from "@/features/Academics/EvaluationTools/Tools/constants";
import { IValueLabel } from "@/features/Academics/EvaluationTools/Tools/Tools";
import { transformPrograms } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";
import {
  ICloneCurriculumSchemePayload,
  ICreateCurriculumScheme,
  IErrorResponse,
  ITransformedProgram,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import curriculumSchemesApi, {
  useFetchCurriculumSchemesListQuery,
  useCreateCurriculumSchemeMutation,
  useFetchCurriculumSchemesQuery,
  useFetchProgramListQuery,
  useFetchFirstProgramListQuery,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/api";
import { useAppDispatch } from "@/redux/reduxHooks";
import { generateUID } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";
import { skipToken } from "@reduxjs/toolkit/query";
import { BOS_UNIVERSITY, NON_BOS } from "@/features/Academics/ProgramManagement/CurriculumScheme/constants";
import translator from "@/i18n/translator";
import { UNIVERSITY } from "@/features/Settings/constants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { CURRICULUM_SCHEMES_API } = API_TAG_TYPES;

const CurriculumScheme: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpenClone, setIsModalOpenClone] = useState(false);
  const [selectedSchemePrograms, setSelectedSchemePrograms] = useState<ITransformedProgram[]>([
    { uid: generateUID(), programUid: "", programValue: "" },
  ]);

  const [selectedSchemeInfoFromList, setSelectedSchemeInfoFromList] = useState<string>("");

  const [modalEduLevel, setModalEduLevel] = useState<string>("");
  const [modalEduLevelLabel, setModalEduLevelLabel] = useState<string>("");
  const [indexEduLevel, setIndexEduLevel] = useState<string>("");
  const [indexEduLevelLabel, setIndexEduLevelLabel] = useState<string>("");

  const [modalPrograms, setModalPrograms] = useState<{ uid: string; programUid: string; programValue: string }[]>([
    { uid: generateUID(), programUid: "", programValue: "" },
  ]);
  const [createCurriculumScheme] = useCreateCurriculumSchemeMutation();

  const [form] = AntdForm.useForm();
  const [cloneForm] = AntdForm.useForm();

  const location = useLocation();

  // Define routes that require `bos_scheme=true`
  // to check whether the university organisation has BOS level university / non-bos
  const bosScheme = useMemo(() => {
    if (location.pathname.includes(BOS_UNIVERSITY)) {
      return true;
    } else if (location.pathname.includes(NON_BOS)) {
      return false;
    } else {
      return false;
    }
  }, [location]);

  // use to fetch the organisation type
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const orgType = attributes.organisation_type;
  const isUniversity = orgType === UNIVERSITY;

  // Fetching education levels
  const { data: allEduLevels, isFetching: isEduLevelsFetching } = useFetchEduLevelsQuery();
  const { data: curriculumSchemesProgramListData } = useFetchCurriculumSchemesListQuery({
    edu_level: indexEduLevel,
    bos_scheme: bosScheme,
  });

  const { data: selectedCurriculumSchemeData } = useFetchCurriculumSchemesQuery(
    selectedSchemeInfoFromList
      ? {
          uid: selectedSchemeInfoFromList,
        }
      : skipToken,
  );

  const singleCurriculumSchemeDataToSend = selectedCurriculumSchemeData?.data?.attributes;
  const curriculumSchemeList = curriculumSchemesProgramListData?.data?.curriculum_scheme_list;
  const selectedScheme = curriculumSchemeList?.find((scheme) => scheme.value === selectedSchemeInfoFromList);

  // Transforming the curriculum_scheme_list to the format [{ value: '', label: '' }]
  const curriculumSchemeOptions = useMemo(() => {
    return (
      curriculumSchemesProgramListData?.data?.curriculum_scheme_list.map((scheme) => ({
        value: scheme.value,
        label: scheme.label,
      })) || []
    );
  }, [curriculumSchemesProgramListData]);

  const { data: firstProgramsListData } = useFetchFirstProgramListQuery(
    {
      edu_level: modalEduLevel,
      bos_scheme: bosScheme,
    },
    { skip: !modalEduLevel },
  );

  const dropDownProgramData = firstProgramsListData?.data?.programs_list;

  const normalEduLevelList = allEduLevels?.data?.edu_levels_list;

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

  // Ref to handle the initial fetch logic
  const initialFetchHandled = useRef(false);

  const dispatch = useAppDispatch();

  // Set initial selected education level when the data is available
  useEffect(() => {
    if (!isEduLevelsFetching && allEduLevels?.data.edu_levels_list.length && !initialFetchHandled.current) {
      const firstEduLevel = allEduLevels.data.edu_levels_list[0];

      if (firstEduLevel.value === B_UG || firstEduLevel.value === C_PG) {
        setIndexEduLevel(B_UG);
        setIndexEduLevelLabel(UG_PG);
        setModalEduLevel(B_UG);
        setModalEduLevelLabel(UG_PG);
      } else {
        // Otherwise, set it normally
        setIndexEduLevel(firstEduLevel.value);
        setIndexEduLevelLabel(firstEduLevel.label);
        setModalEduLevel(firstEduLevel.value);
        setModalEduLevelLabel(firstEduLevel.label);
      }
      // Mark initial fetch as handled to avoid resetting
      initialFetchHandled.current = true;
    }
  }, [isEduLevelsFetching, allEduLevels, modifiedEduLevelsList]);

  // Handle select change

  const handleModalEduLevelChange = (value: string, label: IValueLabel) => {
    setModalEduLevel(value);
    setModalEduLevelLabel(label.label);

    cloneForm.setFieldValue("scheme_uid", undefined);
    setModalPrograms([{ uid: generateUID(), programUid: "", programValue: "" }]);
    setSelectedSchemePrograms([{ uid: generateUID(), programUid: "", programValue: "" }]);
  };

  const handleIndexEduLevelChange = (value: string, label: IValueLabel) => {
    setIndexEduLevel(value);
    setIndexEduLevelLabel(label.label);
  };

  // Toggle modal visibility
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);
  const toggleModalOpenClone = () => setIsModalOpenClone(!isModalOpenClone);

  // Handle modal cancel action
  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
    setModalPrograms([{ uid: generateUID(), programUid: "", programValue: "" }]);
  };

  const handleOnCancelClone = () => {
    toggleModalOpenClone();
    cloneForm.resetFields();
    dispatch(curriculumSchemesApi.util.resetApiState());
    cloneForm.setFieldsValue({ program_uids: [] });
  };

  // Fetch programs when curriculum scheme is selected
  const handleSchemeSelection = async (schemeUid: string) => {
    handleSchemeInfoClick(schemeUid);

    if (singleCurriculumSchemeDataToSend?.program_list) {
      const programs = singleCurriculumSchemeDataToSend?.program_list;
      const transformedProgramsToCloneScheme = transformPrograms(programs);
      setSelectedSchemePrograms(transformedProgramsToCloneScheme);

      transformedProgramsToCloneScheme.forEach((program) => {
        cloneForm.setFieldValue(`program_${program.uid}`, program.programUid);
      });
    }
  };

  const handleSchemeInfoClick = (id: string) => {
    setSelectedSchemeInfoFromList(id);
  };

  const handleAddModalProgram = () => {
    const newProgram = { uid: generateUID(), programUid: "", programValue: "" };
    const newModalPrograms = [...modalPrograms, newProgram];
    setModalPrograms(newModalPrograms);
    setSelectedSchemePrograms(newModalPrograms);

    const formFields: { [key: string]: string } = {};
    newModalPrograms.forEach((program) => {
      formFields[`program_${program.uid}`] = program.programUid;
    });

    // Update form fields to reflect the added program
    form.setFieldsValue(formFields);
    cloneForm.setFieldsValue(formFields);
  };

  const handleProgramChange = (uid: string, value: string) => {
    const selectedProgram = dropDownProgramData?.find((item) => item.value === value);
    if (selectedProgram) {
      const updatedPrograms = modalPrograms.map((program) =>
        program.uid === uid ? { ...program, programUid: value, programValue: selectedProgram.label } : program,
      );

      setModalPrograms(updatedPrograms);
      form.setFieldsValue({ [`program_${uid}`]: value });
    }
  };

  const handleRemoveProgram = useCallback(
    (uidToRemove: string) => {
      const updatedModalPrograms = modalPrograms?.filter((program) => program.uid !== uidToRemove);
      setModalPrograms(updatedModalPrograms);
      setSelectedSchemePrograms(updatedModalPrograms);

      const formFields: { [key: string]: string } = {};
      updatedModalPrograms.forEach((program) => {
        formFields[`program_${program.uid}`] = program.programUid;
      });

      // Update form fields to reflect the removed program
      form.setFieldsValue(formFields);
      cloneForm.setFieldsValue(formFields);
    },
    [modalPrograms, form, cloneForm], // Dependencies for useCallback
  );

  // Function to transform form data
  const handleTransformData = (values: ICreateCurriculumScheme) => {
    // Collect all programs from the form values into an array
    const program_uids = modalPrograms.map((program) => program.programUid);

    // Format the approval date (using dayjs)
    const approvalDate = dayjs(values.approval_date).toISOString();

    // Prepare the payload object
    const payload = {
      edu_level: values.edu_level,
      name: values.name,
      code: values.code,
      scheme_type: values.scheme_type,
      approval_date: approvalDate,
      program_uids,
    };

    return payload;
  };

  // Function to transform form data
  const handleCloneTransformData = (values: ICloneCurriculumSchemePayload) => {
    // Collect all programs from the form values into an array
    const program_uids = values.program_uids.map((item) => item.program);

    // Format the approval date (using dayjs)
    const approvalDate = dayjs(values.approval_date).toISOString();

    // Prepare the payload object
    const payload = {
      edu_level: values.edu_level,
      name: values.name,
      code: values.code,
      scheme_type: values.scheme_type,
      approval_date: approvalDate,
      program_uids,
    };

    return payload;
  };

  const handleOnCreateSubmit = async (values: ICreateCurriculumScheme) => {
    // Transform the form data into the required payload
    const payload = {
      ...handleTransformData(values),
      scheme_type: bosScheme === true && isUniversity === true ? TIER_I : values.scheme_type,
      is_bos_scheme: bosScheme === true,
      clone: false,
    };

    const response = await createCurriculumScheme(payload);

    if (response?.data?.success) {
      toggleModalOpen();
      form.resetFields();
      setModalPrograms([{ uid: generateUID(), programUid: "", programValue: "" }]);
      dispatch(curriculumSchemesApi.util.invalidateTags([CURRICULUM_SCHEMES_API]));
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  const handleOnCloneSubmit = async (values: ICloneCurriculumSchemePayload) => {
    const payload = {
      ...values,
      ...handleCloneTransformData(values),
      scheme_uid: values.scheme_uid,
      is_bos_scheme: bosScheme === true,
      clone: true,
    };

    const response = await createCurriculumScheme(payload);

    if (response?.data?.success) {
      toggleModalOpenClone();
      cloneForm.resetFields();
      cloneForm.setFieldsValue({ program_uids: [] });
      dispatch(curriculumSchemesApi.util.invalidateTags([CURRICULUM_SCHEMES_API]));
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      cloneForm.setFields(fieldErrors);
    }
  };

  const { data: programListData } = useFetchProgramListQuery(
    {
      program_uid: modalPrograms[0].programUid,
      bos_scheme: bosScheme,
    },
    {
      skip: !modalPrograms[0].programUid,
    },
  );
  const programListDataToSend = programListData?.data?.programs_list;

  const getTitle = () => {
    if (isUniversity && bosScheme) {
      return translator("programManagement.curriculum-scheme.createUnivBOSScheme");
    } else if (isUniversity && !bosScheme) {
      return translator("programManagement.curriculum-scheme.createNONBOSInstituteScheme");
    } else {
      return translator("programManagement.curriculum-scheme.newCurrScheme");
    }
  };

  const titleForModalBody = getTitle();

  return (
    <CurriculumSchemeComponent
      eduLevels={modifiedEduLevelsList}
      selectedEduLevel={modalEduLevel}
      selectedEduLevelLabel={modalEduLevelLabel}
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
      handleEduLevelChange={handleModalEduLevelChange}
      handleSchemeInfoClick={handleSchemeInfoClick}
      selectedSchemeInfoFromList={selectedSchemeInfoFromList}
      curriculumSchemeData={singleCurriculumSchemeDataToSend}
      selectedScheme={selectedScheme}
      orgType={orgType}
      toggleModalOpenClone={toggleModalOpenClone}
      handleOnCancelClone={handleOnCancelClone}
      cloneForm={cloneForm}
      isModalOpenClone={isModalOpenClone}
      selectedSchemePrograms={selectedSchemePrograms}
      handleSchemeSelection={handleSchemeSelection}
      handleOnCloneSubmit={handleOnCloneSubmit}
      isBosScheme={bosScheme}
      programListData={programListDataToSend}
      titleForModalBody={titleForModalBody}
      normalEduLevelList={normalEduLevelList}
      handleEduLevelChangeOnIndex={handleIndexEduLevelChange}
      // index page edu levels
      selectedLevelForIndexPage={indexEduLevel}
      selectedEduLevelLabelForIndexPage={indexEduLevelLabel}
    />
  );
};

export default CurriculumScheme;
