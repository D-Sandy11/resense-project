import React, { useState } from "react";
import { useFormik } from "formik";

import EducationalUnitModalBody from "@/features/Settings/EducationalUnit/components/EducationalUnitModalBody";

import { useAppDispatch } from "@/redux/reduxHooks";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import CustomConfirmDeleteModal from "@/shared/CustomConfirmDeleteModal";
import bankAccountApi from "@/features/Settings/BankAccounts/api";
import employeeApi from "@/features/Employees/EmployeesRecords/api";
import departmentsApi from "@/features/Settings/Departments/api";
import {
  useDeleteEducationalUnitMutation,
  useUpdateEducationalUnitMutation,
} from "@/features/Settings/EducationalUnit/api";

import { initialValues, educationalActionList, validationSchema } from "@/features/Settings/EducationalUnit/utils";

import {
  IEducationalUnitActionPopOverContainer,
  IEducationalData,
  IEducationalRequestData,
  IEducationalUnitResponseData,
} from "@/features/Settings/EducationalUnit/educational";
import { DELETE, EDIT } from "@/features/Settings/constants";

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
      formik.resetForm();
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

  //formik configs
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: item ? { name: item.attributes.name, code: item.attributes.code } : initialValues,
    validationSchema: validationSchema,
    onSubmit: (values) => handleOnSubmit(values),
  });

  return (
    <CustomActionPopoverComponent
      actionListArray={educationalActionList(item?.attributes?.is_removable)}
      formik={formik}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      width={600}
      isPrimaryButtonDisabled={!isDeleteAction && !(formik.isValid && formik.dirty)}
      className="rs-org-modal rs-org-modal-md"
    >
      {isDeleteAction ? (
        <CustomConfirmDeleteModal value={item.attributes.name} />
      ) : (
        <EducationalUnitModalBody formik={formik} />
      )}
    </CustomActionPopoverComponent>
  );
};

export default EducationalUnitActionPopOverContainer;
