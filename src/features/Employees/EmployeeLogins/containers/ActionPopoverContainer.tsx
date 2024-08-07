import React, { useCallback, useState } from "react";

import { AntdForm } from "@/core/AntdWrappers";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import EmployeeLoginModalBody from "@/features/Employees/EmployeeLogins/components/EmployeeLoginModalBody";
import { useAppDispatch } from "@/redux/reduxHooks";
import employeeApi from "@/features/Employees/EmployeesRecords/api";
import { useUpdateEmployeeLoginMutation } from "@/features/Employees/EmployeeLogins/api";

import { employeeLofinsActionList } from "@/features/Employees/EmployeeLogins/utils";
import { IEmployeeApiResponseData } from "@/features/Employees/EmployeeLogins/EmployeeLogins";

interface IActionPopoverContainer {
  item: IEmployeeApiResponseData;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  // Create form instance
  const [form] = AntdForm.useForm();
  const formName = "employeeLoginsEditForm";

  const dispatch = useAppDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  // Update employee login mutation
  const [updateEmployeeLogin] = useUpdateEmployeeLoginMutation();

  // to handle on submit function for action pop over container.
  const handleOnSubmit = useCallback(
    async (values: { editableEmail: string }) => {
      const response = await updateEmployeeLogin({
        uid: item.attributes.uid || "",
        personal_email: values.editableEmail,
      }).catch((error) => {
        console.error("Failed to submit form:", error);
      });

      if (response?.data) {
        toggleModal();
        dispatch(employeeApi.util.invalidateTags(["employeeList"]));
      }
    },
    [dispatch, updateEmployeeLogin, form, toggleModal],
  );

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      actionListArray={employeeLofinsActionList}
      form={form}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      className={"rs-org-modal rs-org-modal-sm"}
    >
      <EmployeeLoginModalBody
        emailValue={item.attributes.personal_email || ""}
        itemAttributes={item.attributes}
        formName={formName}
        form={form}
        handleOnSubmit={handleOnSubmit}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
