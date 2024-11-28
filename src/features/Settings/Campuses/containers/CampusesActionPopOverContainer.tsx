import React, { useEffect, useMemo, useState } from "react";

import { skipToken } from "@reduxjs/toolkit/query";
import { RootState } from "@/redux/store";

import CreateCampusModalComponent from "@/features/Settings/Campuses/components/CreateCampusModalComponent";

import { AntdForm } from "@/core/AntdWrappers";
import { useAppSelector } from "@/redux/reduxHooks";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import {
  useDeleteEducationalUnitMutation,
  useShowEducationalUnitQuery,
  useUpdateEducationalUnitMutation,
} from "@/features/Settings/EducationalUnit/api";
import { campusesActionList } from "@/features/Settings/Campuses/utils";

import { DELETE } from "@/features/Settings/constants";
import { IErrorResponse } from "@/features/Settings/settings";
import { deleteForm, editForm, FULFILLED } from "@/features/Settings/Campuses/constants";
import {
  ICampusActionPopOverProps,
  ICampusActionValues,
  IUpdateCampusResponse,
  Queries,
} from "@/features/Settings/Campuses/campuses";
import dayjs from "dayjs";

const getCalendarYearOptions = (startYear: string | undefined, upto?: string | null) => {
  if (startYear) {
    const currentYear = dayjs().year();
    const options = [];
    for (let i = parseInt(startYear); i < currentYear + 1; i++) {
      const nextYearSuffix = `${i + 1}`.slice(-2); // Extract last 2 digits of the next year
      const yearRange = `${i}-${nextYearSuffix}`;
      options.push({
        label: yearRange,
        value: yearRange, // Optional: Use the same value as the label
      });
      if (yearRange === upto) {
        break;
      }
    }
    return options;
  }
  return [];
};

const CampusesActionPopOverContainer: React.FC<ICampusActionPopOverProps> = ({ item }) => {
  // const { queries } = useAppSelector((state: RootState) => state.universitesInstituteApi);
  const { queries } = useAppSelector((state: RootState) => state.universitesInstituteApi) as { queries: Queries };

  const establishmentYearOptions = useMemo(() => {
    const queryKeys = Object.keys(queries);
    if (queryKeys.length > 0) {
      const organisationQuery = queryKeys.find((key) => key.startsWith("fetchOrganisationDetails"));
      if (organisationQuery) {
        const value = queries[organisationQuery];
        if (value?.status === FULFILLED && value.data) {
          const startYear = value.data.data.attributes.starting_academic_year?.slice(0, 4);
          const endYear = value.data.data.attributes.update_establishment_year_upto;
          return getCalendarYearOptions(startYear, endYear);
        }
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
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  //state to maintain selected action
  const [selectedAction, setSelectedAction] = useState("");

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

  const isDeleteAction = selectedAction === DELETE;

  useEffect(() => {
    if (educationalUnit && isModalOpen) {
      form.setFieldsValue({
        name: educationalUnit.data.attributes.name,
        code: educationalUnit.data.attributes.code,
        establishment_year: educationalUnit.data.attributes.establishment_year,
      });
    }
  }, [educationalUnit, form, isModalOpen]);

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
    }
  };

  //On Delete Button Click Event
  const handleOnDelete = async () => {
    const response: IUpdateCampusResponse = await deleteEducationalUnitMutation(item.attributes.uid);
    const data = response;

    if (data?.data?.success) {
      toggleModal();
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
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
      isModalOpen={isModalOpen}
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
