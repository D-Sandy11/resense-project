import React, { useEffect, useState } from "react";
import { useFormik } from "formik";

import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import AcademicYearEditForm from "@/features/Settings/AcademicYear/components/AcacemicYearEditModal";

import {
  editAcademicYearInitialVal,
  editValidationSchema,
  programActionList,
} from "@/features/Settings/AcademicYear/utils";
import { usePutAcademicYearMutation } from "@/features/Settings/AcademicYear/api";

import { IActionPopoverContainer, IEditAcademicYear } from "@/features/Settings/AcademicYear/academicYear";

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  const [updateAcademicYear] = usePutAcademicYearMutation();

  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [editInitialValues, setEditInitialValues] = useState<IEditAcademicYear>(editAcademicYearInitialVal);

  // Action Popover state and toggler function
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  // Edit Modal state and toggler function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  useEffect(() => {
    const initialValues: IEditAcademicYear = {
      academicType: item.edu_level,
      academicYear: item.academicYear,
      startDate: item.start_date,
      endDate: item.end_date,
      applyToAll: false,
    };

    setEditInitialValues(initialValues);
  }, [item]);

  // API call to update Academic year
  const handleOnSubmit = async (values: IEditAcademicYear) => {
    console.log("handleOnSubmit values" + JSON.stringify(values));

    try {
      const uid = item.uid;
      const payload = {
        start_date: values.startDate,
        end_date: values.endDate,
      };

      console.log(payload);
      const response = await updateAcademicYear({ uid: uid, payload: payload }).unwrap();

      if (response.success) {
        toggleModal();
        editFormik.resetForm();
      }
    } catch (error) {
      console.error("Error editing academic data:", error);
    }
  };

  const editFormik = useFormik<IEditAcademicYear>({
    enableReinitialize: true,
    initialValues: editInitialValues,
    validationSchema: editValidationSchema,
    onSubmit: (values) => handleOnSubmit(values),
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
      className="rs-org-modal rs-org-modal-md"
    >
      <AcademicYearEditForm
        values={editFormik.values}
        errors={editFormik.errors}
        setFieldValue={editFormik.setFieldValue}
        touched={editFormik.touched}
        editFormik={editFormik}
      />
    </CustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
