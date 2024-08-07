import React, { useState } from "react";

import { AntdForm } from "@/core/AntdWrappers";

import { useAppDispatch } from "@/redux/reduxHooks";
import EducationalUnitModalBody from "@/features/Settings/EducationalUnit/components/EducationalUnitModalBody";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import CustomConfirmDeleteModal from "@/shared/CustomConfirmDeleteModal";
import bankAccountApi from "@/features/Settings/BankAccounts/api";
import employeeApi from "@/features/Employees/EmployeesRecords/api";
import departmentsApi from "@/features/Settings/Departments/api";
import {
  useDeleteEducationalUnitMutation,
  useUpdateEducationalUnitMutation,
} from "@/features/Settings/EducationalUnit/api";

import { initialValues, educationalActionList } from "@/features/Settings/EducationalUnit/utils";

import {
  IEducationalUnitActionPopOverContainer,
  IEducationalData,
  IEducationalRequestData,
  IEducationalUnitResponseData,
} from "@/features/Settings/EducationalUnit/educational";
import { DELETE, EDIT } from "@/features/Settings/constants";
import { IErrorResponse } from "@/features/Settings/settings";

const EducationalUnitActionPopOverContainer: React.FC<IEducationalUnitActionPopOverContainer> = ({ item }) => {
  const dispatch = useAppDispatch();

  // Create new educational unit popover state and toggle function
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  // Create new educational unit modal state and toggle function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  //state to maintain selected action
  const [selectedAction, setSelectedAction] = useState("");

  // Update faculty of study mutation
  const [updateEducationalUnitMutation] = useUpdateEducationalUnitMutation();

  // Delete faculty of study mutation
  const [deleteEducationalUnitMutation] = useDeleteEducationalUnitMutation();

  // Create a form For Edit instance
  const [form] = AntdForm.useForm();
  const formName = "EditEducationalUnitForm";

  const isDeleteAction = selectedAction === DELETE;

  //On Update Button Click Event
  const handleOnUpdate = async (values: IEducationalData) => {
    const educationalData: IEducationalRequestData = {
      educational_unit: {
        name: values.name,
        code: values.code,
      },
    };
    const response: IEducationalUnitResponseData = await updateEducationalUnitMutation({
      educationalId: item.attributes.uid,
      data: educationalData,
    });
    const { data } = response;

    if (data?.success) {
      toggleModal();
      form.resetFields();
      dispatch(bankAccountApi.util.invalidateTags(["educationalList"]));
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
      dispatch(departmentsApi.util.invalidateTags(["deparmentDropdownList"]));
    }
  };

  //On Delete Button Click Event
  const handleOnDelete = async () => {
    const response: IEducationalUnitResponseData = await deleteEducationalUnitMutation(item.attributes.uid);
    const { data } = response;

    if (data?.success) {
      toggleModal();
      dispatch(bankAccountApi.util.invalidateTags(["educationalList"]));
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
      dispatch(departmentsApi.util.invalidateTags(["deparmentDropdownList"]));
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  //On form submit
  const handleOnSubmit = (values: IEducationalData) => {
    switch (selectedAction) {
      case EDIT:
        return handleOnUpdate(values);
      case DELETE:
        return handleOnDelete();
      default:
        break;
    }
  };

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      actionListArray={educationalActionList(item?.attributes?.is_removable)}
      isOpen={isOpen}
      selectedAction={selectedAction || ""}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={600}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className="rs-org-modal rs-org-modal-md"
    >
      {isDeleteAction ? (
        <CustomConfirmDeleteModal value={item.attributes.name} />
      ) : (
        <EducationalUnitModalBody
          form={form}
          formName={formName}
          handleOnSubmit={handleOnSubmit}
          initialValues={item ? { name: item.attributes.name, code: item.attributes.code } : initialValues}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default EducationalUnitActionPopOverContainer;
