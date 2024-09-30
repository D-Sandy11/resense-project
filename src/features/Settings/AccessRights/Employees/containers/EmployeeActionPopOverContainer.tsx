/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";

import EmployeeModalBody from "@/features/Settings/AccessRights/Employees/components/EmployeeModalBody";

import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
// import { validationSchema } from "@/features/Settings/ErpCoordinator/validations";

import { employeeActionList } from "@/features/Settings/AccessRights/Employees/utils";
import { IEmployeeApiResponseData } from "@/features/Employees/EmployeesRecords/employeeRecord";
import { useGetMultipleEmployeesListQuery } from "../api";
import { skipToken } from "@reduxjs/toolkit/query";
import {
  AccessRight,
  formatAccessRightsToApiData,
  transformAccessRightsData,
} from "@/shared/AccessRightsTable/FormatAccessRights";
import {
  useCreateAccessRightsMutation,
  useGetAccessRightsQuery,
  useUpdateAccessRightsMutation,
} from "@/shared/AccessRightsTable/api";

interface IEmployeeActionPopoverContainer {
  item: IEmployeeApiResponseData;
}

const EmployeeActionPopOverContainer: React.FC<IEmployeeActionPopoverContainer> = ({ item }) => {
  // Create new employee popover state and toggle function
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  // Create new employee modal state and toggle function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  // Query to fetch multiple employees List
  const employeeUids = `employee_uids[]=${item.attributes.uid}`;
  const { data: multipleEmployeesList } = useGetMultipleEmployeesListQuery(
    isModalOpen ? { employeesUids: employeeUids } : skipToken,
  );

  //formik configs
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: item,
    onSubmit: (values: any) => updateMutipleEmployeeAccessRights(values),
  });

  const [accessRightsData, setAccessRightsData] = useState<AccessRight[]>([]);
  const [formattedAccessRights, setFormattedAccessRights] = useState<any>();

  const { data: employeeAccessRights } = useGetAccessRightsQuery(
    isModalOpen
      ? {
          resourceable_id: item.attributes.uid,
          resourceable_type: "Employee",
        }
      : skipToken,
  );

  useEffect(() => {
    if (employeeAccessRights?.data) {
      setFormattedAccessRights(transformAccessRightsData(employeeAccessRights.data));
    }
  }, [employeeAccessRights]);

  const getAccessRightsData = (data: any) => {
    setAccessRightsData(data);
  };

  const [updateAccessRights] = useUpdateAccessRightsMutation();
  const [createAccessRights] = useCreateAccessRightsMutation();

  const user_type = employeeAccessRights?.data?.[0].attributes?.user_type;

  const updateMutipleEmployeeAccessRights = async (data: any) => {
    if (user_type === "Employee") {
      const accessRightsApiData = formatAccessRightsToApiData(accessRightsData, data?.attributes?.uid, "Employee");
      if (accessRightsApiData?.access_rights) {
        const updatedAccessRightsApiData = {
          ...accessRightsApiData,
          access_rights: accessRightsApiData.access_rights.map((record: any) => ({
            ...record,
            uid: null, // Set the uid field to null for each record
          })),
        };
        const response = await createAccessRights(updatedAccessRightsApiData);

        if (response?.data?.success) {
          setIsModalOpen(false);
        }
      }
    } else {
      const accessRightsApiData = formatAccessRightsToApiData(accessRightsData, data?.attributes?.uid, "Employee");
      const response = await updateAccessRights(accessRightsApiData);

      if (response?.data?.success) {
        setIsModalOpen(false);
      }
    }
  };

  return (
    <CustomActionPopoverComponent
      actionListArray={employeeActionList()}
      formik={formik}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      width={700}
      isPrimaryButtonDisabled={false}
      className="full-screen-modal"
    >
      <EmployeeModalBody
        multipleEmployeesList={multipleEmployeesList}
        toggleModal={toggleModal}
        selectedRowKeys={[item.attributes.uid]}
        getAccessRightsData={getAccessRightsData}
        accessRightsData={formattedAccessRights}
      />
    </CustomActionPopoverComponent>
  );
};

export default EmployeeActionPopOverContainer;
