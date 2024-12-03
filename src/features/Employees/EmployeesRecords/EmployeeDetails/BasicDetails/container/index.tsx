import React, { useEffect, useState } from "react";
import { useAppDispatch } from "@/redux/reduxHooks";

import { useFetchSalutationsDropdownDataQuery } from "@/features/Employees/EmployeesSettings/Masters/Salutations/api";

import { AntdForm } from "@/core/AntdWrappers";
import EmployeeBasicDetailsComponent from "../component";
import { useFetchGendersDropdownQuery } from "@/features/Employees/EmployeesSettings/Masters/Genders/api";
import { IDropdownValues } from "../../../employeeRecord";
import {
  FIRST_NAME,
  FIRSTNAME_LASTNAME_MIDDLENAME,
  INITIALS_LASTNAME,
  LAST_NAME,
  MIDDLE_NAME,
  LASTNAME_FIRSTNAME_MIDDLENAME,
  INITIALS,
  LASTNAME_INITIALS,
} from "@/features/Employees/EmployeesRecords/constants";
import { useFetchEmployeeDropdownListQuery } from "../../../api";
import employeeBasicDetailsApi, {
  useUpdateBasicDetailsMutation,
  useGetEmployeeListDataQuery,
  useFetchEmployeeBasicDetailsQuery,
  useUpdateToggleVerifiedDataMutation,
  useUpdateToggleFreezeDataMutation,
} from "../../api";

import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { useParams } from "react-router-dom";
import { IUpdateEmployeeBasicDetailsPayload } from "../../EmployeeDetails";

const { EMPLOYEE_BASIC_DETAILS } = API_TAG_TYPES;

const EmployeeBasicDetailsContainer: React.FC = () => {
  const [form] = AntdForm.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isDisplayNameEnabled, setIsDisplayNameEnabled] = useState(false);
  const [displayNameOptions, setDisplayNameOptions] = useState<IDropdownValues[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // update mutations
  const [updateBasicDetails] = useUpdateBasicDetailsMutation();
  const [updateToggleVerifiedData] = useUpdateToggleVerifiedDataMutation();
  const [updateToggleFreezeData] = useUpdateToggleFreezeDataMutation();

  //store employee display name format
  const [empDisplayNameFormat, setEmpDisplayNameFormat] = useState("");

  const { uid } = useParams<{ uid: string }>();

  const { data: employeeBasicDetailsData, refetch: refetchEmployeeData } = useFetchEmployeeBasicDetailsQuery({
    employeeUId: uid || "",
  });

  const employeeBasicDetailsInitialValues = employeeBasicDetailsData?.data?.attributes;
  const dispatch = useAppDispatch();

  // Handle change of display name
  const handleDisplayNameChange = (value: string) => {
    const selectedOption = displayNameOptions.find((option) => option.label === value);
    setEmpDisplayNameFormat(selectedOption ? selectedOption.value : "");
  };

  const toggleDropdown = () => {
    setDropdownOpen((prevState) => !prevState);
  };

  const handleInputChange = (value: string) => {
    handleDisplayNameChange(value);
    setDropdownOpen(false);
  };

  const handleDropdownVisibilityChange = (open: boolean) => {
    if (!open) {
      setDropdownOpen(false);
    }
  };

  const { data: saluationsDropdownData } = useFetchSalutationsDropdownDataQuery();
  const { data: gendersDropdownData } = useFetchGendersDropdownQuery();
  const { data: employeeDropdownList } = useFetchEmployeeDropdownListQuery();

  // fetch employee form fields from fetch employee list query
  const { data: employeesList } = useGetEmployeeListDataQuery({
    currentPage: 1,
    pageSize: 0,
  });

  const salutationsDropdown = saluationsDropdownData?.data?.salutation_list;
  const gendersDropdown = gendersDropdownData?.data?.gender_list;
  const employeeFormFields = employeesList?.employee_form_fields;

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  // Handle modal cancel action
  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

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

  //map display name key with Actual name and display the option
  const generateDisplayNameOptions = (firstName = "", middleName = "", lastName = ""): IDropdownValues[] => {
    const initials = firstName.charAt(0) + (middleName ? middleName.charAt(0) : "");

    if (!employeeDropdownList || !employeeDropdownList?.data.employee_display_name_format) {
      return [];
    }

    return employeeDropdownList?.data.employee_display_name_format
      .filter((format: IDropdownValues) => {
        if (!middleName && format.value.includes("middlename")) {
          return false;
        }
        return true;
      })
      .map((format: IDropdownValues) => {
        const label = format.label
          .replace(FIRST_NAME, firstName)
          .replace(MIDDLE_NAME, middleName)
          .replace(LAST_NAME, lastName)
          .replace(INITIALS, initials);

        return { value: format.value, label };
      });
  };

  //handle on Change Value
  const handleValuesChange = () => {
    const firstName = form.getFieldValue("first_name");
    const middleName = form.getFieldValue("middle_name");
    const lastName = form.getFieldValue("last_name");

    const enableDisplayName = !!firstName && !!lastName;
    setIsDisplayNameEnabled(enableDisplayName);

    if (enableDisplayName) {
      setDisplayNameOptions(generateDisplayNameOptions(firstName, middleName, lastName));
    }
  };

  useEffect(() => {
    const firstName = form.getFieldValue("first_name");
    const middleName = form.getFieldValue("middle_name");
    const lastName = form.getFieldValue("last_name");

    const enableDisplayName = !!firstName && !!lastName;
    setIsDisplayNameEnabled(enableDisplayName);

    if (enableDisplayName) {
      const displayNameOptions = generateDisplayNameOptions(firstName, middleName, lastName);
      setDisplayNameOptions(displayNameOptions);

      const defaultFormat = employeeDropdownList?.data.employee_display_name_format?.find(
        (format: IDropdownValues) => format.value === employeeDropdownList?.data.display_name_format,
      );

      if (defaultFormat) {
        let defaultDisplayName = defaultFormat.label;

        defaultDisplayName = defaultDisplayName
          .replace(FIRST_NAME, firstName)
          .replace(MIDDLE_NAME, middleName || "")
          .replace(LAST_NAME, lastName)
          .replace(INITIALS, firstName.charAt(0) + (middleName ? middleName.charAt(0) : ""));

        if (!middleName) {
          if (defaultFormat.value === LASTNAME_FIRSTNAME_MIDDLENAME) {
            defaultDisplayName = lastName + " " + firstName;
          } else if (defaultFormat.value === FIRSTNAME_LASTNAME_MIDDLENAME) {
            defaultDisplayName = firstName + " " + lastName;
          } else if (defaultFormat.value === INITIALS_LASTNAME || defaultFormat.value === LASTNAME_INITIALS) {
            const initials = firstName.charAt(0);
            defaultDisplayName = defaultFormat.label.replace(INITIALS, initials).replace(LAST_NAME, lastName);
          }
        }

        form.setFieldsValue({ display_name: defaultDisplayName });
      }
    }
  }, [form.getFieldValue("first_name"), form.getFieldValue("middle_name"), form.getFieldValue("last_name")]);

  useEffect(() => {
    if (isModalOpen) {
      refetchEmployeeData();
    }
  }, [isModalOpen, refetchEmployeeData]);

  useEffect(() => {
    form.setFieldsValue({
      salutation_uid: employeeBasicDetailsInitialValues?.salutation_uid,
      first_name: employeeBasicDetailsInitialValues?.first_name,
      last_name: employeeBasicDetailsInitialValues?.last_name,
      display_name: employeeBasicDetailsInitialValues?.display_name,
      gender_uid: employeeBasicDetailsInitialValues?.gender_uid,
      middle_name: employeeBasicDetailsInitialValues?.middle_name,
      mobile: employeeBasicDetailsInitialValues?.mobile,
      alternate_mobile: employeeBasicDetailsInitialValues?.alternate_mobile,
      personal_email: employeeBasicDetailsInitialValues?.personal_email,
      official_email: employeeBasicDetailsInitialValues?.official_email,
    });
  }, [isModalOpen, employeeBasicDetailsInitialValues]);

  return (
    <EmployeeBasicDetailsComponent
      form={form}
      handleOnCancel={handleOnCancel}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleFormSubmit={handleEditFormSubmit}
      salutationsDropdown={salutationsDropdown}
      gendersDropdown={gendersDropdown}
      isDisplayNameEnabled={isDisplayNameEnabled}
      displayNameOptions={displayNameOptions}
      handleInputChange={handleInputChange}
      dropdownOpen={dropdownOpen}
      empDisplayNameFormat={empDisplayNameFormat}
      toggleDropdown={toggleDropdown}
      handleDropdownVisibilityChange={handleDropdownVisibilityChange}
      setDropdownOpen={setDropdownOpen}
      onValuesChange={handleValuesChange}
      employeeFormFields={employeeFormFields}
      initialValues={employeeBasicDetailsInitialValues}
      handleToggleVerifiedButton={handleToggleVerifiedButton}
      handleToggleLockButton={handleToggleLockButton}
    />
  );
};

export default EmployeeBasicDetailsContainer;
