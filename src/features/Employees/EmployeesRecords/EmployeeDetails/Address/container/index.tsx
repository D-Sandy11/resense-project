import React, { useState } from "react";
import { useParams } from "react-router-dom";
// import { useAppDispatch } from "@/redux/reduxHooks";

import EmployeeDetailsAddressComponent from "../component";
import { AntdForm } from "@/core/AntdWrappers";
import { useFetchAddressesDataQuery, useFetchEmployeeBasicDetailsQuery } from "../../api";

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
    />
  );
};

export default EmployeeAddressContainer;
