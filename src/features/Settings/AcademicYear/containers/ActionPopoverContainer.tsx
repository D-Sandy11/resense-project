import React, { useState } from "react";
import { useFormik } from "formik";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import { IAdminColumn } from "@/features/Settings/Admins/admins";
import AcademicYearEditForm from "../components/AcacemicYearEditModal";
import { editInitialValues, editValidationSchema, programActionList } from "../utils";

interface IActionPopoverContainer {
  item: IAdminColumn;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = () => {
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  // //Action Popover state and toggler function
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  // //Edit Modal state and toggler function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Formik hook
  const editFormik = useFormik({
    initialValues: editInitialValues,
    validationSchema: editValidationSchema,
    onSubmit: (values, { setSubmitting }) => {
      console.log("Form submitted with values:", values);
      editFormik.resetForm();
      setSubmitting(false);
    },
  });

  return (
    <CustomActionPopoverComponent
      actionListArray={programActionList()}
      formik={editFormik}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      width={700}
      isPrimaryButtonDisabled={!(editFormik.isValid && editFormik.dirty)}
    >
      <AcademicYearEditForm
        values={editFormik.values}
        errors={editFormik.errors}
        setFieldValue={editFormik.setFieldValue}
        touched={editFormik.touched}
      />
    </CustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
