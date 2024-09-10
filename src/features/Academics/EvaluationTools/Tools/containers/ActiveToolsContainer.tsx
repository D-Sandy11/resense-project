import React, { useState } from "react";

import ActiveToolsComponent from "../components/ActiveToolsComponent";

import {
  IActiveToolsContainer,
  IToolAttributes,
  IToolResponse,
} from "@/features/Academics/EvaluationTools/Tools/Tools";

const ActiveToolsContainer: React.FC<IActiveToolsContainer> = ({
  data,
  title,
  chooseMethodValues,
  handleFormSubmit,
  isModalOpen,
  toggleModalOpen,
  handleOnCancel,
  selectedEduLevel,
  selectedEduLevelLabel,
  form,
  isLoading,
  transformToolData,
}) => {
  // Pagination States
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // Search state
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Filter State
  const [filters, setFilters] = useState<Record<string, string[]>>({});

  const handleTableChange = (
    pagination: { current?: number; pageSize?: number },
    newFilters: Record<string, string[]>,
  ) => {
    if (pagination.current) {
      setCurrentPage(pagination.current);
    }
    if (pagination.pageSize) {
      setPageSize(pagination.pageSize);
    }
    setFilters(newFilters);
  };

  const applyFilters = (data: IToolResponse[]) => {
    return data.filter((item: IToolResponse) => {
      const matchesSearch = item.attributes.tool_name.toLowerCase().includes(searchTerm);
      const matchesFilters = Object.keys(filters).every((key) => {
        if (!filters[key] || filters[key].length === 0) return true;
        const value = item.attributes[key as keyof IToolAttributes];
        return filters[key].includes(String(value));
      });
      return matchesSearch && matchesFilters;
    });
  };

  const filteredData = data?.data ? applyFilters(data.data) : [];

  // Paginate Filtered Data
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const totalFiltered = filteredData.length;

  // Handle search input change
  const handleOnSearch = (value: string) => {
    setSearchTerm(value.toLowerCase());
  };

  return (
    <ActiveToolsComponent
      data={paginatedData}
      title={title}
      chooseMethodValues={chooseMethodValues}
      isLoading={isLoading}
      form={form}
      isModalOpen={isModalOpen}
      toggleModalOpen={toggleModalOpen}
      handleOnCancel={handleOnCancel}
      handleFormSubmit={handleFormSubmit}
      selectedEduLevel={selectedEduLevel}
      selectedEduLevelLabel={selectedEduLevelLabel}
      length={totalFiltered}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      pageSize={pageSize}
      setPageSize={setPageSize}
      handleTableChange={handleTableChange}
      handleOnSearch={handleOnSearch}
      transformToolData={transformToolData}
    />
  );
};

export default ActiveToolsContainer;
