import React, { useState } from "react";
import { useFormik } from "formik";

import TermDurationEditForm from "@/features/Settings/TermDuration/components/TermDurationEditModal";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import { useEditTermDurationMutation } from "@/features/Settings/TermDuration/api";

import { programActionList, termDurationEditValidationSchema } from "../utils";
import { ITermDurationEdit, IActionPopOverContainerprops } from "../termDuration";

const ActionPopOverContainer: React.FC<IActionPopOverContainerprops> = ({ item }) => {
  const [editTermDuration] = useEditTermDurationMutation();

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleEditModal = () => setIsModalOpen(!isModalOpen);

  const [selectedAction, setSelectedAction] = useState("");

  const handleOnUpdate = async (values: any) => {
    const payLoad = {
      term_duration: [
        {
          uid: values.term1Uid,
          start_date: values.term1StartDate,
          end_date: values.term1EndDate,
        },
        {
          uid: values.term2Uid,
          start_date: values.term2StartDate,
          end_date: values.term2EndDate,
        },
        {
          uid: values.term3Uid,
          start_date: values.term3StartDate,
          end_date: values.term3EndDate,
        },
      ],
    };

    const response = await editTermDuration(payLoad);
    const { data } = response;
    if (data?.success) {
      toggleEditModal();
      formik.resetForm();
    }
  };

  const termDurationInitialValues: ITermDurationEdit = {
    term1StartDate: item.term1_start_date,
    term1EndDate: item.term1_end_date,
    term2StartDate: item.term2_start_date,
    term2EndDate: item.term2_end_date,
    term3StartDate: item.term3_start_date,
    term3EndDate: item.term3_end_date,
    applyToAll: false,
    academicYear: item.academicYear,
    educationLevel: item.educationLevel,
    termType: item.termType,
    academicPattern: item.academic_pattern,
    term1Uid: item.term1_uid,
    term2Uid: item.term2_uid,
    term3Uid: item.term3_uid,
  };

  const formik = useFormik({
    initialValues: termDurationInitialValues,
    validationSchema: termDurationEditValidationSchema,
    // onSubmit: (values, { setSubmitting }) => {
    //   console.log("Form submitted with values:", values);
    //   //handleOnUpdate(values);
    //   setSubmitting(false);
    // },
    onSubmit: (values) => handleOnUpdate(values),
    enableReinitialize: true,
  });

  return (
    <CustomActionPopoverComponent
      formik={formik}
      actionListArray={programActionList()}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isModalOpen}
      isPrimaryButtonDisabled={formik.isValid && !formik.dirty}
      toggleModal={toggleEditModal}
      className="rs-org-modal rs-org-modal-md"
    >
      <TermDurationEditForm
        setFieldValue={formik.setFieldValue}
        values={formik.values}
        errors={formik.errors}
        touched={formik.touched}
      />
    </CustomActionPopoverComponent>
  );
};

export default ActionPopOverContainer;
