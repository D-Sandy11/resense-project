import React, { useState } from "react";

import { useFormik } from "formik";

import TermDurationEditForm from "@/features/Settings/TermDuration/components/TermDurationEditModal";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";

import {
  useAddTermDurationMutation,
  useEditTermDurationMutation,
  useFetchListKeyValueDataQuery,
} from "@/features/Settings/TermDuration/api";
import { programActionList, termDurationEditValidationSchema } from "@/features/Settings/TermDuration/utils";
import { TERM_PATTERN } from "@/features/Settings/constants";

import {
  ITermDurationEdit,
  IActionPopOverContainerprops,
  ITerm,
  ITermDurationDataRequest,
  ITermDurationRequest,
} from "@/features/Settings/TermDuration/termDuration";
import { mapSingleValueWithLabels } from "@/utils/mapKeyWithLabels";

const ActionPopOverContainer: React.FC<IActionPopOverContainerprops> = ({ item }) => {
  const [editTermDuration] = useEditTermDurationMutation();
  const [addTermDuration] = useAddTermDurationMutation();
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleEditModal = () => setIsModalOpen(!isModalOpen);
  const [selectedAction, setSelectedAction] = useState("");

  const { data: listKeyValueData } = useFetchListKeyValueDataQuery({
    value: ["edu_levels"],
  });

  const handleOnFirstUpdate = async (values: ITermDurationEdit) => {
    //let newPayLoad: ITermDurationDataRequest;
    const terms: ITerm[] = [];

    Object.keys(values).forEach((key) => {
      const match = key.match(TERM_PATTERN);
      if (match) {
        const termNumber = match[1];
        const termName = `term${termNumber}`;
        const startDate = values[`${termName}StartDate`];
        const endDate = values[`${termName}EndDate`];

        if (startDate && endDate) {
          terms.push({
            term_name: termName,
            start_date: startDate,
            end_date: endDate,
          });
        }
      }
    });

    const newPayLoad: ITermDurationDataRequest = {
      academic_year: values.academicYear,
      edu_level: values.educationLevel,
      academic_pattern: values.academicPattern,
      academic_pattern_record: terms,
    };

    const response = await addTermDuration(newPayLoad);
    const { data } = response;
    if (data?.success) {
      toggleEditModal();
      formik.resetForm();
    }
  };

  const handleOnUpdate = async (values: ITermDurationEdit) => {
    const termDurations: ITermDurationRequest[] = [
      {
        uid: typeof values.term1Uid === "string" ? values.term1Uid : undefined,
        start_date: values.term1StartDate,
        end_date: values.term1EndDate,
      },
      {
        uid: typeof values.term2Uid === "string" ? values.term2Uid : undefined,
        start_date: values.term2StartDate,
        end_date: values.term2EndDate,
      },
      {
        uid: typeof values.term3Uid === "string" ? values.term3Uid : undefined,
        start_date: values.term3StartDate,
        end_date: values.term3EndDate,
      },
    ];

    const newPayLoad: ITermDurationDataRequest = {
      term_duration: termDurations.filter((term) => term.uid !== undefined),
    };

    const response = await editTermDuration(newPayLoad);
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
    educationLevelLabel: mapSingleValueWithLabels(item.educationLevel, listKeyValueData?.data?.edu_levels),
    termType: item.termType,
    academicPattern: item.academic_pattern,
    term1Uid: item.term1_uid,
    term2Uid: item.term2_uid,
    term3Uid: item.term3_uid,
  };

  // This is for check for first time update or later on.
  const isTermDatesUndefined = (...terms: [string | boolean, string | boolean][]) => {
    return terms.some(([startDate, endDate]) => startDate === undefined && endDate === undefined);
  };

  const formik = useFormik({
    initialValues: termDurationInitialValues,
    validationSchema: termDurationEditValidationSchema(),
    onSubmit: (values) => {
      if (
        isTermDatesUndefined([item.term1_start_date, item.term1_end_date], [item.term2_start_date, item.term2_end_date])
      ) {
        handleOnFirstUpdate(values);
      } else {
        handleOnUpdate(values);
      }
    },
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
