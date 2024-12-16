import { AntdForm } from "@/core/AntdWrappers";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ICreateHonor,
  IErrorResponse,
  IHonorsContainer,
  IValueLabel,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import {
  useCreateHonorMutation,
  useFetchHonorsListQuery,
  useGetProgramListForCurriculumSchemeHonorsQuery,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/api";
import HonorsBody from "@/features/Academics/ProgramManagement/CurriculumScheme/Honors/component/HonorsBody";
import { generateUID } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";
import { CheckboxChangeEvent } from "antd/es/checkbox";

const HonorsContainer: React.FC<IHonorsContainer> = ({ selectedSchemeInfoFromList, curriculumSchemeData }) => {
  const [honors_form] = AntdForm.useForm();
  const [selectedProgramLabel, setSelectedProgramLabel] = useState<string>("");
  const [selectedProgramValue, setSelectedProgramValue] = useState<string>("");
  const [useGlobalPrefix, setUseGlobalPrefix] = useState(false);
  const [createHonor] = useCreateHonorMutation();

  const { data: curriculumSchemeProgramList } = useGetProgramListForCurriculumSchemeHonorsQuery(
    {
      scheme_uid: curriculumSchemeData?.uid || "",
    },
    { skip: !curriculumSchemeData?.uid },
  );
  const programListDataForHonorsDropdown = curriculumSchemeProgramList?.data.programs_list;

  const handleProgramDropdownChange = (value: string, option: IValueLabel) => {
    honors_form.setFieldValue("program", value);
    setSelectedProgramLabel(option.label);
    setSelectedProgramValue(option.value);
  };

  const getPrefixCodeValue = () => {
    if (useGlobalPrefix) {
      return `${curriculumSchemeData?.code}${selectedProgramLabel.split(" - ")[0]}`;
    }
    return "";
  };

  const [isModalOpenHonors, setIsModalOpenHonors] = useState(false);
  const [honorsList, setHonorsList] = useState([{ uid: generateUID(), name: "", code: "" }]);

  // Add Honor with a unique ID
  const handleAddHonor = useCallback(() => {
    const newHonor = { uid: generateUID(), name: "", code: "" };
    // Update honorsList with the new honor
    setHonorsList((prevHonorsList) => {
      const updatedHonorsList = [...prevHonorsList, newHonor];
      // Set the new field values in the form
      honors_form.setFieldsValue({
        [`honor_name_${newHonor.uid}`]: "",
        [`honor_code_${newHonor.uid}`]: "",
      });
      // Validate the new fields
      honors_form.validateFields([`honor_name_${newHonor.uid}`, `honor_code_${newHonor.uid}`]);
      return updatedHonorsList;
    });
  }, [honorsList, honors_form]);

  // Remove Honor by UID
  const handleRemoveHonor = useCallback(
    (uid: string) => {
      const updatedHonorsList = honorsList.filter((honor) => honor.uid !== uid);
      setHonorsList(updatedHonorsList);
    },
    [honorsList],
  );

  const handleEditHonor = useCallback(
    (uid: string, updatedHonor: { name?: string; code?: string }) => {
      setHonorsList((prevHonorsList) =>
        prevHonorsList.map((honor) => (honor.uid === uid ? { ...honor, ...updatedHonor } : honor)),
      );
    },
    [honorsList],
  );

  const handleGlobalPrefixChange = async (e: CheckboxChangeEvent) => {
    setUseGlobalPrefix(e.target.checked);
  };

  const toggleModalOpenHonors = () => setIsModalOpenHonors(!isModalOpenHonors);

  const handleOnCancelHonors = () => {
    toggleModalOpenHonors();
    honors_form.resetFields();
    setHonorsList([{ uid: generateUID(), name: "", code: "" }]);
    setUseGlobalPrefix(false);
  };

  useEffect(() => {
    if (
      curriculumSchemeData?.program_list &&
      curriculumSchemeData?.program_list.length > 0 &&
      !initialFetchHandled.current
    ) {
      const firstProgram = curriculumSchemeData.program_list[0];
      setSelectedProgramLabel(firstProgram.label);
      setSelectedProgramValue(firstProgram.value);
      initialFetchHandled.current = true;
    }
  }, [
    curriculumSchemeData?.program_list,
    curriculumSchemeData,
    selectedProgramLabel,
    selectedProgramValue,
    setSelectedProgramLabel,
    setSelectedProgramValue,
  ]);

  const { data } = useFetchHonorsListQuery(
    {
      scheme_uid: selectedSchemeInfoFromList,
      program_uid: selectedProgramValue,
    },
    {
      skip: !selectedProgramValue, // Skip the query if no selectedProgramValue
    },
  );

  const honorsListData = data?.data;

  // Ref to handle the initial fetch logic
  const initialFetchHandled = useRef(false);

  const transformHonorData = (formValues: ICreateHonor, honorsList: { uid: string; name: string; code: string }[]) => {
    const { scheme_uid, program_uid } = formValues;

    // Initialize honors array by mapping the honorsList
    const honors = honorsList.map((honor) => ({
      name: honor.name,
      code: honor.code,
    }));

    // Build final object in the required format
    const honorPayload = {
      scheme_uid: scheme_uid,
      program_uid: program_uid,
      honors: honors,
    };

    return honorPayload;
  };

  const handleFormSubmit = async (values: ICreateHonor) => {
    const payLoad = transformHonorData(values, honorsList);

    const response = await createHonor(payLoad);
    if (response?.data?.success) {
      toggleModalOpenHonors();
      honors_form.resetFields();
      setHonorsList([{ uid: generateUID(), name: "", code: "" }]);
      setUseGlobalPrefix(false);
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      honors_form.setFields(fieldErrors);
    }
  };

  return (
    <HonorsBody
      honorsList={honorsList}
      handleAddHonor={handleAddHonor}
      handleRemoveHonor={handleRemoveHonor}
      handleEditHonor={handleEditHonor}
      honorsListData={honorsListData}
      curriculumSchemeData={curriculumSchemeData}
      curriculumSchemeName={curriculumSchemeData?.name}
      curriculumSchemeProgramDropdown={programListDataForHonorsDropdown}
      honors_form={honors_form}
      isModalOpenHonors={isModalOpenHonors}
      toggleModalOpenHonors={toggleModalOpenHonors}
      handleOnCancel={handleOnCancelHonors}
      handleFormSubmit={handleFormSubmit}
      selectedProgramLabel={selectedProgramLabel}
      selectedProgramValue={selectedProgramValue}
      handleProgramDropdownChange={handleProgramDropdownChange}
      useGlobalPrefix={useGlobalPrefix}
      handleGlobalPrefixChange={handleGlobalPrefixChange}
      getPrefixCodeValue={getPrefixCodeValue}
    />
  );
};

export default HonorsContainer;
