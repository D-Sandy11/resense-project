import React, { useState } from "react";
import CasteCategoriesComponent from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/component/index";
import { AntdForm } from "@/core/AntdWrappers";
import {
  ICasteCategoriesPayload,
  ICasteCategoryResponse,
  IErrorResponse,
} from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/CasteCategories";
import { useCreateCasteCategoriesMutation, useFetchCasteCategoriesQuery } from "../api";

const CasteCategoriesContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // Search state
  const [searchTerm, setSearchTerm] = useState<string>("");

  // table change function
  const handleTableChange = (pagination: { current?: number; pageSize?: number }) => {
    if (pagination.current) {
      setCurrentPage(pagination.current);
    }
    if (pagination.pageSize) {
      setPageSize(pagination.pageSize);
    }
  };

  const applySearch = (religionData: ICasteCategoryResponse[]) => {
    return religionData.filter((item: ICasteCategoryResponse) => {
      const matchesSearch = item.attributes.name.toLowerCase().includes(searchTerm);
      return matchesSearch;
    });
  };

  const [createCasteCategories] = useCreateCasteCategoriesMutation();
  const { data } = useFetchCasteCategoriesQuery();
  const casteCategoriesData = data?.data;

  const filteredData = casteCategoriesData ? applySearch(casteCategoriesData) : [];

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

  const handleFormSubmit = async (values: ICasteCategoriesPayload) => {
    const response = await createCasteCategories(values);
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
    <CasteCategoriesComponent
      form={form}
      toggleModalOpen={toggleModalOpen}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      // removeField={removeField}
      // addNewField={addNewField}
      handleFormSubmit={handleFormSubmit}
      casteCategoriesData={paginatedData || []}
      length={totalFiltered}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      pageSize={pageSize}
      setPageSize={setPageSize}
      handleTableChange={handleTableChange}
      handleOnSearch={handleOnSearch}
      // handleOnSearch={handleOnSearch}
    />
  );
};

export default CasteCategoriesContainer;
