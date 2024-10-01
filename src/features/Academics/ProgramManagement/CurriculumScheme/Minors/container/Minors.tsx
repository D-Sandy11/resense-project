import React, { ChangeEvent, useEffect, useRef, useState, useMemo } from "react";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { AntdForm } from "@/core/AntdWrappers";
import { UNIVERSITY } from "@/features/Settings/constants";
import {
  IErrorResponse,
  IMinorsContainer,
  IMinorsCreateApiPayload,
  ISchemeMinorPayload,
  IValueLabel,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import { useFetchEducationalUnitListQuery } from "@/features/Settings/EducationalUnit/api";
import { IEducationalUnitResponse } from "@/features/Settings/EducationalUnit/educational";
import {
  useCreateMinorMutation,
  useFetchBOSMinorsListForMinorsQuery,
  useFetchMinorsQuery,
  useFetchOfferedByListQuery,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/api";
import { generateUID } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";
import MinorsBody from "@/features/Academics/ProgramManagement/CurriculumScheme/Minors/component/MinorsBody";

const MinorsContainer: React.FC<IMinorsContainer> = ({ curriculumSchemeData, isBosScheme }) => {
  const [minors_form] = AntdForm.useForm();
  const [selectedEducationUnitLabel, setSelectedEducationUnitLabel] = useState<string>("");
  const [selectedEducationUnitValue, setSelectedEducationUnitValue] = useState<string>("");

  const [selectedOfferedByValue, setSelectedOfferedByValue] = useState<string>("");
  const [usePrefixCode, setUsePrefixCode] = useState(false);
  const [selectedDepartmentCode, setSelectedDepartmentCode] = useState("");

  const getPrefixCodeValue = () => {
    if (usePrefixCode) return `${curriculumSchemeData?.code || ""}${selectedDepartmentCode}`;
    else return "";
  };

  const [createMinor] = useCreateMinorMutation();

  const [minorsList, setMinorsList] = useState([
    {
      uid: generateUID(),
      bos_minor: "",
      minor_code: "",
      minor_qualification_title: "",
    },
  ]);

  const [useGlobalPrefix, setUseGlobalPrefix] = useState(false);

  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    setUseGlobalPrefix(e.target.checked);
  };

  // Handle adding a new BOS Minor
  const handleAddMinor = () => {
    const newMinor = {
      uid: generateUID(),
      bos_minor: "",
      minor_code: "",
      minor_qualification_title: "",
    };
    setMinorsList((prevList) => [...prevList, newMinor]);
  };

  // Handle removing a BOS Minor by UID
  const handleRemoveMinor = (uid: string) => {
    setMinorsList((prevList) => prevList.filter((minor) => minor.uid !== uid));
  };

  // Handle field changes for BOS Minors
  const handleFieldChange = (uid: string, field: string, value: string) => {
    // debugger;
    setMinorsList((prevList) => prevList.map((minor) => (minor.uid === uid ? { ...minor, [field]: value } : minor)));
  };

  const [isModalOpenMinors, setIsModalOpenMinors] = useState(false);

  const { data, isSuccess: isEducationalUnitsFetchSuccess } = useFetchEducationalUnitListQuery();
  const educationUnitList = isEducationalUnitsFetchSuccess ? data?.data : [];

  const educationalUnitOptions = educationUnitList?.map((unit: IEducationalUnitResponse) => ({
    value: unit.attributes.uid,
    label: unit.attributes.name,
  }));

  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const orgType = attributes.organisation_type;

  const isUniversity = orgType === UNIVERSITY;

  const toggleModalOpenMinors = () => setIsModalOpenMinors(!isModalOpenMinors);

  const handleOnCancelMinors = () => {
    const newMinor = {
      uid: generateUID(),
      bos_minor: "",
      minor_code: "",
      minor_qualification_title: "",
    };

    toggleModalOpenMinors();
    minors_form.resetFields();
    setMinorsList([newMinor]);
    setUsePrefixCode(false);
    setSelectedDepartmentCode("");
  };

  // Ref to handle the initial fetch logic
  const initialFetchHandled = useRef(false);

  useEffect(() => {
    if (!initialFetchHandled.current && educationalUnitOptions !== undefined) {
      const firstEducationalUnit = educationalUnitOptions[0];
      setSelectedEducationUnitLabel(firstEducationalUnit?.label);
      setSelectedEducationUnitValue(firstEducationalUnit?.value);
    }
  }, [educationalUnitOptions]);

  useEffect(() => {
    const newMinor = {
      uid: generateUID(),
      bos_minor: "",
      minor_code: "",
      minor_qualification_title: "",
    };

    setMinorsList([newMinor]);
  }, [selectedOfferedByValue]);

  // Determine the query params based on the organization type
  const offeredByQueryParams =
    orgType === UNIVERSITY
      ? { edu_unit_uid: selectedEducationUnitValue, scheme_uid: curriculumSchemeData?.uid || "" }
      : { scheme_uid: curriculumSchemeData?.uid || "", edu_unit_uid: "" };

  const { data: offeredByListData } = useFetchOfferedByListQuery(offeredByQueryParams, {
    skip: !curriculumSchemeData?.uid || (orgType === UNIVERSITY && !selectedEducationUnitValue), // Skip based on the conditions
  });

  const offeredByListDataToSend = offeredByListData?.data?.department_data_list;

  // Fetch BOS minors when offered by changes
  const { data: bosMinorsData } = useFetchBOSMinorsListForMinorsQuery(
    {
      offered_by_uid: selectedOfferedByValue,
      scheme_uid: curriculumSchemeData?.uid || "",
      bos_scheme: isBosScheme,
    },
    {
      skip: !selectedOfferedByValue,
    },
  );

  const handleEducationalUnitDropdownChange = (value: string, option: IValueLabel) => {
    const newMinor = {
      uid: generateUID(),
      bos_minor: "",
      minor_code: "",
      minor_qualification_title: "",
    };

    minors_form.setFieldValue("edu_unit", value);
    setSelectedEducationUnitValue(option.value);
    setSelectedEducationUnitLabel(option.label);
    initialFetchHandled.current = true;

    // Reset offered by selection and minors list when educational unit changes
    minors_form.setFieldValue("offered_by_uid", undefined);
    setSelectedOfferedByValue("");
    setMinorsList([newMinor]);
  };

  // Fetch BOS Minors based on 'offered_by' change
  const handleOfferedByDropdownChange = useMemo(() => {
    return (value: string) => {
      setSelectedOfferedByValue(value);
    };
  }, [setMinorsList, setSelectedOfferedByValue]);

  const transformDataForApiCallUsingMinorsList = (
    payload: ISchemeMinorPayload,
    minorsList: Array<{
      uid: string;
      bos_minor: string;
      minor_code: string;
      minor_qualification_title: string;
    }>,
    isUniversity: boolean,
    isBosScheme: boolean,
  ): IMinorsCreateApiPayload => {
    const { scheme_uid, edu_unit_uid, offered_by_uid, minor_type } = payload;

    const minors = minorsList.map((minor) => ({
      ...(isBosScheme ? { bos_minor_uid: minor.bos_minor } : { minor_name: minor.bos_minor }),
      minor_code: minor.minor_code,
      minor_qual_title_uid: minor.minor_qualification_title,
    }));

    return {
      minor: {
        scheme_uid,
        ...(isUniversity && { edu_unit_uid }), // Include edu_unit_uid if it's a university
        offered_by_uid,
        minor_type,
        minors,
      },
    };
  };

  const handleFormSubmit = async (values: ISchemeMinorPayload) => {
    // Submit the form values here
    const payload = transformDataForApiCallUsingMinorsList(values, minorsList, isUniversity, isBosScheme);

    const response = await createMinor(payload);
    if (response?.data?.success) {
      const newMinor = {
        uid: generateUID(),
        bos_minor: "",
        minor_code: "",
        minor_qualification_title: "",
      };
      toggleModalOpenMinors();
      minors_form.resetFields();
      setMinorsList([newMinor]);
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      minors_form.setFields(fieldErrors);
    }
  };

  const { data: minorsData } = useFetchMinorsQuery(
    {
      scheme_uid: curriculumSchemeData?.uid || "",
      edu_unit_uid: isUniversity ? selectedEducationUnitValue : "", // Send edu_unit_uid only if it's a university, otherwise send an empty string
    },
    {
      skip: !selectedEducationUnitValue,
    },
  );

  const handleBOSMinorChange = (minorUid: string, value: string) => {
    const selectedMinor = bosMinorsData?.data?.bos_minor_list?.find((item) => item.value === value);

    if (selectedMinor) {
      // Update the minorsList state
      setMinorsList((prevList) =>
        prevList.map((minor) =>
          minor.uid === minorUid
            ? {
                ...minor,
                bos_minor: value,
                minor_qualification_title: selectedMinor.minor_qual_title.value,
              }
            : minor,
        ),
      );

      // Update the form fields
      minors_form.setFieldsValue({
        [`bos_minor_${minorUid}`]: value,
        [`minor_qualification_title_${minorUid}`]: selectedMinor.minor_qual_title.value,
      });
    }
  };

  useEffect(() => {
    minorsList.forEach((minor) => {
      minors_form.setFieldsValue({
        [`bos_minor_${minor.uid}`]: minor.bos_minor,
        [`minor_qualification_title_${minor.uid}`]: minor.minor_qualification_title,
      });
    });
  }, [minorsList, minors_form]);

  return (
    <MinorsBody
      isUniversity={isUniversity}
      isModalOpenMinors={isModalOpenMinors}
      form={minors_form}
      handleOnCancel={handleOnCancelMinors}
      toggleModalOpen={toggleModalOpenMinors}
      selectedEducationUnitLabel={selectedEducationUnitLabel}
      selectedEducationUnitValue={selectedEducationUnitValue}
      educationUnitList={educationalUnitOptions}
      handleEducationalUnitDropdownChange={handleEducationalUnitDropdownChange}
      curriculumSchemeData={curriculumSchemeData}
      offeredByListData={offeredByListDataToSend}
      useGlobalPrefix={useGlobalPrefix}
      handleCheckboxChange={handleCheckboxChange}
      handleAddMinor={handleAddMinor}
      handleRemoveMinor={handleRemoveMinor}
      handleFieldChange={handleFieldChange}
      minorsList={minorsList}
      minorQualificationTitles={bosMinorsData?.data.minor_qual_title_list}
      bosMinorsList={bosMinorsData?.data.bos_minor_list}
      handleOfferedByDropdownChange={handleOfferedByDropdownChange}
      isBosScheme={isBosScheme}
      handleFormSubmit={handleFormSubmit}
      minorsData={minorsData?.data}
      usePrefixCode={usePrefixCode}
      setUsePrefixCode={setUsePrefixCode}
      selectedDepartmentCode={selectedDepartmentCode}
      setSelectedDepartmentCode={setSelectedDepartmentCode}
      getPrefixCodeValue={getPrefixCodeValue}
      handleBOSMinorChange={handleBOSMinorChange}
    />
  );
};

export default MinorsContainer;
