import React, { useState } from "react";
import CastesComponent from "@/features/Employees/EmployeesSettings/Masters/Castes/component/index";
import { AntdForm } from "@/core/AntdWrappers";
import {
  ICasteResponse,
  ICastesPayload,
  IErrorResponse,
} from "@/features/Employees/EmployeesSettings/Masters/Castes/Castes";
import {
  useCreateCastesMutation,
  useFetchCastesQuery,
} from "@/features/Employees/EmployeesSettings/Masters/Castes/api";
import { useFetchReligionsQuery } from "../../Religions/api";

const CastesContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // Search state
  const [searchTerm, setSearchTerm] = useState<string>("");

  // table change
  const handleTableChange = (pagination: { current?: number; pageSize?: number }) => {
    if (pagination.current) {
      setCurrentPage(pagination.current);
    }
    if (pagination.pageSize) {
      setPageSize(pagination.pageSize);
    }
  };

  // apply search
  const applySearch = (castesData: ICasteResponse[]) => {
    return castesData.filter((item: ICasteResponse) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const [createCastes] = useCreateCastesMutation();
  const { data } = useFetchCastesQuery();
  const { data: religionsData } = useFetchReligionsQuery();

  const religionsValueLabelData = religionsData?.data?.map((religion) => {
    return { value: religion.attributes.uid, label: religion.attributes.name };
  });

  const castesData = data?.data;

  const filteredData = castesData ? applySearch(castesData) : [];

  // Paginate Filtered Data
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const totalFiltered = filteredData.length;

  // Handle search input change
  const handleOnSearch = (value: string) => {
    setSearchTerm(value.toLowerCase());
    setCurrentPage(1);
  };

  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
  };

  const handleFormSubmit = async (values: ICastesPayload) => {
    console.log("Submitted values:", values);
    const response = await createCastes(values);

    if (response?.data?.success) {
      toggleModalOpen();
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

  return (
    <CastesComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      handleFormSubmit={handleFormSubmit}
      religionsValueLabelData={religionsValueLabelData}
      castesData={paginatedData || []}
      length={totalFiltered}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      pageSize={pageSize}
      setPageSize={setPageSize}
      handleTableChange={handleTableChange}
      handleOnSearch={handleOnSearch}
    />
  );
};

export default CastesContainer;
