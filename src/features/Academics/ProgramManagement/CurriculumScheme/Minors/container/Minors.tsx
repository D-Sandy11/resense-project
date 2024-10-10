/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { ChangeEvent, useEffect, useRef, useState } from "react";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { AntdForm } from "@/core/AntdWrappers";
import { UNIVERSITY } from "@/features/Settings/constants";
import { IBOSMinorsContainer, IValueLabel } from "../../CurriculumScheme";
import { useFetchEducationalUnitListQuery } from "@/features/Settings/EducationalUnit/api";
import { IEducationalUnitResponse } from "@/features/Settings/EducationalUnit/educational";
import { useFetchOfferedByListQuery } from "../../api";
import { generateUID } from "../../utils";
import { useFetchMinorQualificationTitlesQuery } from "@/features/Settings/AcademicMasters/MinorQualificationTitles/api";
import MinorsBody from "../component/MinorsBody";

const MinorsContainer: React.FC<IBOSMinorsContainer> = ({ curriculumSchemeData }) => {
  const [minors_form] = AntdForm.useForm();
  const [selectedEducationUnitLabel, setSelectedEducationUnitLabel] = useState<string>("");
  const [selectedEducationUnitValue, setSelectedEducationUnitValue] = useState<string>("");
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
  const handleFieldChange = (uid: string, field: any, value: string) => {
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
  };

  const handleEducationalUnitDropdownChange = (value: string, option: IValueLabel) => {
    minors_form.setFieldValue("edu_unit", value);
    setSelectedEducationUnitValue(option.value);
    setSelectedEducationUnitLabel(option.label);

    initialFetchHandled.current = true;
    minors_form.setFieldValue("offered_by_uid", undefined);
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

  const { data: offeredByListData } = useFetchOfferedByListQuery(
    {
      edu_unit_uid: selectedEducationUnitValue,
      scheme_uid: curriculumSchemeData?.uid || "",
    },
    {
      skip: !selectedEducationUnitValue, // Skip API call if selectedEducationUnitValue is empty
    },
  );
  const offeredByListDataToSend = offeredByListData?.data?.department_data_list;

  const { data: minorQualList } = useFetchMinorQualificationTitlesQuery();
  const minorQualificationTitles = minorQualList?.data.map((item) => ({
    value: item.attributes.uid,
    label: item.attributes.title,
  }));
  return (
    <MinorsBody
      isUniversity={orgType === UNIVERSITY}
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
      minorQualificationTitles={minorQualificationTitles}
    />
  );
};

export default MinorsContainer;
