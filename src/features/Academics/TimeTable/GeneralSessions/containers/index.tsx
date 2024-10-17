import React, { useState } from "react";
import GeneralSessionsComponent from "../components";
import { data } from "../utils";

const GeneralSessionsContainer = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const filteredData = data?.data ? applyFilters(data.data) : [];

  // Paginate Filtered Data
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  console.log(paginatedData);

  const totalFiltered = filteredData.length;

  // Handle search input change
  const handleOnSearch = (value: string) => {
    setSearchTerm(value.toLowerCase());
  };

  return <GeneralSessionsComponent handleOnSearch={handleOnSearch} data={paginatedData} isModalOpen={isModalOpen} />;
};

export default GeneralSessionsContainer;
