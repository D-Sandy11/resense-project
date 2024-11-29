import React, { useState } from "react";
import { useParams } from "react-router-dom";
// import { useAppDispatch } from "@/redux/reduxHooks";

import EmployeeDetailsAddressComponent from "../component";
import { AntdForm } from "@/core/AntdWrappers";
import {
  useFetchAddressesDataQuery,
  useFetchCountryDataQuery,
  useFetchEmployeeBasicDetailsQuery,
  useFetchStatesDataQuery,
} from "../../api";
// import { useFetchRegionQuery } from "@/features/Settings/UniversityOrInstitute/api";

const EmployeeAddressContainer: React.FC = () => {
  const [form] = AntdForm.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { uid } = useParams<{ uid: string }>();

  const { data: employeeDetailsData } = useFetchEmployeeBasicDetailsQuery({
    employeeUId: uid || "",
  });

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const { data: addressDetailsData } = useFetchAddressesDataQuery(
    {
      userOrgUid: employeeDetailsData?.data?.attributes?.user_org_uid || "",
    },
    { skip: !employeeDetailsData },
  );

  const permanentCountryField = AntdForm.useWatch("permanentCountry", form);
  const presentCountryField = AntdForm.useWatch("presentCountry", form);

  const { data: countryData } = useFetchCountryDataQuery();

  const countryDataDropdownData = countryData?.data?.country.map(
    (option: { country_code: string; country_name: string }) => ({
      value: option.country_code,
      label: option.country_name,
    }),
  );

  const { data: permanentStatesData } = useFetchStatesDataQuery(
    { filter: { country: permanentCountryField } },
    { skip: !permanentCountryField },
  );

  const { data: presentStatesData } = useFetchStatesDataQuery(
    { filter: { country: presentCountryField } },
    { skip: !presentCountryField },
  );

  const permanentStatesDropdownData = permanentStatesData?.data?.state?.map((option: string) => ({
    value: option,
    label: option,
  }));

  const presentStatesDropdownData = presentStatesData?.data?.state?.map((option: string) => ({
    value: option,
    label: option,
  }));

  // const handleEditFormSubmit = async (values: any) => {
  // const response = await updateBasicDetails({ uid: uid || "", employee: values });
  // if (response?.data) {
  //   toggleModalOpen();
  //   form.resetFields();
  //   dispatch(employeeBasicDetailsApi.util.invalidateTags([EMPLOYEE_BASIC_DETAILS]));
  // }
  // };

  // Handle modal cancel action
  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  return (
    <EmployeeDetailsAddressComponent
      form={form}
      handleOnCancel={handleOnCancel}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      addressDetailsData={addressDetailsData?.data}
      countryDataDropdownData={countryDataDropdownData}
      permanentStatesDropdownData={permanentStatesDropdownData}
      presentStatesDropdownData={presentStatesDropdownData}
    />
  );
};

export default EmployeeAddressContainer;
