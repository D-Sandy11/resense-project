import { AntdForm } from "@/core/AntdWrappers";
import NewCustomModal from "@/shared/NewCustomModal";
import React, { useMemo } from "react";
import { CLONE_CURRICULUM_SCHEME } from "@/features/Academics/ProgramManagement/CurriculumScheme/constants";
import translator from "@/i18n/translator";
import curriculumSchemesApi, {
  useCreateCurriculumSchemeMutation,
  useFetchCurriculumSchemesQuery,
  useFetchFirstProgramListQuery,
  useFetchProgramListQuery,
  useFetchCurriculumSchemesListToCloneSchemesQuery,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/api";
import CloneSchemeModalBody from "@/features/Academics/ProgramManagement/CurriculumScheme/component/CloneSchemeModalBody";
import {
  ICloneCurriculumSchemeContainer,
  ICloneCurriculumSchemePayload,
  IErrorResponse,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import dayjs from "dayjs";
import { useAppDispatch } from "@/redux/reduxHooks";

import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const cloneFormName = CLONE_CURRICULUM_SCHEME;
const { CURRICULUM_SCHEMES_API } = API_TAG_TYPES;

const CloneCurriculumSchemeContainer: React.FC<ICloneCurriculumSchemeContainer> = ({
  isUniversity,
  isBosScheme,
  normalEduLevelList,
  isModalOpenClone,
  handleOnCancelClone,
  toggleModalOpenClone,
  cloneForm,
}) => {
  const [createCurriculumScheme] = useCreateCurriculumSchemeMutation();
  const dispatch = useAppDispatch();

  // fields watch for clone scheme
  const cloneEduLevel = AntdForm.useWatch("edu_level", cloneForm);
  const cloneSchemeUid = AntdForm.useWatch("scheme_uid", cloneForm);
  const cloneProgramUids = AntdForm.useWatch("program_uids", cloneForm);

  // education level change, in clone scheme
  const handleCloneEduLevelChange = (value: string) => {
    cloneForm.setFieldsValue({ edu_level: value });
    cloneForm.setFieldsValue({ scheme_uid: undefined });
    cloneForm.setFieldsValue({ program_uids: [] });
  };

  // fetch dropdown data based on first curriculum scheme selected, in clone scheme
  const { data: firstProgramForCloneData } = useFetchFirstProgramListQuery({
    edu_level: cloneEduLevel,
    bos_scheme: isBosScheme,
  });

  // need to get programs of this curriculum scheme below, in clone scheme
  const { data: selectedCurriculumSchemesDataForCloneScheme } = useFetchCurriculumSchemesQuery(
    { uid: cloneSchemeUid },
    { skip: !cloneSchemeUid },
  );

  // fetch curriculum schemes list, in clone scheme
  const { data: curriculumSchemesAndProgramsListDataForCloneScheme } = useFetchCurriculumSchemesListToCloneSchemesQuery(
    {
      edu_level: cloneEduLevel,
      bos_scheme: isBosScheme,
    },
  );

  const curriculumSchemeOptionsForCloneData = useMemo(() => {
    return (
      curriculumSchemesAndProgramsListDataForCloneScheme?.data?.curriculum_scheme_list.map((scheme) => ({
        value: scheme.value,
        label: scheme.label,
      })) || []
    );
  }, [curriculumSchemesAndProgramsListDataForCloneScheme, cloneForm]);

  const dropdownProgramDataForClone = firstProgramForCloneData?.data.programs_list;

  // these are programs of that selected scheme to get cloned, in clone scheme
  const programsForCloneScheme = selectedCurriculumSchemesDataForCloneScheme?.data.attributes.program_list;

  const { data: programListDataForClone } = useFetchProgramListQuery(
    {
      program_uid: cloneProgramUids?.[0]?.program || "",
      bos_scheme: isBosScheme,
    },
    {
      skip: !cloneProgramUids?.[0]?.program,
    },
  );

  const programListBasedOnFirstSelection = programListDataForClone?.data.programs_list;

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

  const handleOnCloneSubmit = async (values: ICloneCurriculumSchemePayload) => {
    const payload = {
      ...values,
      ...handleCloneTransformData(values),
      scheme_uid: values.scheme_uid,
      is_bos_scheme: isBosScheme === true,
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

  return (
    isModalOpenClone && (
      <NewCustomModal
        form={cloneForm}
        formName={cloneFormName}
        title={translator("programManagement.curriculum-scheme.cloneScheme")}
        isOpen={isModalOpenClone}
        closable={false}
        primaryButtonText={translator("courseMaster.createButton")}
        cancelText={translator("courseMaster.cancelButton")}
        className="full-screen-modal"
        handleOnCancel={handleOnCancelClone}
      >
        <CloneSchemeModalBody
          isUniversity={isUniversity}
          handleEduLevelChange={handleCloneEduLevelChange}
          eduLevels={normalEduLevelList}
          form={cloneForm}
          formName={cloneForm}
          dropDownProgramData={dropdownProgramDataForClone}
          curriculumSchemeOptions={curriculumSchemeOptionsForCloneData}
          programListData={programListBasedOnFirstSelection}
          handleFormSubmit={handleOnCloneSubmit}
          handleCloneEduLevelChange={handleCloneEduLevelChange}
          programsForCloneScheme={programsForCloneScheme}
        />
      </NewCustomModal>
    )
  );
};

export default CloneCurriculumSchemeContainer;
