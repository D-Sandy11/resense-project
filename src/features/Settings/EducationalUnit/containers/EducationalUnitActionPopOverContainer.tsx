import React, { useEffect, useMemo, useState } from "react";

import EducationalUnitModalBody from "@/features/Settings/EducationalUnit/components/EducationalUnitModalBody";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import { AntdForm } from "@/core/AntdWrappers";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { skipToken } from "@reduxjs/toolkit/query";
import { RootState } from "@/redux/store";
import {
  useDeleteEducationalUnitMutation,
  useFetchEducationalUnitListQuery,
  useGetIsUnitRemovableQuery,
  useLazyGetCampusDetailQuery,
  useShowEducationalUnitQuery,
  useUpdateEducationalUnitMutation,
} from "@/features/Settings/EducationalUnit/api";

import { educationalActionList, getCampusList } from "@/features/Settings/EducationalUnit/utils";
import { getCalendarYearOptions } from "@/features/Settings/Campuses/utils";

import {
  IEducationalUnitActionPopOverContainer,
  IEducationalData,
  IEducationalRequestData,
  IEducationalUnitResponseData,
} from "@/features/Settings/EducationalUnit/educational";
import { CAMPUS, DELETE, EDIT } from "@/features/Settings/constants";
import { IErrorResponse } from "@/features/Settings/settings";
import { ILabelValueProps } from "@/features/Settings/Campuses/campuses";
import departmentsApi from "../../Departments/api";

const EducationalUnitActionPopOverContainer: React.FC<IEducationalUnitActionPopOverContainer> = ({ item }) => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const dispatch = useAppDispatch();

  // Create new educational unit popover state and toggle function
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => {
    setIsOpen(!isOpen);
  };
  const [AvailableCampuses, setAvailableCampuses] = useState<ILabelValueProps[]>([]);

  // Create new educational unit modal state and toggle function
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  const { data: campusList } = useFetchEducationalUnitListQuery({ type: CAMPUS });

  useEffect(() => {
    if (campusList) {
      const campuses = getCampusList(campusList.data);
      setAvailableCampuses(campuses);
    }
  }, [campusList]);

  //state to maintain selected action
  const [selectedAction, setSelectedAction] = useState("");

  // Update faculty of study mutation
  const [updateEducationalUnitMutation] = useUpdateEducationalUnitMutation();

  // Delete faculty of study mutation
  const [deleteEducationalUnitMutation] = useDeleteEducationalUnitMutation();

  //fetch particular Educational Unit data
  const { data: educationalUnit } = useShowEducationalUnitQuery(isModalOpen ? { uid: item.attributes.uid } : skipToken);
  const [triggerCampusFetch] = useLazyGetCampusDetailQuery();

  // Create a form For Edit instance
  const [form] = AntdForm.useForm();
  const formName = "EditEducationalUnitForm";

  useEffect(() => {
    if (educationalUnit) {
      form.setFieldsValue({
        name: educationalUnit.data.attributes.name,
        code: educationalUnit.data.attributes.code,
        establishment_year: educationalUnit.data.attributes.establishment_year,
        campus_uid: educationalUnit.data.attributes.campus_uid,
      });
      if (isModalOpen) {
        triggerCampusFetch({ uid: educationalUnit.data.attributes.campus_uid as string });
      }
    }
  }, [educationalUnit, form, isModalOpen]);

  // useEffect(() => {
  //   setSelectedAction("");
  // }, [item]);

  const { isSuccess, isError, isLoading } = useGetIsUnitRemovableQuery(
    selectedAction === DELETE && isModalOpen ? { uid: item.attributes.uid } : skipToken,
  );

  //On Update Button Click Event
  const handleOnUpdate = async (values: IEducationalData) => {
    const educationalData: IEducationalRequestData = {
      educational_unit: {
        name: values.name,
        code: values.code,
        edu_unit_type: "educational_unit",
        establishment_year: values.establishment_year,
        campus_uid: values.campus_uid,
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
    const response: IEducationalUnitResponseData = await deleteEducationalUnitMutation(item.attributes.uid);
    const { data } = response;

    if (data?.success) {
      toggleModal();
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

  const handleCampusChange = (e: string) => {
    triggerCampusFetch({ uid: e });
    form.setFieldsValue({ establishment_year: "" });
  };

  const establishmentYearOptions = useMemo(() => {
    let startDate = "";
    let endDate = "";
    if (educationalUnit?.data?.attributes) {
      startDate = (educationalUnit?.data?.attributes?.establishment_year as string)?.slice(0, 4);
      endDate = (educationalUnit?.data?.attributes?.update_establishment_year_upto as string) || "";
    } else {
      startDate = (item.attributes.establishment_year as string).slice(0, 4);
    }
    return getCalendarYearOptions(startDate, endDate);
  }, [educationalUnit]);

  const [isModalLoading, setIsModalLoading] = useState(false); // New loading state

  useEffect(() => {
    if (!isLoading) {
      if (isError) {
        // Close the modal if there's an error
        setIsModalOpen(false);
      }
      // Stop loading after the API call finishes
      setIsModalLoading(false);
    }
  }, [isLoading, isError]);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      actionListArray={educationalActionList(item?.attributes?.is_deletable, item?.attributes?.is_editable)}
      isOpen={isOpen}
      selectedAction={selectedAction || ""}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={600}
      isModalOpen={selectedAction === DELETE ? isModalOpen && !isModalLoading && isSuccess : isModalOpen} // Only open when loading is false and API is successful
      toggleModal={toggleModal}
      className="rs-org-modal rs-org-modal-sm"
    >
      <EducationalUnitModalBody
        form={form}
        formName={formName}
        establishmentYearList={establishmentYearOptions}
        deleteEducationalUnitName={educationalUnit?.data?.attributes?.name || ""}
        handleOnSubmit={selectedAction === DELETE ? handleOnDelete : handleOnUpdate}
        campusList={AvailableCampuses}
        isDeleteAction={selectedAction === DELETE}
        isEditAction={selectedAction === EDIT}
        handleCampusChange={handleCampusChange}
        orgName={attributes.organisation_name}
        isUnitRemovable={isSuccess}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default EducationalUnitActionPopOverContainer;
