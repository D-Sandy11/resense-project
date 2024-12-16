import React, { useEffect, useMemo, useState } from "react";

import { skipToken } from "@reduxjs/toolkit/query";
import { RootState } from "@/redux/store";

import CreateCampusModalComponent from "@/features/Settings/Campuses/components/CreateCampusModalComponent";

import { AntdForm } from "@/core/AntdWrappers";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import {
  useDeleteEducationalUnitMutation,
  useGetIsUnitRemovableQuery,
  useShowEducationalUnitQuery,
  useUpdateEducationalUnitMutation,
} from "@/features/Settings/EducationalUnit/api";
import { campusesActionList, getCalendarYearOptions } from "@/features/Settings/Campuses/utils";

import { DELETE } from "@/features/Settings/constants";
import { IErrorResponse } from "@/features/Settings/settings";
import { deleteForm, editForm, FULFILLED } from "@/features/Settings/Campuses/constants";
import {
  ICampusActionPopOverProps,
  ICampusActionValues,
  IUpdateCampusResponse,
  Queries,
} from "@/features/Settings/Campuses/campuses";
import departmentsApi from "@/features/Settings/Departments/api";

const CampusesActionPopOverContainer: React.FC<ICampusActionPopOverProps> = ({ item }) => {
  const dispatch = useAppDispatch();
  const { queries } = useAppSelector((state: RootState) => state.universitesInstituteApi) as { queries: Queries };

  const establishmentYearOptions = useMemo(() => {
    const queryKeys = Object.keys(queries);
    if (queryKeys.length > 0) {
      const organisationQuery = queryKeys.find((key) => key.startsWith("fetchOrganisationDetails"));
      const value = queries[organisationQuery as string];
      if (value?.status === FULFILLED) {
        const startYear = value.data?.data?.attributes?.starting_academic_year?.slice(0, 4);
        const endYear = item.attributes.update_establishment_year_upto;

        return getCalendarYearOptions(startYear, endYear);
      }
    }
    return [];
  }, [queries]);

  // Create new educational unit popover state and toggle function
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  // Create new educational unit modal state and toggle function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteModalName, setDeleteModalName] = useState("");
  const [selectedAction, setSelectedAction] = useState("");
  const [isModalLoading, setIsModalLoading] = useState(false); // New loading state

  const toggleModal = () => {
    if (selectedAction === DELETE) {
      if (!isModalOpen) {
        // Start loading and wait for API response
        setIsModalLoading(true);
        setIsModalOpen(true); // Open the modal tentatively
      } else {
        setIsModalOpen(false);
      }
    } else {
      setIsModalOpen(!isModalOpen); // Handle other actions normally
    }
  };
  //state to maintain selected action

  const { isSuccess, isError, isLoading } = useGetIsUnitRemovableQuery(
    selectedAction === DELETE && isModalOpen ? { uid: item.attributes.uid } : skipToken,
  );

  const isDeleteAction = selectedAction === DELETE;

  // Update faculty of study mutation
  const [updateEducationalUnitMutation] = useUpdateEducationalUnitMutation();

  // Delete faculty of study mutation
  const [deleteEducationalUnitMutation] = useDeleteEducationalUnitMutation();

  //fetch particular Educational Unit data
  const { data: educationalUnit, refetch: refetchEducationUnit } = useShowEducationalUnitQuery(
    isModalOpen ? { uid: item.attributes.uid } : skipToken,
  );

  // Create a form For Edit instance
  const [form] = AntdForm.useForm();

  useEffect(() => {
    if (educationalUnit && isModalOpen) {
      form.setFieldsValue({
        name: educationalUnit.data.attributes.name,
        code: educationalUnit.data.attributes.code,
        establishment_year: educationalUnit.data.attributes.establishment_year,
      });
    }
  }, [educationalUnit, form, isModalOpen]);

  useEffect(() => {
    if (!isLoading) {
      if (isError) {
        // Close the modal if there's an error
        setIsModalOpen(false);
      }
      // Stop loading after the API call finishes
      setIsModalLoading(false);
    }
  }, [isLoading, isError, isModalOpen]);

  //On Update Button Click Event
  const handleOnUpdate = async (values: ICampusActionValues) => {
    const educationalData = {
      educational_unit: {
        name: values.name,
        code: values.code,
        edu_unit_type: "campus",
        establishment_year: values.establishment_year,
      },
    };

    const response: IUpdateCampusResponse = await updateEducationalUnitMutation({
      educationalId: item.attributes.uid,
      data: educationalData,
    });

    const { data } = response;

    if (data?.success) {
      toggleModal();
      form.resetFields();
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

  //On Delete Button Click Event
  const handleOnDelete = async () => {
    const response: IUpdateCampusResponse = await deleteEducationalUnitMutation(item.attributes.uid);
    const data = response;

    if (data?.data?.success) {
      form.resetFields();
      dispatch(departmentsApi.util.invalidateTags(["deparmentDropdownList"]));
    } else {
      const error = response.error as IErrorResponse;
      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
    toggleModal();
  };

  useEffect(() => {
    if (isModalOpen) {
      const name = item.attributes.code + " - " + item.attributes.name;
      refetchEducationUnit();
      setDeleteModalName(name);
    }
  }, [refetchEducationUnit, isModalOpen]);

  return (
    <NewCustomActionPopoverComponent
      formName={isDeleteAction ? deleteForm : editForm}
      form={form}
      actionListArray={campusesActionList(item?.attributes?.is_deletable)}
      isOpen={isOpen}
      selectedAction={selectedAction || ""}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={600}
      isModalOpen={isDeleteAction ? isModalOpen && !isModalLoading && isSuccess : isModalOpen}
      toggleModal={toggleModal}
      className="rs-org-modal rs-org-modal-md"
    >
      <CreateCampusModalComponent
        form={form}
        formName={isDeleteAction ? deleteForm : editForm}
        handleOnSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        isDeleteAction={isDeleteAction}
        establishmentYearOptions={establishmentYearOptions}
        deleteModalName={deleteModalName}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default CampusesActionPopOverContainer;
