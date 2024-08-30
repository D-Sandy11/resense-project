import React, { useState } from "react";
import { useFormik } from "formik";
import { skipToken } from "@reduxjs/toolkit/query";

import { RootState } from "@/redux/store";
import { useAppSelector } from "@/redux/reduxHooks";

import BasicDetailsComponent from "@/features/Settings/UniversityOrInstitute/BasicDetails/components/BasicDetailsComponent";
import {
  useFetchRegionQuery,
  useFetchStatesQuery,
  useUpdataOrganisationMutation,
} from "@/features/Settings/UniversityOrInstitute/api";

import { validationSchemas } from "@/features/Settings/UniversityOrInstitute/utils";

import {
  IBasicDetailContainerProps,
  IBasicDetailsOrganizationValues,
  IUpdateUniInstResponse,
} from "@/features/Settings/UniversityOrInstitute/universityOrInstitute";

const BasicDetailContainer: React.FC<IBasicDetailContainerProps> = ({ organisationDetails }) => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const toggleBasicDetailsModalOpen = () => setIsBasicDetailsModalOpen(!isBasicDetailsModalOpen);

  const [updataeOrganistaion] = useUpdataOrganisationMutation();
  const [isBasicDetailsModalOpen, setIsBasicDetailsModalOpen] = useState(false);

  const adddressData = organisationDetails?.attributes?.address?.data?.attributes;
  const [selectedCountry, setSelectedCountry] = useState<string>(adddressData?.country);

  // We are loading state data here depends on country
  const { data: regionsData } = useFetchRegionQuery(
    isBasicDetailsModalOpen ? { filter: { selectedCountry } } : skipToken,
  );
  const { data: statesData } = useFetchStatesQuery({ filter: { country: selectedCountry } });

  // We are formatting array to make it compatable to select
  const formattedCountryOptions = regionsData?.data?.country.map(
    (option: { country_code: string; country_name: string }) => ({
      value: option.country_code,
      label: option.country_name,
    }),
  );

  const formattedStateOptions = statesData?.data?.state?.map((option: string) => ({
    value: option,
    label: option,
  }));

  // We are creating intial values to pass
  const basicDetailsInitialValues = {
    uniInstName: organisationDetails?.attributes?.name,
    displayName: organisationDetails?.attributes?.display_name,
    addressLine1: adddressData?.line1,
    addressLine2: adddressData?.line2,
    city: adddressData?.city,
    pincode: adddressData?.pincode,
    state: adddressData?.state,
    country: adddressData?.country,
    emailId: organisationDetails?.attributes?.email,
    contactNumber: organisationDetails?.attributes?.phone,
    establishment_year: organisationDetails?.attributes?.establishment_year,
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: basicDetailsInitialValues,
    validationSchema: validationSchemas(attributes.organisation_type),
    onSubmit: (values, { setSubmitting }) => {
      handleUpdateOrganizationData(values);
      setSubmitting(false);
    },
  });

  const handleUpdateOrganizationData = async (values: IBasicDetailsOrganizationValues) => {
    const payload = {
      organisation: {
        name: values.uniInstName,
        email: values.emailId,
        phone: values.contactNumber,
        establishment_year: values.establishment_year,
        display_name: values.displayName,
        address: {
          line1: values.addressLine1,
          line2: values.addressLine2,
          city: values.city,
          state: values.state,
          country: values.country,
          pincode: values.pincode,
        },
      },
      uid: attributes.org_uid,
    };

    const response: IUpdateUniInstResponse = await updataeOrganistaion(payload);
    const { data } = response;

    if (data?.success) {
      toggleBasicDetailsModalOpen();
      formik.resetForm();
    }
  };

  const handleFormSubmit = () => {
    formik.handleSubmit();
  };

  const handleCountryChange = (value: string) => {
    setSelectedCountry(value);
  };

  return (
    <>
      {organisationDetails && (
        <BasicDetailsComponent
          formik={formik}
          isBasicDetailsModalOpen={isBasicDetailsModalOpen}
          toggleBasicDetailsModalOpen={toggleBasicDetailsModalOpen}
          handleFormSubmit={handleFormSubmit}
          countryOptions={formattedCountryOptions || []}
          stateOptions={formattedStateOptions || []}
          onCountryChange={handleCountryChange}
          basicDetailsInitialValues={basicDetailsInitialValues}
          organisation_type={attributes.organisation_type}
        />
      )}
    </>
  );
};

export default BasicDetailContainer;
