import React, { useState } from "react";

import ActiveToolsComponent from "../components/ActiveToolsComponent";

import { IActiveToolsContainer, IToolResponse } from "@/features/Academics/EvaluationTools/Tools/Tools";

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
  length,
  form,
  isLoading,
  transformToolData,
}) => {
  // Pagination States
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // Search state
  const [searchTerm, setSearchTerm] = useState<string>("");

  const handleTableChange = () => {
    setCurrentPage(currentPage);
    setPageSize(pageSize);
  };

  // Handle search input change
  const handleOnSearch = (value: string) => {
    setSearchTerm(value.toLowerCase());
  };

  // Filter the data based on the search term
  const filteredData = data?.data?.filter((item: IToolResponse) =>
    item.attributes.tool_name.toLowerCase().includes(searchTerm),
  );

  return (
    <ActiveToolsComponent
      data={filteredData}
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
      length={length}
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
