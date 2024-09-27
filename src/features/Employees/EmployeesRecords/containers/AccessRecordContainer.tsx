import React, { useState } from "react";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { useFetchEmployeeListQuery } from "@/features/Employees/EmployeesRecords/api";

import AccessEmployeeInformationModalBody from "@/features/Employees/EmployeesRecords/components/AccessEmployeeInformationModalBody.tsx";
import AccessJoiningInformationModalBody from "@/features/Employees/EmployeesRecords/components/AccessJoiningInformationModalBody.tsx";

import { IEmployeeApiResponseAttributes } from "@/features/Employees/EmployeesRecords/employeeRecord";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import { programActionList } from "@/features/Employees/EmployeesRecords/utils.tsx";

import { ACCESS_RECORD } from "@/features/Employees/EmployeesRecords/constants.ts";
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
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isStep1, setIsStep1] = useState(true);
  const handleSelectedStep = () => setIsStep1(!isStep1);

  const [selectedAction, setSelectedAction] = useState("");
  selectedAction === ACCESS_RECORD;

  // Calling API for employee form field data
  const { data: employeesList } = useFetchEmployeeListQuery({
    searchValue: "",
    currentPage: 1,
    pageSize: 10,
    filterString: "",
    sortString: "",
  });

  return (
    <CustomActionPopoverComponent
      useFormik={false}
      actionListArray={programActionList()}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isCreateModalOpen}
      toggleModal={toggleCreateModal}
      handlePrimaryButtonClick={handleSelectedStep}
      className={"full-screen-modal"}
      isPrimaryButtonDisabled={!isStep1}
    >
      {isStep1 ? (
        <AccessEmployeeInformationModalBody item={item} employeesFormFields={employeesList?.employee_form_fields} />
      ) : (
        <AccessJoiningInformationModalBody
          orgType={attributes.organisation_type}
          item={item}
          handleSelectedStep={handleSelectedStep}
          employeesFormFields={employeesList?.employee_form_fields}
        />
      )}
    </CustomActionPopoverComponent>
  );
};

export default AccessRecordContainer;
