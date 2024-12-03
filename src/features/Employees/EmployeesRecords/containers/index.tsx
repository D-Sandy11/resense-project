import React, { useEffect, useState } from "react";

import EmployeeComponent from "@/features/Employees/EmployeesRecords/components/index";

import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { AntdForm, AntdFormProps, AntdMenu, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";
import {
  useFetchEmployeeListQuery,
  useFetchEmployeeDropdownListQuery,
  useCreateEmployeeMutation,
  useUploadBulkEmployeeDataMutation,
  useImportBulkEmployeeDataMutation,
  useLazyDownloadBulkCreateTemplateQuery,
  useFetchSystemConstantLabelQuery,
} from "@/features/Employees/EmployeesRecords/api";
import translator from "@/i18n/translator";

import { columns, filterData, initialValues } from "@/features/Employees/EmployeesRecords/utils";

import {
  IBulkImportResponse,
  IBulkUploadResponse,
  IDropdownValues,
  IEmployeeApiResponseData,
  IEmployeeColumns,
  IEmployeeFormFields,
  IEmployeeMutationResponse,
  IFilterValues,
} from "@/features/Employees/EmployeesRecords/employeeRecord";
import {
  ASC,
  ASCEND,
  DESC,
  EDUCATIONAL_UNIT_UID,
  FIRST_NAME,
  FIRSTNAME_LASTNAME_MIDDLENAME,
  FREEZE,
  INITIALS,
  INITIALS_LASTNAME,
  LAST_NAME,
  LASTNAME_FIRSTNAME_MIDDLENAME,
  LASTNAME_INITIALS,
  MIDDLE_NAME,
  UNIVERSITY_VALUE,
} from "@/features/Employees/EmployeesRecords/constants";
import { UNIVERSITY } from "@/features/Settings/constants";
import { mapValuesWithLabels } from "@/utils/mapKeyWithLabels";
import { useNavigate } from "react-router-dom";

const EmployeeRecords: React.FC = () => {
  // use to fetch the organisation type
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const orgType = attributes.organisation_type;

  //form instance to create employee
  const [form] = AntdForm.useForm();

  //form instance to bulk create employee
  const [bulkCreateForm] = AntdForm.useForm();

  // state to manage form1 (employee information) Values
  const [employeeInformationValues, setEmployeeInformationValues] = useState<IEmployeeFormFields>(initialValues);

  //store employee display name format
  const [empDisplayNameFormat, setEmpDisplayNameFormat] = useState("");

  const navigate = useNavigate();

  const handleOnRowClick = (record: IEmployeeApiResponseData) => {
    const { uid } = record.attributes; // Assuming the record contains the `uid`
    navigate(`/employees/employee-records/${uid}/employeeDetails`);
  };

  // Handle change of display name
  const handleDisplayNameChange = (value: string) => {
    const selectedOption = displayNameOptions.find((option) => option.label === value);
    setEmpDisplayNameFormat(selectedOption ? selectedOption.value : "");
  };

  // Search Filter
  const [searchValue, setSearchValue] = useState<string>("");
  const handleOnSearch = (value: string) => {
    setSearchValue(value);
  };

  // Pagination States
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // Create new employee modal state and toggle function
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const toggleCreateModal = () => setIsCreateModalOpen(!isCreateModalOpen);

  // Create new employee modal state and toggle function
  const [isBulkCreateModalOpen, setIsBulkCreateModalOpen] = useState(false);
  const toggleBulkCreateModal = () => setIsBulkCreateModalOpen(!isBulkCreateModalOpen);

  // State to manage Step
  const [isStep1, setIsStep1] = useState(true);
  const handleSelectedStep = () => setIsStep1(!isStep1);

  const [isBulkCreateStep1, setIsBulkCreateStep1] = useState(true);
  const handleBulkCreateSelectedStep = () => setIsBulkCreateStep1(!isBulkCreateStep1);

  // state to manage bulk create educational unit
  const [educationalUnit, setEducationalUnit] = useState<string | null>(null);
  const handleEducationalUnitChange = (value: string | null) => setEducationalUnit(value);

  // const set columns based on organisation type
  const tableColumns: IEmployeeColumns[] = columns(orgType);

  // state to manage the selected rows
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // state to manage the checked list for column selector
  const [checkedList, setCheckedList] = useState<string[]>(
    tableColumns.filter((col) => col.checked).map((item) => item.key!),
  );
  // state to manage the filter values
  const [filterValues, setFilterValues] = useState<IFilterValues[]>([]);
  const [filterString, setFilterString] = useState<string>("");

  // state to manage the sort orders
  const [sortOrders, setSortOrders] = useState<{ column: string; order: string }>();
  const [sortString, setSortString] = useState<string>("");

  const [modifiedEmployeeList, setModifiedEmployeeList] = useState<IEmployeeApiResponseData[]>([]);
  const [isDisplayNameEnabled, setIsDisplayNameEnabled] = useState(false);
  const [displayNameOptions, setDisplayNameOptions] = useState<IDropdownValues[]>([]);

  // state to manage the bulk employee response data
  const [bulkEmployeeResponse, setBulkEmployeeResponse] = useState<IBulkUploadResponse | null>(null);

  // Query to fetch Employees list
  const { data: employeesList, isLoading } = useFetchEmployeeListQuery({
    searchValue,
    currentPage,
    pageSize,
    filterString,
    sortString,
  });
  //Query to fetch dropdown list
  const { data: employeeDropdownList } = useFetchEmployeeDropdownListQuery();

  const { data: listData } = useFetchSystemConstantLabelQuery({ value: ["employee_types", "employment_status"] });

  const employeeTypeOptions = listData?.data?.employee_types;
  const employeeStatusOptions = listData?.data?.employment_status;

  // Mutation to create new employee
  const [createEmployeeMutation] = useCreateEmployeeMutation();

  // api to download the excel file template
  const [triggerDownload] = useLazyDownloadBulkCreateTemplateQuery();

  // state to manage the file formData
  const [formData, setFormData] = useState<FormData | null>(null);

  // Mutation to import bulk employees data
  const [importBulkEmployeesMutation] = useImportBulkEmployeeDataMutation();

  // Mutation to upload file
  const [uploadFileMutation] = useUploadBulkEmployeeDataMutation();

  // function to handle when filter is applied
  const handleOnApply = (keys: string[], column: string) => {
    setFilterValues((prev) => {
      // Check if the column already exists in the filterValues
      const existingColumnIndex = prev.findIndex((item) => item.column === column);
      if (!keys) {
        // Remove the filter for the column if keys is empty
        if (existingColumnIndex >= 0) {
          const updatedFilterValues = [...prev];
          updatedFilterValues.splice(existingColumnIndex, 1);
          return updatedFilterValues;
        }
        return prev; // No change needed if the column is not found
      } else {
        // Add or update the filter for the column
        const newFilterValue: IFilterValues = { column: column, value: keys };
        if (existingColumnIndex >= 0) {
          // Update the existing column's value
          const updatedFilterValues = [...prev];
          updatedFilterValues[existingColumnIndex] = newFilterValue;
          return updatedFilterValues;
        } else {
          // Add new column filter
          return [...prev, newFilterValue];
        }
      }
    });
  };

  const handleTableChange = (
    pagination: { current: number; pageSize: number },
    filters: Record<string, string[]>,
    sorter: { field: string[]; order: string },
  ) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);

    // Iterate over all filter entries and call handleOnApply for each valid filter
    Object.entries(filters).forEach(([key, value]) => {
      handleOnApply(value, key);
    });

    // Handle sorting
    const newSortOrders = {
      column: sorter.field[1],
      order: sorter.order === ASCEND ? ASC : DESC,
    };
    setSortOrders(newSortOrders);
  };

  // function to handle the selected rows
  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  // function to handle the filtered columns for the table
  const filteredColumns = tableColumns
    .map((col) => {
      const filterInfo: { key: string; title: string; items?: string } | undefined = filterData().find(
        (filter) => filter.key === col.key,
      );
      const formFieldConfig = employeesList?.employee_form_fields?.[col.key];
      if (formFieldConfig?.is_include || col?.key == EDUCATIONAL_UNIT_UID) {
        return {
          ...col,
          filters:
            (formFieldConfig?.is_filter || col?.key == EDUCATIONAL_UNIT_UID) &&
            filterInfo?.items &&
            employeeDropdownList?.data?.[filterInfo?.items]?.map((item: IDropdownValues) => ({
              text: item.label,
              value: item.value,
            })),
          sorter: formFieldConfig?.is_sortable,
        };
      }
      return col;
    })
    .filter((col) => col.visibility === FREEZE || checkedList.includes(col.key));

  useEffect(() => {
    const filterString = filterValues?.reduce((acc, { column, value }) => {
      const columnFilters = value?.map((val) => `filter[${column}][]=${val}`).join("&");
      return acc ? `${acc}&${columnFilters}` : columnFilters;
    }, "");

    const sortString = sortOrders ? `${sortOrders?.column}:${sortOrders?.order}` : "";
    setSortString(`sort_by=${sortString}`);

    setFilterString(filterString);
  }, [filterValues, sortOrders, filteredColumns]);

  // filter columns which are not present in the table
  const tableColumnKeys = filteredColumns.map((col) => col.key);
  const availableFilterColumns = filterData().filter((data) => {
    const formFieldConfig = employeesList?.employee_form_fields?.[data.key];
    return (
      !tableColumnKeys.includes(data.key) &&
      ((formFieldConfig?.is_include && formFieldConfig?.is_filter) ||
        (orgType === UNIVERSITY && data?.key == EDUCATIONAL_UNIT_UID))
    );
  });

  const handleOnSubmitForm1: AntdFormProps<IEmployeeFormFields>["onFinish"] = async (values) => {
    form.validateFields();
    handleSelectedStep();
    setEmployeeInformationValues(values);
  };

  //On click of create new Employee button
  const handleOnSubmitForm2: AntdFormProps<IEmployeeFormFields>["onFinish"] = async (values) => {
    form.validateFields();

    const response: IEmployeeMutationResponse = await createEmployeeMutation({
      employee: {
        first_name: employeeInformationValues.first_name,
        middle_name: employeeInformationValues.middle_name,
        last_name: employeeInformationValues.last_name,
        display_name: employeeInformationValues.display_name,
        mother_name: employeeInformationValues.mother_name,
        personal_email: employeeInformationValues.personal_email,
        mobile: employeeInformationValues.mobile_no,
        alternate_mobile: employeeInformationValues.alternative_mobile_no,
        official_email: employeeInformationValues.official_email,
        gender_uid: employeeInformationValues.gender_uid,
        edu_unit_uid: values.edu_unit_uid == UNIVERSITY_VALUE ? "" : values.edu_unit_uid,
        department_uid: values.department_uid,
        designation_uid: values.designation_uid,
        additional_designation_uid: values.additional_designation_uid,
        employee_number: values.employee_number,
        joining_date: values.joining_date,
        appointment_date: values.appointment_date,
        employment_status: values.employment_status,
        appointment_subtype: values.appointment_sub_type,
        employee_type: values.employee_type,
        appointment_type_uid: values.appointment_type_uid,
        emp_display_name_format: empDisplayNameFormat,
      },
    });
    const { data } = response;
    if (data?.success) {
      toggleCreateModal();
      setIsStep1(true);
      form.resetFields();
    }
  };

  useEffect(() => {
    bulkCreateForm.setFieldsValue({
      edu_unit_uid: educationalUnit,
    });
  }, [educationalUnit]);

  //On click of cancel button
  const handleOnCancel = () => {
    toggleCreateModal();
    setIsStep1(true);
    form.resetFields();
  };

  const handleBulkCreateCancel = () => {
    toggleBulkCreateModal();
    handleEducationalUnitChange(null);
    setIsBulkCreateStep1(true);
    setBulkEmployeeResponse(null);
  };

  //Bulk Operations Menu Data
  const menuData = (
    <AntdMenu>
      <AntdMenu.Item key="1" onClick={toggleBulkCreateModal}>
        {translator("employee.employeeRecord.bulkCreateEmployeeMenu")}
      </AntdMenu.Item>
      {/* TODO: Add Bulk Update Employees */}
    </AntdMenu>
  );

  const handleOnDownload = async () => {
    await bulkCreateForm.validateFields(["edu_unit_uid"]);

    const edu_unit = educationalUnit ? `edu_unit=${educationalUnit}` : "";
    const response = await triggerDownload({ edu_unit }).unwrap();

    // Create a Blob URL and download the file
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "employees_bulk_template.xlsx");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  // handle on file upload
  const handleUpload = async (info: UploadChangeParam<UploadFile<File>>) => {
    const file = info.fileList[0]?.originFileObj;
    if (file) {
      setIsBulkCreateStep1(false);
      const formDataObj = new FormData();
      formDataObj?.append("file", file);
      setFormData(formDataObj);
      const response: { data?: IBulkUploadResponse | void; error?: unknown } = await uploadFileMutation(formDataObj);
      if (response?.data?.success) {
        setBulkEmployeeResponse(response?.data);
      }
    }
  };

  // handle on import bulk employees
  const handleOnImportSubmit = async () => {
    if (formData) {
      const response: { data?: IBulkImportResponse | void; error?: unknown } =
        await importBulkEmployeesMutation(formData);
      if (response?.data?.success) {
        setIsBulkCreateStep1(true);
        toggleBulkCreateModal();
        handleEducationalUnitChange(null);
        setBulkEmployeeResponse(null);
      }
    }
  };

  useEffect(() => {
    const modifiedFacultyListData = employeesList?.data.map((data: IEmployeeApiResponseData) => {
      // Map employee type
      const employeeTypeLabel = data?.attributes?.employee_type
        ? mapValuesWithLabels([data.attributes.employee_type], employeeTypeOptions)[0]
        : "";

      // Map employment status
      const employeeStatusLabel = data?.attributes?.employment_status
        ? mapValuesWithLabels([data.attributes.employment_status], employeeStatusOptions)[0]
        : "";

      return {
        ...data,
        attributes: {
          ...data.attributes,
          employee_type: employeeTypeLabel,
          employment_status: employeeStatusLabel, // Add this field to the modified attributes
        },
      };
    });

    setModifiedEmployeeList(modifiedFacultyListData || []);
  }, [employeeTypeOptions, employeeStatusOptions, employeesList]);

  //handle on Chnage Value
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

  return (
    <EmployeeComponent
      orgType={attributes.organisation_type}
      isCreateModalOpen={isCreateModalOpen}
      handleCreateClick={toggleCreateModal}
      isBulkCreateModalOpen={isBulkCreateModalOpen}
      handleOnCancel={handleOnCancel}
      handleBulkCreateCancel={handleBulkCreateCancel}
      isStep1={isStep1}
      isBulkCreateStep1={isBulkCreateStep1}
      employeesList={modifiedEmployeeList}
      bulkEmployeeResponse={bulkEmployeeResponse}
      employeeCount={employeesList?.count}
      employeesFormFields={employeesList?.employee_form_fields}
      isLoading={isLoading}
      employeeDropdownList={employeeDropdownList?.data}
      handleOnSubmitForm2={handleOnSubmitForm2}
      handleOnSubmitForm1={handleOnSubmitForm1}
      handleOnImportSubmit={handleOnImportSubmit}
      menuData={menuData}
      handleOnSearch={handleOnSearch}
      handleSelectedStep={handleSelectedStep}
      handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
      handleOnApply={handleOnApply}
      handleOnDownload={handleOnDownload}
      handleTableChange={handleTableChange}
      handleFileUpload={handleUpload}
      handleEducationalUnitChange={handleEducationalUnitChange}
      checkedList={checkedList}
      setCheckedList={setCheckedList}
      selectedRowKeys={selectedRowKeys}
      onSelectChange={onSelectChange}
      filteredColumns={filteredColumns}
      tableColumns={tableColumns}
      availableFilterColumns={availableFilterColumns}
      setCurrentPage={setCurrentPage}
      pageSize={pageSize}
      setPageSize={setPageSize}
      form={form}
      bulkCreateForm={bulkCreateForm}
      handleValuesChange={handleValuesChange}
      displayNameOptions={displayNameOptions}
      isDisplayNameEnabled={isDisplayNameEnabled}
      handleDisplayNameChange={handleDisplayNameChange}
      handleOnRowClick={handleOnRowClick}
    />
  );
};

export default EmployeeRecords;
