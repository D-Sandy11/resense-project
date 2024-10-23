import { useEffect, useState } from "react";
import GeneralSessionsComponent from "../components";
import { generateUID } from "../utils";
import { AntdForm } from "@/core/AntdWrappers";
import { NAME } from "../constants";
import { IFormValues, IToolAttributes } from "../GeneralSession";
import { useCreateGeneralSessionMutation, useDownloadReportMutation, useGetSessionsQuery } from "../api";
import { IErrorResponse } from "@/features/Settings/settings";

const GeneralSessionsContainer = () => {
  const { data, isLoading } = useGetSessionsQuery();
  const [createGeneralSession] = useCreateGeneralSessionMutation();
  const [downloadReport] = useDownloadReportMutation();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Search state
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [qualificationList, setQualificationList] = useState([{ uid: generateUID(), title: "" }]);

  // Filter State
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [form] = AntdForm.useForm();

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const handleTableChange = (
    pagination: { current: number; pageSize: number },
    newFilters: Record<string, string[]>,
  ) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
    setFilters(newFilters);
  };

  const applyFilters = (data: any) => {
    return data.filter((item: any) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      const matchesFilters = Object.keys(filters).every((key) => {
        if (!filters[key] || filters[key].length === 0) return true;
        const value = item.attributes[key as keyof IToolAttributes];
        return filters[key].includes(String(value));
      });
      return matchesSearch && matchesFilters;
    });
  };

  const filteredData = data ? applyFilters(data.data) : [];

  // Paginate Filtered Data
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Handle search input change
  const handleOnSearch = (value: string) => {
    setCurrentPage(1); //avoiding a bug
    setSearchTerm(value.toLowerCase());
  };

  const handleAddQualification = () => {
    const newQualification = { uid: generateUID(), title: "" }; // Generate UID using Date.now()
    setQualificationList((prevList) => [...prevList, newQualification]);
  };

  const handleOnCancel = () => {
    toggleModal();
    form.resetFields();
    setQualificationList([{ uid: generateUID(), title: "" }]);
  };

  const transformFormDataForApi = (formValues: IFormValues) => {
    return {
      general_sessions: formValues, // Assign the array of title objects
    };
  };

  const handleOnCreateSubmit = async (values: IFormValues) => {
    const payload = transformFormDataForApi(values);

    const response = await createGeneralSession(payload);
    if (response?.data?.success) {
      toggleModal();
      form.resetFields();
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: NAME,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  // Edit qualification by uid
  const handleEditQualification = (uid: string, updatedFields: { title?: string }) => {
    setQualificationList((prevList) =>
      prevList.map((qualification) =>
        qualification.uid === uid ? { ...qualification, ...updatedFields } : qualification,
      ),
    );
  };

  // Remove qualification by uid
  const handleRemoveQualification = (uid: string) => {
    setQualificationList((prevList) => prevList.filter((qualification) => qualification.uid !== uid));
  };

  // need to change the approach
  const handleOnDownload = async () => {
    try {
      // Call the mutation to download the report
      const response = await downloadReport().unwrap(); // .unwrap() extracts the actual response

      // If the response is a blob, process it for download
      const blob = new Blob([response], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }); // Adjust the type based on your file type

      // Create a URL for the blob object
      const url = window.URL.createObjectURL(blob);

      // Create a temporary <a> element to trigger the download
      const a = document.createElement("a");
      a.href = url;

      // You can dynamically set the file name, or it can come from the backend as well
      a.download = "report.xlsx"; // Specify the file name and extension

      // Append the <a> element to the body (necessary for some browsers)
      document.body.appendChild(a);

      // Trigger the download by programmatically clicking the <a> element
      a.click();

      // Clean up by removing the <a> element and revoking the blob URL
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading the report:", error);
    }
  };

  return (
    <GeneralSessionsComponent
      form={form}
      data={paginatedData}
      handleOnSearch={handleOnSearch}
      toggleModal={toggleModal}
      isModalOpen={isModalOpen}
      handleOnDownload={handleOnDownload}
      setCurrentPage={setCurrentPage}
      setPageSize={setPageSize}
      handleTableChange={handleTableChange}
      handleFormSubmit={handleOnCreateSubmit}
      qualificationList={qualificationList}
      handleAddQualification={handleAddQualification}
      handleEditQualification={handleEditQualification}
      handleRemoveQualification={handleRemoveQualification}
      handleOnCancel={handleOnCancel}
      isLoading={isLoading}
      totalRecords={filteredData?.length}
      pageSize={pageSize}
    />
  );
};

export default GeneralSessionsContainer;
