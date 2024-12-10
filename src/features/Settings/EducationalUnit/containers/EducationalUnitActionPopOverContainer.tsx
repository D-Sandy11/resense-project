import React, { useEffect, useMemo, useState } from "react";

import EducationalUnitModalBody from "@/features/Settings/EducationalUnit/components/EducationalUnitModalBody";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import { AntdForm } from "@/core/AntdWrappers";
import { useAppSelector } from "@/redux/reduxHooks";
import { skipToken } from "@reduxjs/toolkit/query";
import { RootState } from "@/redux/store";
import {
  useDeleteEducationalUnitMutation,
  useFetchEducationalUnitListQuery,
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
import { CAMPUS, DELETE } from "@/features/Settings/constants";
import { IErrorResponse } from "@/features/Settings/settings";
import { ILabelValueProps } from "@/features/Settings/Campuses/campuses";

const EducationalUnitActionPopOverContainer: React.FC<IEducationalUnitActionPopOverContainer> = ({ item }) => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  // Create new educational unit popover state and toggle function
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const [AvailableCampuses, setAvailableCampuses] = useState<ILabelValueProps[]>([]);

  // Create new educational unit modal state and toggle function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
    // form.resetFields();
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

  const [educationUnitChanged, setEducationUnitChanged] = useState(item.attributes.uid);

  //fetch particular Educational Unit data
  const { data: educationalUnit } = useShowEducationalUnitQuery(
    isModalOpen ? { uid: educationUnitChanged } : skipToken,
  );
  // const [triggerCampusFetch, campusData] = useLazyGetCampusDetailQuery();

  // Create a form For Edit instance
  const [form] = AntdForm.useForm();
  const formName = "EditEducationalUnitForm";

  const isDeleteAction = selectedAction === DELETE;

  useEffect(() => {
    if (educationalUnit && educationalUnit.data.attributes.campus_uid === item.attributes.campus_uid) {
      form.setFieldsValue({
        name: educationalUnit.data.attributes.name,
        code: educationalUnit.data.attributes.code,
        establishment_year: educationalUnit.data.attributes.establishment_year,
        campus_uid: educationalUnit.data.attributes.campus_uid,
      });
    }
  }, [educationalUnit]);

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
    setEducationUnitChanged(e);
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
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className="rs-org-modal rs-org-modal-sm"
    >
      <EducationalUnitModalBody
        form={form}
        formName={formName}
        establishmentYearList={establishmentYearOptions}
        deleteEducationalUnitName={educationalUnit?.data?.attributes?.name || ""}
        handleOnSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        campusList={AvailableCampuses}
        isDeleteAction={isDeleteAction}
        handleCampusChange={handleCampusChange}
        orgName={attributes.organisation_name}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default EducationalUnitActionPopOverContainer;
