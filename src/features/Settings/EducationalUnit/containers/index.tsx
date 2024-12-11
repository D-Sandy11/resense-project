import React, { useEffect, useMemo, useState } from "react";

import { AntdForm } from "@/core/AntdWrappers";
import EducationalUnitComponent from "@/features/Settings/EducationalUnit/components";

import {
  useCreateEducationalUnitMutation,
  useFetchEducationalUnitListQuery,
} from "@/features/Settings/EducationalUnit/api";

import { IEducationalData, IEducationalUnitResponseData } from "@/features/Settings/EducationalUnit/educational";
import { IErrorResponse } from "@/features/Settings/settings";
import { getCampusList } from "@/features/Settings/EducationalUnit/utils";
import { CAMPUS, EDUCATIONAL_UNIT } from "../../constants";
import { ILabelValueProps } from "../../Campuses/campuses";
import { getCalendarYearOptions } from "../../Campuses/utils";
import { createEducationalUnit } from "../constants";
import departmentsApi from "../../Departments/api";
import { useAppDispatch } from "@/redux/reduxHooks";

const EducationalUnit: React.FC = () => {
  const dispatch = useAppDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCampus, setSelectedCampus] = useState("");
  const [AvailableCampuses, setAvailableCampuses] = useState<ILabelValueProps[]>([]);
  const [selectedCampusModalValue, setSelectedCampusModalValue] = useState("");
  const [searchEducationalUnit, setSearchEducationalUnit] = useState("");

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
    form.setFieldsValue({ campus_uid: selectedCampus });
    setSelectedCampusModalValue(selectedCampus);
  };

  const { data: campusList } = useFetchEducationalUnitListQuery({ type: CAMPUS });
  const {
    data: educationalUnitList,
    isLoading: isEducationalListLoading,
    refetch: refetchEduUnitList,
  } = useFetchEducationalUnitListQuery(
    { type: EDUCATIONAL_UNIT, campus_uid: selectedCampus },
    { skip: selectedCampus?.length ? false : true },
  );

  const establishmentYearOptions = useMemo(() => {
    const currentCampusDetails = campusList?.data.find((ele) => ele.attributes.uid === selectedCampusModalValue);

    return getCalendarYearOptions(
      currentCampusDetails?.attributes.establishment_year?.slice(0, 4),
      currentCampusDetails?.attributes?.update_establishment_year_upto,
    );
  }, [selectedCampusModalValue]);

  // Mutation to create new admin
  const [createEducationalUnitMutation] = useCreateEducationalUnitMutation();

  // Create a form instance
  const [form] = AntdForm.useForm();

  //On click of create new Educational unit button
  const handleOnSubmit = async (values: IEducationalData) => {
    const response: IEducationalUnitResponseData = await createEducationalUnitMutation({
      educational_unit: {
        name: values.name,
        code: values.code.toUpperCase(),
        edu_unit_type: "educational_unit",
        establishment_year: values.establishment_year,
        campus_uid: values.campus_uid,
      },
    });

    if (response?.data?.success) {
      toggleModal();
      form.resetFields();
      refetchEduUnitList();
      dispatch(departmentsApi.util.invalidateTags(["deparmentDropdownList"]));
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  //On click of cancel button
  const handleOnCancel = () => {
    toggleModal();
    form.resetFields();
  };

  const onCampusSelect = (val: string) => {
    setSelectedCampus(val);
  };

  useEffect(() => {
    if (campusList) {
      const campuses = getCampusList(campusList.data);
      setAvailableCampuses(campuses);
      setSelectedCampus(campuses[0]?.value);
    }
  }, [campusList]);

  const handleCampusChange = (e: string) => {
    setSelectedCampusModalValue(e);
    form.setFieldsValue({ establishment_year: "" });
  };

  const handleOnSearch = (value: string) => {
    setSearchEducationalUnit(value.toLowerCase());
  };

  const filteredData = useMemo(() => {
    if (educationalUnitList?.data && searchEducationalUnit) {
      return educationalUnitList?.data?.filter((item) =>
        item.attributes.name.toLowerCase().includes(searchEducationalUnit),
      );
    }
    return educationalUnitList?.data;
  }, [searchEducationalUnit, educationalUnitList]);

  return (
    <EducationalUnitComponent
      isModalOpen={isModalOpen}
      handleCreateClick={toggleModal}
      handleOnCancel={handleOnCancel}
      educationalUnitList={filteredData || []}
      campusList={AvailableCampuses || []}
      establishmentYearOptions={establishmentYearOptions}
      selectedCampus={selectedCampus}
      onCampusSelect={onCampusSelect}
      handleCampusChange={handleCampusChange}
      isLoading={isEducationalListLoading}
      form={form}
      handleOnSubmit={handleOnSubmit}
      formName={createEducationalUnit}
      handleOnSearch={handleOnSearch}
    />
  );
};

export default EducationalUnit;
