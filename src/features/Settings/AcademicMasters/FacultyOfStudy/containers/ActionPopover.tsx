import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { skipToken } from "@reduxjs/toolkit/query";

import FacultyOfStudyModalBody from "@/features/Settings/AcademicMasters/FacultyOfStudy/components/FacultyOfStudyModalBody";
import CustomConfirmDeleteModal from "@/shared/CustomConfirmDeleteModal";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import CustomSpinner from "@/shared/CustomSpinner";

import {
  useDeleteFacultyOfStudyMutation,
  useFetchParticularFacultyQuery,
  useFetchSubFacultyListQuery,
  useUpdateFacultyOfStudyMutation,
} from "@/features/Settings/AcademicMasters/FacultyOfStudy/api";

import {
  facultyActionList,
  updateFacultyInitialValues,
  validationSchema,
} from "@/features/Settings/AcademicMasters/FacultyOfStudy/utils";

import { DELETE, EDIT } from "@/features/Settings/constants";
import {
  IData,
  IDeleteFacultyResponse,
  IFacultyAttributes,
  ISelectOption,
  IUpdateFacultyResponse,
  IfacultyAndSubFacultyDetails,
} from "@/features/Settings/AcademicMasters/FacultyOfStudy/faculty";

interface IActionPopoverContainer {
  item: IFacultyAttributes;
}

const ActionPopover: React.FC<IActionPopoverContainer> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // State to maintain selected action
  const [selectedAction, setSelectedAction] = useState("");

  //Optoon list and selected option states
  const [optionList, setOptionList] = useState<ISelectOption[]>([]);
  const [defaultSelectedOptions, setDefaultSelectedOptions] = useState<string[]>([""]);

  const isDeleteAction = selectedAction === DELETE;

  // Query to fetch sub-faculty list
  const { data: subFacultyListData } = useFetchSubFacultyListQuery(
    isModalOpen ? { value: ["sub_faculties"] } : skipToken,
  );

  // Update faculty of study mutation
  const [updateFacultyOfStudyMutation] = useUpdateFacultyOfStudyMutation();

  // SHOW API : Fetch particular faculty of study query
  const { data: particularFacultyData } = useFetchParticularFacultyQuery(isModalOpen ? item.uid : skipToken);

  const showUserData = particularFacultyData?.data?.attributes;
  const allSubFacultyOptions = subFacultyListData?.data?.sub_faculties;
  const selectedSubFacultyOptions = showUserData?.sub_faculties?.data;

  // Delete faculty of study mutation
  const [deleteFacultyOfStudyMutation] = useDeleteFacultyOfStudyMutation();

  // On Update button click handler
  const handleOnUpdate = async (values: IfacultyAndSubFacultyDetails) => {
    const facultyData: IData = {
      faculty: {
        name: values.facultyOfStudy,
        sub_faculties: values.subFacultyOfStudy.map((subFaculty) => ({ name: subFaculty })),
      },
    };
    const response: IUpdateFacultyResponse = await updateFacultyOfStudyMutation({
      facultyId: item.uid,
      data: facultyData,
    });

    const { data } = response;
    if (data?.success) {
      toggleModal();
      formik.resetForm();
    }
  };

  //On Delete Button Click Event
  const handleOnDelete = async () => {
    const response: IDeleteFacultyResponse = await deleteFacultyOfStudyMutation(item.uid);

    const { data } = response;
    if (data?.success) {
      toggleModal();
    }
  };

  const handleOnSubmit = (values: IfacultyAndSubFacultyDetails) => {
    switch (selectedAction) {
      case EDIT:
        return handleOnUpdate(values);
      case DELETE:
        return handleOnDelete();
      default:
        break;
    }
  };

  //formik config
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: updateFacultyInitialValues(showUserData?.name || "", defaultSelectedOptions),
    validationSchema: validationSchema,
    onSubmit: (values) => handleOnSubmit(values),
  });

  // This modifies the  allSubFacultyOptions data by adding disabled key and creates new array for selected options
  useEffect(() => {
    if (allSubFacultyOptions && selectedSubFacultyOptions) {
      const selectedValues = selectedSubFacultyOptions?.map((ele) => ele.attributes);

      const modifiedSubFacultyOptions = allSubFacultyOptions.map((item: { label: string; value: string }) => {
        const matchingItem = selectedValues?.find((subItem) => item.value === subItem?.subfaculty_key);
        if (matchingItem) {
          return { ...item, disabled: matchingItem.is_disable };
        }
        return item;
      });

      // set modifiedSubFacultyOptions for select options
      setOptionList(modifiedSubFacultyOptions);

      const defaultSelectedOptions: string[] = selectedValues?.map(
        (ele: { subfaculty_key: string }) => ele.subfaculty_key,
      );
      // set defaultSelectedOptions
      setDefaultSelectedOptions(defaultSelectedOptions);
    }
  }, [allSubFacultyOptions, selectedSubFacultyOptions]);

  return (
    <CustomActionPopoverComponent
      actionListArray={facultyActionList}
      formik={formik}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      width={700}
      isPrimaryButtonDisabled={!isDeleteAction && !(formik.isValid && formik.dirty)}
    >
      {isDeleteAction ? (
        <CustomConfirmDeleteModal value={item.name} />
      ) : defaultSelectedOptions?.length !== 0 ? (
        <FacultyOfStudyModalBody
          formik={formik}
          defaultSelectedOptions={defaultSelectedOptions}
          subFacultyOptions={optionList || []}
        />
      ) : (
        <CustomSpinner />
      )}
    </CustomActionPopoverComponent>
  );
};

export default ActionPopover;
