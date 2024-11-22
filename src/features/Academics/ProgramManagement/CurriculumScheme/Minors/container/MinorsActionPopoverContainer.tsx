import React, { useState, useRef, useEffect, useMemo } from "react";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import { AntdForm } from "@/core/AntdWrappers";
import {
  IMinorsActionPopoverContainer,
  IMinorsCreateApiPayload,
  ISchemeMinorPayload,
  IValueLabel,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";

import { DELETE, EDIT } from "@/features/Academics/CourseManagement/constants";
import {
  BOS_UNIVERSITY,
  DELETE_MINORS_FORM,
  NON_BOS,
  UPDATE_MINORS_FORM,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/constants";
import { skipToken } from "@reduxjs/toolkit/query";

import {
  useDeleteMinorMutation,
  useFetchBOSMinorsListForMinorsQuery,
  useFetchMinorQuery,
  useFetchOfferedByListQuery,
  useUpdateMinorMutation,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/api";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import MinorsModalBody from "@/features/Academics/ProgramManagement/CurriculumScheme/Minors/component/MinorsModalBody";
import { useFetchEducationalUnitListQuery } from "@/features/Settings/EducationalUnit/api";

import { UNIVERSITY } from "@/features/Settings/constants";
import { IEducationalUnitResponse } from "@/features/Settings/EducationalUnit/educational";
import { generateUID } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";

const MinorsActionPopoverContainer: React.FC<IMinorsActionPopoverContainer> = ({ item, actionList }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");
  const [selectedEducationUnitValue, setSelectedEducationUnitValue] = useState<string>("");

  const [minorsList, setMinorsList] = useState([
    {
      uid: generateUID(),
      bos_minor: "",
      minor_code: "",
      minor_qualification_title: "",
    },
  ]);

  const handleFieldChange = (uid: string, field: string, value: string) => {
    setMinorsList((prevList) => prevList.map((minor) => (minor.uid === uid ? { ...minor, [field]: value } : minor)));
  };

  const transformDataForApiCall = (
    payload: ISchemeMinorPayload,
    isUniversity: boolean,
    isBosScheme: boolean,
  ): IMinorsCreateApiPayload => {
    const { scheme_uid, edu_unit_uid, offered_by_uid, minor_type, ...rest } = payload;

    // Ensure `rest` only includes dynamic keys, excluding `scheme_uid`, `edu_unit_uid`, etc.
    const dynamicKeys = Object.keys(rest) as Array<keyof typeof rest>;

    const suffixes = Array.from(new Set(dynamicKeys.map((key) => key.split("_").pop())));

    const minors = suffixes.map((suffix) => {
      const bosMinorKey = `bos_minor_${suffix}` as keyof typeof rest;
      const minorCodeKey = `minor_code_${suffix}` as keyof typeof rest;
      const minorQualTitleKey = `minor_qualification_title_${suffix}` as keyof typeof rest;

      return {
        ...(isBosScheme ? { bos_minor_uid: rest[bosMinorKey] } : { minor_name: rest[bosMinorKey] }),
        minor_code: rest[minorCodeKey],
        minor_qual_title_uid: rest[minorQualTitleKey],
      };
    });

    return {
      minor: {
        scheme_uid,
        ...(isUniversity && { edu_unit_uid }), // Include edu_unit_uid only if it's a university
        offered_by_uid,
        minor_type,
        minors,
      },
    };
  };

  const [form] = AntdForm.useForm();
  const [deleteMinor] = useDeleteMinorMutation();
  const [updateMinor] = useUpdateMinorMutation();

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;
  const formName = isDeleteAction ? DELETE_MINORS_FORM : UPDATE_MINORS_FORM;

  // Define routes that require `bos_scheme=true`
  // to check whether the university organisation has BOS level university / non-bos
  const isBosScheme = useMemo(() => {
    if (location.pathname.includes(BOS_UNIVERSITY)) {
      return true;
    } else if (location.pathname.includes(NON_BOS)) {
      return false;
    } else {
      return false;
    }
  }, [location]);

  const { data: activeMinorsData, refetch: refetchSingleMinor } = useFetchMinorQuery(
    isModalOpen ? { uid: item?.attributes?.uid } : skipToken,
  );
  const initialValues = activeMinorsData?.data?.attributes;

  useEffect(() => {
    if (isModalOpen) {
      refetchSingleMinor();
    }
  }, [isModalOpen, refetchSingleMinor]);

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen((status) => !status);

  const { data, isSuccess: isEducationalUnitsFetchSuccess } = useFetchEducationalUnitListQuery({});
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

  const handleOnDelete = async () => {
    try {
      const response = await deleteMinor(item.attributes.uid);
      const { data } = response;

      if (data?.success) {
        toggleModal();
        form.resetFields();
      }
    } catch (err) {
      console.error("Error deleting honors", err);
    }
  };

  const handleOnUpdate = async (values: ISchemeMinorPayload) => {
    try {
      const payLoad = transformDataForApiCall(values, isUniversity, isBosScheme);

      const response = await updateMinor({ uid: item.attributes.uid, minor: payLoad });
      const { data } = response;
      if (data?.success) {
        toggleModal();
        form.resetFields();
      }
    } catch (err) {
      console.error("Error while updating the requested Minor", err);
    }
  };

  // Ref to handle the initial fetch logic
  const initialFetchHandled = useRef(false);

  useEffect(() => {
    if (!initialFetchHandled.current && educationalUnitOptions !== undefined) {
      const firstEducationalUnit = educationalUnitOptions[0];
      setSelectedEducationUnitValue(firstEducationalUnit?.value);
    }
  }, [educationalUnitOptions]);

  // Determine the query params based on the organization type
  const offeredByQueryParams =
    orgType === UNIVERSITY
      ? { edu_unit_uid: initialValues?.edu_unit_uid, scheme_uid: initialValues?.scheme_uid || "" }
      : { scheme_uid: initialValues?.scheme_uid || "", edu_unit_uid: "" };

  const { data: offeredByListData } = useFetchOfferedByListQuery(offeredByQueryParams, {
    skip: !initialValues?.scheme_uid || (orgType === UNIVERSITY && !initialValues?.edu_unit_uid), // Skip based on the conditions
  });

  const offeredByListDataToSend = offeredByListData?.data?.department_data_list;

  const handleEducationalUnitDropdownChange = (value: string, option: IValueLabel) => {
    form.setFieldValue("edu_unit", value);
    setSelectedEducationUnitValue(option.value);
    initialFetchHandled.current = true;

    // Reset offered by selection and minors list when educational unit changes
    form.setFieldValue("offered_by_uid", undefined);
  };

  // Fetch BOS minors when offered by changes
  const { data: bosMinorsData } = useFetchBOSMinorsListForMinorsQuery(
    {
      offered_by_uid: initialValues?.offered_by_uid || "",
      scheme_uid: initialValues?.scheme_uid || "",
      bos_scheme: isBosScheme,
    },
    {
      skip: !initialValues?.offered_by_uid,
    },
  );

  const [selectedBOSMinor, setSelectedBOSMinor] = useState<string>(initialValues?.minor_qual_title || "");

  const handleBOSMinorChange = (minorUid: string, value: string) => {
    const selectedMinor = bosMinorsData?.data?.bos_minor_list?.find((item) => item.value === value);
    handleFieldChange(minorUid, "bos_minor", value);
    setSelectedBOSMinor(value); // Set the selected BOS minor

    if (selectedMinor) {
      handleFieldChange(minorUid, "minor_qualification_title", selectedMinor.minor_qual_title.value);
      form.setFieldsValue({
        [`minor_qualification_title_${minorUid}`]: selectedMinor.minor_qual_title.value,
      });
    }
  };

  useEffect(() => {
    if (isUniversity && isBosScheme && bosMinorsData?.data?.bos_minor_list && initialValues) {
      const initialBOSMinor = bosMinorsData.data.bos_minor_list.find(
        (minor) => minor.value === initialValues.bos_minor_uid,
      );
      if (initialBOSMinor) {
        setSelectedBOSMinor(initialBOSMinor.minor_qual_title.label);
      }
    }
  }, [isUniversity, isBosScheme, bosMinorsData, initialValues]);

  useEffect(() => {
    if (isUniversity && isBosScheme && initialValues) {
      handleBOSMinorChange && handleBOSMinorChange(initialValues.uid, initialValues.bos_minor_uid);
    }
  }, [initialValues]);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      actionListArray={actionList}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      selectedAction={selectedAction}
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
        <MinorsModalBody
          form={form}
          formName={formName}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
          isDeleteAction={isDeleteAction}
          isEditAction={isEditAction}
          initialValues={initialValues}
          offeredByListData={offeredByListDataToSend}
          selectedEducationUnitValue={selectedEducationUnitValue}
          educationUnitList={educationalUnitOptions}
          isUniversity={isUniversity}
          bosMinorsList={bosMinorsData?.data.bos_minor_list}
          minorQualificationTitles={bosMinorsData?.data.minor_qual_title_list}
          isBosScheme={isBosScheme}
          handleFieldChange={handleFieldChange}
          handleEducationalUnitDropdownChange={handleEducationalUnitDropdownChange}
          selectedBOSMinor={selectedBOSMinor}
          handleBOSMinorChange={handleBOSMinorChange}
          minorsList={minorsList}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default MinorsActionPopoverContainer;
