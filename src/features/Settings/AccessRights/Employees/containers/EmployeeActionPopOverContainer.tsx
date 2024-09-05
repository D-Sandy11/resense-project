import React, { useState } from "react";
import { useFormik } from "formik";

import EmployeeModalBody from "@/features/Settings/AccessRights/Employees/components/EmployeeModalBody";

import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import { validationSchema } from "@/features/Settings/ErpCoordinator/validations";

import { employeeActionList } from "@/features/Settings/AccessRights/Employees/utils";
import { IEmployeeApiResponseData } from "@/features/Employees/EmployeesRecords/employeeRecord";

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

  //formik configs
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: item,
    validationSchema: validationSchema, //Add your validation schema
    onSubmit: () => handleOnSubmit(),
  });

  // handle on submit
  const handleOnSubmit = () => {
    console.log("Submit");
  };

  return (
    <CustomActionPopoverComponent
      actionListArray={employeeActionList}
      formik={formik}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      width={600}
      isPrimaryButtonDisabled={false}
      className="rs-org-modal rs-org-modal-md"
    >
      <EmployeeModalBody employeeUidsAccessRights={item?.attributes?.uid} />
    </CustomActionPopoverComponent>
  );
};

export default EmployeeActionPopOverContainer;
