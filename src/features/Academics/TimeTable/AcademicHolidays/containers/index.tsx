import { useEffect, useState } from "react";
import dayjs from "dayjs";

import store, { RootState } from "@/redux/store";
import { AntdForm, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";
import { useAppSelector } from "@/redux/reduxHooks";
import { skipToken } from "@reduxjs/toolkit/query";

import AcademicHolidaysComponent from "../components";

import { setNotification } from "@/shared/Notification/slice";
import {
  useCreateHolidayMutation,
  useDownloadReportMutation,
  useGetHolidaysQuery,
  useImportBulkAcademicHolidaysDataMutation,
  useLazyDownloadBulkCreateTemplateQuery,
  useSelectEducationaUnitListQuery,
  useUploadBulkAcademicHolidaysDataMutation,
} from "../api";
import translator from "@/i18n/translator";

import {
  academicHolidaysBukColumns,
  getCalendarYearOptions,
  getImportButtonDisabled,
  getLabelFromUid,
  getMinMaxDateRangeBasedOnYear,
  tableColumns,
} from "../utils";

import { IErrorResponse } from "@/features/Settings/settings";
import { IBulkUploadResponse, ICreateModalValues, IDateRange, IResponseData } from "../AcademicHolidays";
import { DATEFORMAT, dateRangeConstants } from "../constants";
import { UNIVERSITY } from "@/features/Settings/constants";
import { ERROR } from "@/utils/constants/appConstants";

const AcademicHolidaysContainer = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const orgType = attributes.organisation_type;
  const { queries } = useAppSelector((state: RootState) => state.universitesInstituteApi);

  const [createAcademicHoliday] = useCreateHolidayMutation();
  const [downloadReport] = useDownloadReportMutation();
  const [triggerDownload] = useLazyDownloadBulkCreateTemplateQuery();
  const [uploadFileMutation] = useUploadBulkAcademicHolidaysDataMutation();
  const [importBulkEmployeesMutation] = useImportBulkAcademicHolidaysDataMutation();

  const [establishmentYearsOptions, setEstablishmentYearsOptions] = useState<{ value: string; label: string }[]>([]);
  const [selectedCalendarYear, setSelectedCalendarYear] = useState("");
  const [calendarYear, setCalendarYear] = useState("");
  const [dateRange, setDateRange] = useState<IDateRange>(dateRangeConstants);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBulkCreateModalOpen, setIsBulkCreateModalOpen] = useState(false);
  const [isImportButtonDisabled, setIsImportButtonDisabled] = useState(true);
  const [isBulkCreateStep1, setIsBulkCreateStep1] = useState(true);
  const [bulkEmployeeResponse, setBulkEmployeeResponse] = useState<IBulkUploadResponse | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);
  const [bulkEducationalUnit, setBulkEducationalUnit] = useState<string | null>(null);
  const [bulkYear, setBulkYear] = useState<string | null>(null);
  const [isEstablishmentYearNull, setIsEstablishmentYearNull] = useState(false);
  const [selectedEducationalUnit, setSelectedEducationalUnit] = useState("");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const toggleModal = () => setIsModalOpen(!isModalOpen);
  const { data: educationalUnitData } = useSelectEducationaUnitListQuery(orgType === UNIVERSITY ? null : skipToken);
  const { data, isLoading } = useGetHolidaysQuery(
    selectedCalendarYear && selectedEducationalUnit
      ? {
          calendar_year: selectedCalendarYear,
          edu_unit_uid: selectedEducationalUnit,
        }
      : skipToken,
  );
  const toggleBulkCreateModal = () => setIsBulkCreateModalOpen(!isBulkCreateModalOpen);
  const handleBulkCreateSelectedStep = () => setIsBulkCreateStep1(!isBulkCreateStep1);

  const [form] = AntdForm.useForm();
  const [bulkCreateForm] = AntdForm.useForm();

  const handleOnSearch = (value: string) => {
    setCurrentPage(1); //avoiding a bug
    setSearchTerm(value.toLowerCase());
  };

  const applyFilters = (data: IResponseData[]) => {
    return data?.filter((item: IResponseData) => {
      const attributes = Array.isArray(item.attributes) ? item.attributes[0] : item.attributes;
      const matchesSearch = attributes.name.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const filteredData = data ? applyFilters(data?.data as unknown as IResponseData[]) : [];
  const paginatedData = filteredData?.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleOnDownloadReport = async () => {
    try {
      const response = await downloadReport().unwrap(); // .unwrap() extracts the actual response
      const blob = new Blob([response], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }); // Adjust the type based on your file type
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const today = dayjs().format(DATEFORMAT);
      const fileNameParts = [
        "Academic Holidays ",
        selectedCalendarYear ? `- ${selectedCalendarYear}` : "",
        selectedEducationalUnit
          ? ` - ${getLabelFromUid(educationalUnitData!.data.educational_unit_list, selectedEducationalUnit)}`
          : "",
        " - Report ",
        ` - ${today}`,
      ];

      a.download = `${fileNameParts.join("")}.xlsx`;
      // Specify the file name and extension
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading the report:", error);
    }
  };

  const handleTableChange = (pagination: { current: number; pageSize: number }) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
    // setFilters(newFilters);
  };

  const handleOnCancel = () => {
    toggleModal();
    form.resetFields();
  };

  const transformFormDataForApi = (values: ICreateModalValues) => {
    const { name, date, edu_unit_uid, year } = values;
    const payload = {
      edu_unit_uid: edu_unit_uid,
      name,
      calender_year: year,
      date: dayjs(date).format("ddd, DD MMM YYYY"),
    };
    return {
      academic_holidays: payload,
    };
  };

  const handleOnCreateSubmit = async (values: ICreateModalValues) => {
    const payload = transformFormDataForApi(values);
    const response = await createAcademicHoliday(payload);
    if (response?.data?.success) {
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

  const handleEducationalUnit = (value: string) => {
    setSelectedEducationalUnit(value);
  };

  const handleEstablishmentYearChange = (value: string) => {
    setSelectedCalendarYear(value);
  };

  const handleOnImportSubmit = async () => {
    if (formData) {
      const response = await importBulkEmployeesMutation({
        formDataObj: formData,
        edu_unit_uid: bulkEducationalUnit,
        calender_year: bulkYear,
      });
      if (response?.data?.success) {
        setIsBulkCreateStep1(true);
        bulkCreateForm.resetFields();
        toggleBulkCreateModal();
        setBulkEmployeeResponse(null);
      }
    }
  };

  const handleBulkCreateCancel = () => {
    toggleBulkCreateModal();
    handleEducationalUnitChange(null);
    setBulkEducationalUnit(null);
    setBulkYear(null);
    setIsBulkCreateStep1(true);
    setBulkEmployeeResponse(null);
    bulkCreateForm.resetFields();
  };

  const handleOnDownload = async () => {
    await bulkCreateForm.validateFields(["edu_unit_uid", "calendar_year"]);
    // const edu_unit = educationalUnit ? `edu_unit=${educationalUnit}` : "";
    const response = await triggerDownload().unwrap();
    // Create a Blob URL and download the file
    const url = window.URL.createObjectURL(new Blob([response]));
    const link = document.createElement("a");
    link.href = url;
    const today = dayjs().format("DD-MM-YYYY");
    const fileNameParts = [
      "Academic Holidays ",
      bulkYear ? `- ${bulkYear}` : "",
      bulkEducationalUnit
        ? ` - ${getLabelFromUid(educationalUnitData!.data.educational_unit_list, bulkEducationalUnit)}`
        : "",
      " - Report ",
      ` - ${today}`,
      ".xlsx",
    ];
    link.setAttribute("download", fileNameParts.join(""));
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleUpload = async (info: UploadChangeParam<UploadFile<File>>) => {
    const file = info.fileList[0]?.originFileObj;
    if (file) {
      setIsBulkCreateStep1(false);
      const formDataObj = new FormData();
      formDataObj?.append("file", file);
      setFormData(formDataObj);
      const response: { data?: IBulkUploadResponse | void; error?: unknown } = await uploadFileMutation({
        formDataObj: formDataObj,
        edu_unit_uid: bulkEducationalUnit,
        calender_year: bulkYear,
      });
      if (response?.data?.success) {
        setBulkEmployeeResponse(response?.data);
      }
    }
  };

  const handleEducationalUnitChange = (value: string | null) => {
    setBulkEducationalUnit(value);
  };

  const handleBulkYearChange = (value: string | null) => {
    setBulkYear(value);
  };

  useEffect(() => {
    setIsImportButtonDisabled(getImportButtonDisabled(bulkCreateForm, orgType));
  }, [bulkCreateForm, bulkEducationalUnit, bulkYear]);

  useEffect(() => {
    const queryKeys = Object.keys(queries);
    if (queryKeys.length > 0) {
      const organisationQuery = queryKeys.find((key) => key.startsWith("fetchOrganisationDetails"));
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const value: any = queries[organisationQuery as string];
      if (value?.status === "fulfilled") {
        const startYear = value.data?.data?.attributes?.starting_academic_year?.slice(0, 4);
        if (startYear) {
          const calendarYearOptions = getCalendarYearOptions(startYear);
          setEstablishmentYearsOptions(calendarYearOptions);
          if (calendarYearOptions?.length) {
            setSelectedCalendarYear(calendarYearOptions[0].value);
          }
        } else {
          setIsEstablishmentYearNull(true);
          store.dispatch(setNotification({ type: ERROR, message: translator("academicHolidays.notAvailable") }));
        }
      }
    }
  }, [queries]);

  useEffect(() => {
    setDateRange(getMinMaxDateRangeBasedOnYear(calendarYear));
  }, [calendarYear]);

  useEffect(() => {
    if (educationalUnitData) setSelectedEducationalUnit(educationalUnitData.data.educational_unit_list[0].value);
  }, [educationalUnitData]);

  return (
    <AcademicHolidaysComponent
      form={form}
      handleOnSearch={handleOnSearch}
      data={paginatedData}
      isLoading={isLoading}
      handleOnDownloadReport={handleOnDownloadReport}
      toggleModal={toggleModal}
      toggleBulkCreateModal={toggleBulkCreateModal}
      totalRecords={filteredData?.length}
      pageSize={pageSize}
      setCurrentPage={setCurrentPage}
      setPageSize={setPageSize}
      handleTableChange={handleTableChange}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      handleFormSubmit={handleOnCreateSubmit}
      educationalUnitData={educationalUnitData?.data?.educational_unit_list}
      selectEducationalUnit={orgType}
      handleEducationalUnit={handleEducationalUnit}
      selectedEducationalUnit={selectedEducationalUnit}
      establishmentYearsOptions={establishmentYearsOptions}
      selectedCalendarYear={selectedCalendarYear}
      handleEstablishmentYearChange={handleEstablishmentYearChange}
      setCalendarYear={setCalendarYear}
      dateRange={dateRange}
      isBulkCreateModalOpen={isBulkCreateModalOpen}
      handleOnImportSubmit={handleOnImportSubmit}
      bulkEmployeeResponse={bulkEmployeeResponse}
      handleBulkCreateCancel={handleBulkCreateCancel}
      isBulkCreateStep1={isBulkCreateStep1}
      orgType={orgType}
      handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
      handleOnDownload={handleOnDownload}
      handleFileUpload={handleUpload}
      handleEducationalUnitChange={handleEducationalUnitChange}
      bulkCreateForm={bulkCreateForm}
      handleBulkYearChange={handleBulkYearChange}
      tableColumns={academicHolidaysBukColumns}
      bulkTableColumns={tableColumns}
      isImportBtnDisabled={isImportButtonDisabled}
      isEstablishmentYearNull={isEstablishmentYearNull}
    />
  );
};

export default AcademicHolidaysContainer;
