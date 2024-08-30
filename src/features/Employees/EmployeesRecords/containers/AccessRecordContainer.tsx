import React, { useState } from "react";

import AccessRecordComponent from "@/features/Employees/EmployeesRecords/components/AccessRecordComponent";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { useFetchEmployeeListQuery } from "@/features/Employees/EmployeesRecords/api";

import { IEmployeeApiResponseAttributes } from "@/features/Employees/EmployeesRecords/employeeRecord";
interface IAccessRecordContainer {
  item: IEmployeeApiResponseAttributes;
}

const AccessRecordContainer: React.FC<IAccessRecordContainer> = ({ item }) => {
  // use to fetch the organisation type
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  // Create new employee modal state and toggle function
  const [isCreateModalOpen, setIsModalOpen] = useState(false);
  const toggleCreateModal = () => setIsModalOpen(!isCreateModalOpen);

  const [isStep1, setIsStep1] = useState(true);
  const handleSelectedStep = () => setIsStep1(!isStep1);

  // Calling API for employee form field data
  const { data: employeesList } = useFetchEmployeeListQuery({
    searchValue: "",
    currentPage: 1,
    pageSize: 10,
    filterString: "",
    sortString: "",
  });

  const handleOnCancel = () => {
    toggleCreateModal();
    setIsStep1(true);
  };

  return (
    <AccessRecordComponent
      orgType={attributes.organisation_type}
      item={item}
      isCreateModalOpen={isCreateModalOpen}
      toggleCreateModal={toggleCreateModal}
      isStep1={isStep1}
      handleSelectedStep={handleSelectedStep}
      employeesFormFields={employeesList?.employee_form_fields}
      handleOnCancel={handleOnCancel}
    />
  );
};

export default AccessRecordContainer;
