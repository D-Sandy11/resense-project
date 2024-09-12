import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { skipToken } from "@reduxjs/toolkit/query";
import { useAppDispatch } from "@/redux/reduxHooks";

import FacultyOfStudyModalBody from "@/features/Settings/AcademicMasters/FacultyOfStudy/components/FacultyOfStudyModalBody";
import CustomConfirmDeleteModal from "@/shared/CustomConfirmDeleteModal";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import CustomSpinner from "@/shared/CustomSpinner";

import {
  useDeleteFacultyOfStudyMutation,
  useFetchOrgSpecificSubFacultyListQuery,
  useFetchParticularFacultyQuery,
  useUpdateFacultyOfStudyMutation,
} from "@/features/Settings/AcademicMasters/FacultyOfStudy/api";
import departmentsApi from "@/features/Settings/Departments/api";
import boardOfStudyApi from "@/features/Settings/BoardOfStudies/BoardOfStudy/api";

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
  ISubFacultyAttributesData,
  ISubFacultyOption,
  IUpdateFacultyResponse,
  IfacultyAndSubFacultyDetails,
} from "@/features/Settings/AcademicMasters/FacultyOfStudy/faculty";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

interface IActionPopoverContainer {
  item: IFacultyAttributes;
}

const { BOARD_OF_STUDY_DROPDOWN } = API_TAG_TYPES;

const ActionPopover: React.FC<IActionPopoverContainer> = ({ item }) => {
  const dispatch = useAppDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Query to fetch sub-faculty list
  const { data: subFacultyListData } = useFetchOrgSpecificSubFacultyListQuery();

  // Update faculty of study mutation
  const [updateFacultyOfStudyMutation] = useUpdateFacultyOfStudyMutation();

  // Delete faculty of study mutation
  const [deleteFacultyOfStudyMutation] = useDeleteFacultyOfStudyMutation();

  // SHOW API : Fetch particular faculty of study query
  const { data: particularFacultyData, isSuccess } = useFetchParticularFacultyQuery(isModalOpen ? item.uid : skipToken);

  const showUserData = particularFacultyData?.data?.attributes;
  const allSubFacultyOptions = subFacultyListData?.data?.sub_faculties;

  // State to maintain selected action
  const [selectedAction, setSelectedAction] = useState("");

  //Option list and selected option states
  const [optionList, setOptionList] = useState<ISelectOption[]>([]);
  const [defaultSelectedOptions, setDefaultSelectedOptions] = useState<string[] | undefined>([""]);
  const [selectedOptionValues, setSelectedOptionValues] = useState<ISubFacultyAttributesData[]>();

  const isDeleteAction = selectedAction === DELETE;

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
      dispatch(departmentsApi.util.invalidateTags(["deparmentDropdownList"]));
      dispatch(boardOfStudyApi.util.invalidateTags([BOARD_OF_STUDY_DROPDOWN]));
    }
  };

  //On Delete Button Click Event
  const handleOnDelete = async () => {
    const response: IDeleteFacultyResponse = await deleteFacultyOfStudyMutation(item.uid);

    const { data } = response;
    if (data?.success) {
      toggleModal();
      dispatch(departmentsApi.util.invalidateTags(["deparmentDropdownList"]));
      dispatch(boardOfStudyApi.util.invalidateTags([BOARD_OF_STUDY_DROPDOWN]));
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
    initialValues: updateFacultyInitialValues(showUserData?.name || "", defaultSelectedOptions || []),
    validationSchema: validationSchema,
    onSubmit: (values) => handleOnSubmit(values),
  });

  //To get selected subfaculties data from show API's response
  useEffect(() => {
    setSelectedOptionValues(showUserData?.sub_faculties?.data?.map((ele) => ele.attributes));
  }, [isSuccess]);

  //To set default selected option keys using selectedOptionValues  e.g ['pharmacy']
  useEffect(() => {
    const defaultSelectedOptions = selectedOptionValues?.map((ele: { subfaculty_key: string }) => ele.subfaculty_key);
    setDefaultSelectedOptions(defaultSelectedOptions);
  }, [selectedOptionValues]);

  // This modifies the allSubFacultyOptions data by adding disabled key and creates new array for selected options by adding disabled field
  useEffect(() => {
    if (allSubFacultyOptions && selectedOptionValues && !isDeleteAction) {
      const modifiedSubFacultyOptions = allSubFacultyOptions.map((subFacultyItem: ISubFacultyOption) => {
        const matchingItem = selectedOptionValues?.find(
          (subItem: { subfaculty_key: string }) => subFacultyItem.value === subItem?.subfaculty_key,
        );
        if (matchingItem) {
          return { ...subFacultyItem, disabled: matchingItem.is_disable };
        }
        return subFacultyItem;
      });

      setOptionList(modifiedSubFacultyOptions);
    }
  }, [allSubFacultyOptions, selectedOptionValues]);

  return (
    <CustomActionPopoverComponent
      actionListArray={facultyActionList(item?.is_removable)}
      formik={formik}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      width={700}
      isPrimaryButtonDisabled={!isDeleteAction && !(formik.isValid && formik.dirty)}
      className="rs-org-modal rs-org-modal-md"
    >
      {isDeleteAction ? (
        <CustomConfirmDeleteModal value={item.name} />
      ) : defaultSelectedOptions && optionList.length !== 0 ? (
        <FacultyOfStudyModalBody
          formik={formik}
          defaultSelectedOptions={defaultSelectedOptions}
          subFacultyOptions={optionList}
        />
      ) : (
        <CustomSpinner />
      )}
    </CustomActionPopoverComponent>
  );
};

export default ActionPopover;
