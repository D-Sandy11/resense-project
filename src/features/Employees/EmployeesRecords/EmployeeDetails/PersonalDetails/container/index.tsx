import React, { useEffect, useState } from "react";
import { useAppDispatch } from "@/redux/reduxHooks";

import EmployeePersonalDetailsComponent from "../component";
import { AntdForm } from "@/core/AntdWrappers";
import { useParams } from "react-router-dom";
import employeeBasicDetailsApi, {
  useFetchEmployeeBasicDetailsQuery,
  useGetEmployeeListDataQuery,
  useUpdateBasicDetailsMutation,
  useUpdateToggleFreezeDataMutation,
  useUpdateToggleVerifiedDataMutation,
} from "../../api";
import { useFetchReligionsForCastesQuery } from "@/features/Employees/EmployeesSettings/Masters/Religions/api";

import { IUpdateEmployeeBasicDetailsPayload } from "../../EmployeeDetails";

import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { useFetchMotherTonguesDropdownDataQuery } from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/api";
import { useFetchCasteCategoriesDropdownDataQuery } from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/api";
import { useFetchCastesForReligionQuery } from "@/features/Employees/EmployeesSettings/Masters/Castes/api";
import { useFetchMaritalStatusDropdownDataQuery } from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/api";
import { DATE_FORMAT } from "@/utils/constants/dateConstants";
import dayjs from "dayjs";

const { EMPLOYEE_BASIC_DETAILS } = API_TAG_TYPES;

const EmployeePersonalDetailsContainer: React.FC = () => {
  const [form] = AntdForm.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // update mutations
  const [updateBasicDetails] = useUpdateBasicDetailsMutation();
  const [updateToggleVerifiedData] = useUpdateToggleVerifiedDataMutation();
  const [updateToggleFreezeData] = useUpdateToggleFreezeDataMutation();

  const { uid } = useParams<{ uid: string }>();
  const dispatch = useAppDispatch();

  const religionUid = AntdForm.useWatch("religion_uid", form);

  // const employeeBasicDetails = useContext(EmployeeDetailsContext);

  const { data: employeeBasicDetailsData, refetch: refetchEmployeeData } = useFetchEmployeeBasicDetailsQuery({
    employeeUId: uid || "",
  });

  const { data: religionsData } = useFetchReligionsForCastesQuery();
  const { data: motherTonguesData } = useFetchMotherTonguesDropdownDataQuery();
  const { data: casteCategoriesData } = useFetchCasteCategoriesDropdownDataQuery();
  const { data: maritalStatusData } = useFetchMaritalStatusDropdownDataQuery();

  const { data: castesData } = useFetchCastesForReligionQuery(
    { religionUid: religionUid || "" },
    { skip: !religionUid },
  );

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const employeePersonalDetailsInitialValues = employeeBasicDetailsData?.data?.attributes;

  // fetch employee form fields from fetch employee list query
  const { data: employeesList } = useGetEmployeeListDataQuery({
    currentPage: 1,
    pageSize: 0,
  });

  // Employee form fields
  const employeeFormFields = employeesList?.employee_form_fields;
  const religionsDropdownData = religionsData?.data.religion_list;
  const motherTonguesDropdownData = motherTonguesData?.data.mother_tongue_list;
  const casteCategoriesDropdownData = casteCategoriesData?.data.caste_category_list;
  const castesDropdownData = castesData?.data?.caste_list;
  const maritalStatusDropdownData = maritalStatusData?.data?.marital_status_list;

  const handleToggleVerifiedButton = async (keyForVerifiedHash: string, value: boolean) => {
    const response = await updateToggleVerifiedData({
      uid: uid || "", // Example UID
      employee: {
        new_approvals_hash: { [keyForVerifiedHash]: value },
      },
    });

    if (response?.data) {
      dispatch(employeeBasicDetailsApi.util.invalidateTags([EMPLOYEE_BASIC_DETAILS]));
    }
  };

  const handleToggleLockButton = async (keyForVerifiedHash: string, value: boolean) => {
    const response = await updateToggleFreezeData({
      uid: uid || "", // Example UID
      employee: {
        new_freeze_hash: { [keyForVerifiedHash]: value },
      },
    });

    if (response?.data) {
      dispatch(employeeBasicDetailsApi.util.invalidateTags([EMPLOYEE_BASIC_DETAILS]));
    }
  };

  const handleEditFormSubmit = async (values: IUpdateEmployeeBasicDetailsPayload) => {
    const response = await updateBasicDetails({ uid: uid || "", employee: values });

    if (response?.data) {
      toggleModalOpen();
      form.resetFields();
      dispatch(employeeBasicDetailsApi.util.invalidateTags([EMPLOYEE_BASIC_DETAILS]));
    }
  };

  // Handle modal cancel action
  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  useEffect(() => {
    if (isModalOpen) {
      refetchEmployeeData();
    }
  }, [isModalOpen, refetchEmployeeData]);

  useEffect(() => {
    form.setFieldsValue({
      dental_council_reg_no: employeePersonalDetailsInitialValues?.dental_council_reg_no,
      medical_council_reg_no: employeePersonalDetailsInitialValues?.medical_council_reg_no,
      mcim_reg_no: employeePersonalDetailsInitialValues?.mcim_reg_no,
      ncism_reg_no: employeePersonalDetailsInitialValues?.ncism_reg_no,
      mother_tongue_uid: employeePersonalDetailsInitialValues?.mother_tongue_uid,
      birth_place: employeePersonalDetailsInitialValues?.birth_place,
      religion_uid: employeePersonalDetailsInitialValues?.religion_uid,
      nationality: employeePersonalDetailsInitialValues?.nationality,
      caste_uid: employeePersonalDetailsInitialValues?.caste_uid,
      father_name: employeePersonalDetailsInitialValues?.father_name,
      caste_category_uid: employeePersonalDetailsInitialValues?.caste_category_uid,
      mother_name: employeePersonalDetailsInitialValues?.mother_name,
      sub_caste: employeePersonalDetailsInitialValues?.sub_caste,
      spouse_name: employeePersonalDetailsInitialValues?.spouse_name,
      height_in_cm: employeePersonalDetailsInitialValues?.height_in_cm,
      marital_status_uid: employeePersonalDetailsInitialValues?.marital_status_uid,
      handicapped: employeePersonalDetailsInitialValues?.handicapped,
    });
  }, [isModalOpen, employeePersonalDetailsInitialValues, form]);

  useEffect(() => {
    form.setFieldsValue({
      birth_date: employeePersonalDetailsInitialValues?.birth_date
        ? dayjs(employeePersonalDetailsInitialValues?.birth_date, DATE_FORMAT)
        : undefined,
      anniversary_date: employeePersonalDetailsInitialValues?.anniversary_date
        ? dayjs(employeePersonalDetailsInitialValues?.anniversary_date, DATE_FORMAT)
        : undefined,
    });
  }, [isModalOpen, employeePersonalDetailsInitialValues, form]);

  return (
    <EmployeePersonalDetailsComponent
      form={form}
      handleOnCancel={handleOnCancel}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleFormSubmit={handleEditFormSubmit}
      employeeFormFields={employeeFormFields}
      initialValues={employeePersonalDetailsInitialValues}
      religionsDropdownData={religionsDropdownData}
      motherTonguesDropdownData={motherTonguesDropdownData}
      casteCategoriesDropdownData={casteCategoriesDropdownData}
      castesDropdownData={castesDropdownData}
      maritalStatusDropdownData={maritalStatusDropdownData}
      handleToggleVerifiedButton={handleToggleVerifiedButton}
      handleToggleLockButton={handleToggleLockButton}
    />
  );
};

export default EmployeePersonalDetailsContainer;
