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
} from "../../CurriculumScheme";
import { useFetchEducationalUnitListQuery } from "@/features/Settings/EducationalUnit/api";
import { IEducationalUnitResponse } from "@/features/Settings/EducationalUnit/educational";
import {
  useCreateMinorMutation,
  useFetchBOSMinorsListForMinorsQuery,
  useFetchMinorsQuery,
  useFetchOfferedByListQuery,
} from "../../api";
import { generateUID } from "../../utils";
import MinorsBody from "../component/MinorsBody";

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

  console.log("minors list==>         ", minorsList);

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
    minors_form.setFieldValue("edu_unit", value);
    setSelectedEducationUnitValue(option.value);
    setSelectedEducationUnitLabel(option.label);
    initialFetchHandled.current = true;

    // Reset offered by selection and minors list when educational unit changes
    minors_form.setFieldValue("offered_by_uid", undefined);
    setSelectedOfferedByValue("");
  };

  // Fetch BOS Minors based on 'offered_by' change
  const handleOfferedByDropdownChange = useMemo(() => {
    return (value: string) => {
      setSelectedOfferedByValue(value);
    };
  }, [setMinorsList, setSelectedOfferedByValue]);

  // const transformDataForApiCall = (
  //   payload: ISchemeMinorPayload,
  //   isUniversity: boolean,
  //   isBosScheme: boolean,
  // ): IMinorsCreateApiPayload => {
  //   const { scheme_uid, edu_unit_uid, offered_by_uid, minor_type, ...rest } = payload;

  //   // Ensure `rest` only includes dynamic keys, excluding `scheme_uid`, `edu_unit_uid`, etc.
  //   const dynamicKeys = Object.keys(rest) as Array<keyof typeof rest>;

  //   const suffixes = Array.from(new Set(dynamicKeys.map((key) => key.split("_").pop())));

  //   const minors = suffixes.map((suffix) => {
  //     const bosMinorKey = `bos_minor_${suffix}` as keyof typeof rest;
  //     const minorCodeKey = `minor_code_${suffix}` as keyof typeof rest;
  //     const minorQualTitleKey = `minor_qualification_title_${suffix}` as keyof typeof rest;

  //     return {
  //       ...(isBosScheme ? { bos_minor_uid: rest[bosMinorKey] } : { minor_name: rest[bosMinorKey] }),
  //       minor_code: rest[minorCodeKey],
  //       minor_qual_title_uid: rest[minorQualTitleKey],
  //     };
  //   });

  //   return {
  //     minor: {
  //       scheme_uid,
  //       ...(isUniversity && { edu_unit_uid }), // Include edu_unit_uid only if it's a university
  //       offered_by_uid,
  //       minor_type,
  //       minors,
  //     },
  //   };
  // };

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
    // const payload = transformDataForApiCall(values, isUniversity, isBosScheme);
    const payload = transformDataForApiCallUsingMinorsList(values, minorsList, isUniversity, isBosScheme);

    console.log(payload, "helu payload");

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
      // handlePrefixCodeChange={handlePrefixCodeChange}
      // getPrefixCodeValue={getPrefixCodeValue}
      // usePrefixCode={usePrefixCode}
      // setUsePrefixCode={setUsePrefixCode}
    />
  );
};

export default MinorsContainer;
