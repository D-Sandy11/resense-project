import React, { useState } from "react";
import { useFormik } from "formik";

import AdminsComponent from "@/features/Settings/Admins/components/AdminComponent";
import { validationSchema, addAdminInitialValues } from "@/features/Settings/Admins/utils";
import { useCreateNewAdminMutation, useFetchAdminListQuery } from "@/features/Settings/Admins/api";
import session from "@/utils/helpers/session";
import { ICreateNewAdminResponse, IFormValues } from "@/features/Settings/Admins/admins";
import { modifyDataForListing } from "@/utils/helpers/arrayUtils";

import { LOGGED_IN_USER } from "@/utils/constants/appConstants";

const Admins: React.FC = () => {
  const loggedInUser = session.getItem(LOGGED_IN_USER);

  // Create new admin modal state and toggle function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleAddAdmin = () => setIsModalOpen(!isModalOpen);

  //Mutation to create new admin
  const [createAdminMutation] = useCreateNewAdminMutation();

  //Query to fetch admins list
  const { data: adminData, isLoading } = useFetchAdminListQuery(
    {
      filter: {
        org_uid: loggedInUser?.org_uid,
      },
    },
    { refetchOnFocus: true },
  );

  const adminList = adminData?.data;
  const minimunActiveCount = adminData?.active_admin_count;

  //formik configs
  const formik = useFormik({
    initialValues: addAdminInitialValues,
    validationSchema: validationSchema,
    onSubmit: (values) => handleOnSubmit(values),
  });

  //On click of cancel button
  const handleOnCancel = () => {
    toggleAddAdmin();
    formik.resetForm();
  };

  //On click of add button
  const handleOnSubmit = async (values: IFormValues) => {
    const { data }: ICreateNewAdminResponse = await createAdminMutation({
      user: {
        name: values.name,
        email: values.email,
      },
    });

    data?.success && toggleAddAdmin();
    data?.success && formik.resetForm();
  };

  return (
    <AdminsComponent
      toggleAddAdmin={toggleAddAdmin}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      adminListData={adminList && modifyDataForListing(adminList)}
      minimunActiveCount={minimunActiveCount}
      isLoading={isLoading}
      formik={formik}
    />
  );
};

export default Admins;
