import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch } from "@/redux/reduxHooks";

import EmployeeDetailsAddressComponent from "../component";
import { AntdForm } from "@/core/AntdWrappers";
import employeeBasicDetailsApi, {
  useCreateAddressDataMutation,
  useFetchAddressesDataQuery,
  useFetchCountryDataQuery,
  useFetchEmployeeBasicDetailsQuery,
  useFetchStatesDataQuery,
  useUpdateAddressDataMutation,
} from "../../api";
import { IAddressFormPayload, IAddressItemResponse } from "../Address";
import { PERMANENT, PRESENT } from "../constants";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { transformAddressPayload, transformEditAddressPayload } from "../utils";

const { EMPLOYEE_BASIC_DETAILS } = API_TAG_TYPES;

const EmployeeAddressContainer: React.FC = () => {
  const [form] = AntdForm.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [createAddress] = useCreateAddressDataMutation();
  const [updateAddress] = useUpdateAddressDataMutation();

  const dispatch = useAppDispatch();

  // Fetch employee Uid from the URL params
  const { uid } = useParams<{ uid: string }>();

  // Get that employee data based on the Uid
  const { data: employeeDetailsData } = useFetchEmployeeBasicDetailsQuery({
    employeeUId: uid || "",
  });

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  // Fetch address data
  const { data: addressDetailsData, refetch: refetchAddressDetailsData } = useFetchAddressesDataQuery(
    {
      userOrgUid: employeeDetailsData?.data?.attributes?.user_org_uid || "",
    },
    { skip: !employeeDetailsData },
  );

  // Use form: fields fetched for GET STATES Data
  const permanentCountryField = AntdForm.useWatch("permanentCountry", form);
  const presentCountryField = AntdForm.useWatch("presentCountry", form);

  const userOrgUid = employeeDetailsData?.data?.attributes?.user_org_uid;

  const { data: countryData } = useFetchCountryDataQuery();

  // Country dropdown data
  const countryDataDropdownData = countryData?.data?.country.map(
    (option: { country_code: string; country_name: string }) => ({
      value: option.country_name,
      label: option.country_name,
    }),
  );

  // States dropdown data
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

  // Permanent Address
  const permanentAddressData = addressDetailsData?.data?.find(
    (address: IAddressItemResponse) => address.attributes.address_type === PERMANENT,
  );

  // Present Address
  const presentAddressData = addressDetailsData?.data?.find(
    (address: IAddressItemResponse) => address.attributes.address_type === PRESENT,
  );

  const handleOnCreateSubmit = async (values: IAddressFormPayload) => {
    console.log("get fields value ", form.getFieldsValue());
    const transformedPayload = transformAddressPayload(values, userOrgUid || "");
    console.log(transformedPayload);
    const response = await createAddress(transformedPayload);
    if (response?.data) {
      toggleModalOpen();
      form.resetFields();
      dispatch(employeeBasicDetailsApi.util.invalidateTags([EMPLOYEE_BASIC_DETAILS]));
    }
  };

  const handleEditFormSubmit = async (values: IAddressFormPayload) => {
    const updatedPayload = transformEditAddressPayload(
      values,
      permanentAddressData?.attributes?.uid || "",
      presentAddressData?.attributes.uid || "",
    );

    console.log("updatedPayload kaye??", updatedPayload);

    const response = await updateAddress({ uid: uid || "", addressData: updatedPayload });
    if (response?.data) {
      toggleModalOpen();
      form.resetFields();
      dispatch(employeeBasicDetailsApi.util.invalidateTags([EMPLOYEE_BASIC_DETAILS]));
    }
  };

  // Handle modal cancel action
  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const handleOnCancelEdit = () => {
    toggleModalOpen();
  };

  useEffect(() => {
    // Refetch the address details data when the modal opens
    if (isModalOpen) {
      refetchAddressDetailsData();
    }

    if (isModalOpen && presentAddressData && permanentAddressData) {
      // extracting useful data of Permanent AddressData
      const permanentAddress = {
        line1: permanentAddressData?.attributes?.line1,
        line2: permanentAddressData?.attributes?.line2,
        district: permanentAddressData?.attributes?.city,
        pincode: permanentAddressData?.attributes?.pincode,
        locationCategory: permanentAddressData?.attributes?.location_category,
        country: permanentAddressData?.attributes?.country,
        state: permanentAddressData?.attributes?.state,
      };

      // extracting useful data of Present AddressData
      const presentAddress = {
        line1: presentAddressData?.attributes?.line1,
        line2: presentAddressData?.attributes?.line2,
        district: presentAddressData?.attributes?.city,
        pincode: presentAddressData?.attributes?.pincode,
        locationCategory: presentAddressData?.attributes?.location_category,
        country: presentAddressData?.attributes?.country,
        state: presentAddressData?.attributes?.state,
      };

      // Stringify both the data to check the isSame As permanent flag
      const isSameAsPermanent = JSON.stringify(permanentAddress) === JSON.stringify(presentAddress);

      form.setFieldsValue({
        // Permanent Address Fields
        permanentLine1: permanentAddress.line1,
        permanentLine2: permanentAddress.line2,
        permanentDistrict: permanentAddress.district,
        permanentPinCode: permanentAddress.pincode,
        permanentLocationCategory: permanentAddress.locationCategory,
        permanentCountry: permanentAddress.country,
        permanentState: permanentAddress.state,

        // Present Address Fields
        presentLine1: presentAddress.line1,
        presentLine2: presentAddress.line2,
        presentDistrict: presentAddress.district,
        presentPinCode: presentAddress.pincode,
        presentLocationCategory: presentAddress.locationCategory,
        presentCountry: presentAddress.country,
        presentState: presentAddress.state,

        // Same As Permanent
        sameAsPermanent: isSameAsPermanent,
      });
    }
  }, [form, permanentAddressData, presentAddressData, isModalOpen]);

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
      handleOnCreateSubmit={handleOnCreateSubmit}
      handleOnEditSubmit={handleEditFormSubmit}
      handleOnCancelEdit={handleOnCancelEdit}
      permanentAddressData={permanentAddressData}
      presentAddressData={presentAddressData}
      // isEditAction={addressDetailsData?.data?.length === 0}
    />
  );
};

export default EmployeeAddressContainer;
