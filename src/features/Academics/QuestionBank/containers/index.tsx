import React from "react";

import { useEffect, useState } from "react";
import {
  useCreateQuestionBankMutation,
  useFetchQuestionBankDropdownListQuery,
  useFetchQuestionBankListQuery,
} from "../api";
import QuestionBankComponent from "../components";
import {
  IDropdownValues,
  IFilterValues,
  IQuestionBankApiCreateResponse,
  IQuestionBankMutationResponse,
} from "../QuestionBank";
import { filterData, questionBankColumns } from "../utils";
import { AntdForm, AntdFormProps } from "@/core/AntdWrappers";
import DifficultyLevelContainer from "../DifficultyLevel/containers";

const QuestionBank = () => {
  const [options, setOptions] = useState({});
  const [answer, setAnswer] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [questionType, setQuestionType] = useState("");
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  const [isStep1, setIsStep1] = useState(true);
  const handleSelectedStep = () => setIsStep1(!isStep1);

  const [showDifficultyLevel, setShowDifficultyLevel] = useState(false);

  // Search Filter
  const [searchValue, setSearchValue] = useState<string>("");
  const handleOnSearch = (value: string) => {
    setSearchValue(value);
  };

  // Pagination States
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // state to manage the selected rows
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // state to manage the filter values
  const [filterValues, setFilterValues] = useState<IFilterValues[]>([]);
  const [filterString, setFilterString] = useState<string>("");

  const [form] = AntdForm.useForm();

  const { data: questionBankDropdownList } = useFetchQuestionBankDropdownListQuery();

  const [createQuestionBankMutation] = useCreateQuestionBankMutation();

  const { data: questionBankList, isLoading } = useFetchQuestionBankListQuery({
    searchValue,
    currentPage,
    pageSize,
    filterString,
  });

  const getOptionsByType = (type: string) => {
    switch (type) {
      case "multiple_choice":
      case "multiple_response":
        return { a: "", b: "", c: "", d: "" };
      case "true_false":
        return { a: "", b: "" };
      case "essay":
        return { a: "" };
      default:
        return {};
    }
  };

  useEffect(() => {
    setOptions(getOptionsByType(questionType));
  }, [questionType]);

  const handleOnSubmitForm: AntdFormProps<IQuestionBankApiCreateResponse>["onFinish"] = async (values) => {
    console.log(values);
    form.validateFields();

    const response: IQuestionBankMutationResponse = await createQuestionBankMutation({
      question_bank: {
        difficulty_level_uid: values.difficulty_level_uid,
        question_type: questionType,
        correct_answer: answer,
        options: options,
        question: values.question,
      },
    });
    const { data } = response;
    if (data?.success) {
      toggleModal();
      setIsStep1(true);
      form.resetFields();
    }
  };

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
    // sorter: { field: string[]; order: string },
  ) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);

    // Iterate over all filter entries and call handleOnApply for each valid filter
    Object.entries(filters).forEach(([key, value]) => {
      handleOnApply(value, key);
    });
  };

  // function to handle the selected rows
  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  // function to handle the filtered columns for the table
  const filteredColumns = questionBankColumns().map((col) => {
    const filterInfo: { key: string; title: string; items?: string } | undefined = filterData().find(
      (filter) => filter.key === col.key,
    );

    return {
      ...col,
      filters:
        filterInfo?.items &&
        questionBankDropdownList?.data?.[filterInfo?.items]?.map((item: IDropdownValues) => ({
          text: item.label,
          value: item.value,
        })),
    };
    return col;
  });

  useEffect(() => {
    const filterString = filterValues?.reduce((acc, { column, value }) => {
      const columnFilters = value?.map((val) => `filter[${column}][]=${val}`).join("&");
      return acc ? `${acc}&${columnFilters}` : columnFilters;
    }, "");

    setFilterString(filterString);
  }, [filterValues, filteredColumns]);

  const handleOnCancel = () => {
    toggleModal();
    setIsStep1(true);
    form.resetFields();
  };
  const handleSelectChange = () => {
    handleSelectedStep();
  };

  const onDropdownChange = (value: string) => {
    setQuestionType(value);
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedKey = e.target.value;
    setAnswer([selectedKey]);
  };

  const handleCheckBoxChange = (selectedKey: string[]) => {
    setAnswer(selectedKey);
  };

  const handleAddOptions = () => {
    const keys = Object.keys(options);
    const lastKey = keys[keys.length - 1];
    const nextKey = String.fromCharCode(lastKey.charCodeAt(0) + 1);
    const updatedOptions = { ...options, [nextKey]: "" };
    setOptions(updatedOptions);
  };

  const handleOptionChange = (key: string, value: string) => {
    const updatedOptions = { ...options, [key]: value };
    setOptions(updatedOptions);
  };

  const OpenDifficultyModel = () => {
    toggleModal();
    setShowDifficultyLevel(true);
  };

  return (
    <>
      {showDifficultyLevel ? (
        <DifficultyLevelContainer />
      ) : (
        <QuestionBankComponent
          isModalOpen={isModalOpen}
          handleCreateClick={toggleModal}
          handleOnCancel={handleOnCancel}
          isStep1={isStep1}
          questionBankList={questionBankList?.data || []}
          questionBankDropdownList={questionBankDropdownList?.data}
          questionBankCount={questionBankList?.count ?? 0}
          onDropdownChange={onDropdownChange}
          handleOnSubmitForm={handleOnSubmitForm}
          isLoading={isLoading}
          handleOnSearch={handleOnSearch}
          handleTableChange={handleTableChange}
          selectedRowKeys={selectedRowKeys}
          onSelectChange={onSelectChange}
          filteredColumns={filteredColumns}
          setCurrentPage={setCurrentPage}
          pageSize={pageSize}
          setPageSize={setPageSize}
          form={form}
          options={options}
          handleRadioChange={handleRadioChange}
          questionType={questionType}
          handleCheckBoxChange={handleCheckBoxChange}
          handleAddOptions={handleAddOptions}
          handleOptionChange={handleOptionChange}
          handleSelectChange={handleSelectChange}
          OpenDifficultyModel={OpenDifficultyModel}
        />
      )}
    </>
  );
};
export default QuestionBank;
