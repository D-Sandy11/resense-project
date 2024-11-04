import { useAppSelector } from "@/redux/reduxHooks";
import AcademicHolidaysComponent from "../components";
import { RootState } from "@/redux/store";
import { useEffect, useState } from "react";
import { AntdForm } from "@/core/AntdWrappers";
import {
  useCreateHolidayMutation,
  useDownloadReportMutation,
  useGetHolidaysQuery,
  useSelectEducationaUnitListQuery,
} from "../api";
import { getCalendarYearOptions, getMinMaxDateRangeBasedOnYear } from "../utils";
import { IErrorResponse } from "@/features/Settings/settings";
import dayjs from "dayjs";
import { ICreateModalValues, IDateRange, IResponseData } from "../AcademicHolidays";
import { dateRangeConstants } from "../constants";

const AcademicHolidaysContainer = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const orgType = attributes.organisation_type;
  const { queries } = useAppSelector((state: RootState) => state.universitesInstituteApi);
  const [createAcademicHoliday] = useCreateHolidayMutation();
  const [downloadReport] = useDownloadReportMutation();

  const [establishmentYearsOptions, setEstablishmentYearsOptions] = useState<{ value: string; label: string }[]>([]);
  const [selectedCalendarYear, setSelectedCalendarYear] = useState("");
  const [calendarYear, setCalendarYear] = useState("");
  const [dateRange, setDateRange] = useState<IDateRange>(dateRangeConstants);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  const [selectedEducationalUnit, setSelectedEducationalUnit] = useState("");
  const { data: educationalUnitData } = useSelectEducationaUnitListQuery();
  const { data, isLoading } = useGetHolidaysQuery({
    calendar_year: selectedCalendarYear,
    edu_unit_uid: selectedEducationalUnit,
  });
  // Search state
  const [searchTerm, setSearchTerm] = useState<string>("");

  useEffect(() => {
    const queryKeys = Object.keys(queries);
    if (queryKeys.length > 0) {
      const organisationQuery = queryKeys.find((key) => key.startsWith("fetchOrganisationDetails"));
      const value = queries[organisationQuery as string];
      if (value?.status === "fulfilled") {
        const startYear = value.data?.data?.attributes?.establishment_year?.slice(0, 4);
        if (startYear) {
          setEstablishmentYearsOptions(getCalendarYearOptions(startYear));
        }
      }
    }
  }, [queries]);

  useEffect(() => {
    setDateRange(getMinMaxDateRangeBasedOnYear(calendarYear));
  }, [calendarYear]);

  const [form] = AntdForm.useForm();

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
      a.download = "academic_holidays_report.xlsx"; // Specify the file name and extension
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

  return (
    <AcademicHolidaysComponent
      form={form}
      handleOnSearch={handleOnSearch}
      data={paginatedData}
      isLoading={isLoading}
      handleOnDownloadReport={handleOnDownloadReport}
      toggleModal={toggleModal}
      toggleBulkCreateModal={() => {}}
      totalRecords={10}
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
    />
  );
};

export default AcademicHolidaysContainer;
