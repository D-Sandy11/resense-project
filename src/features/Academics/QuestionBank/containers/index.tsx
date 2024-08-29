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
  IQuestionBankApiRequestData,
  IQuestionBankMutationResponse,
  ISubQuestion,
} from "../QuestionBank";
import { filterData, getOptionsByType, questionBankColumns } from "../utils";
import { AntdForm, AntdFormProps } from "@/core/AntdWrappers";
import DifficultyLevelContainer from "../DifficultyLevel/containers";
import { useLocation, useNavigate } from "react-router-dom";
import { DIFFICULTY_LEVEL_ROUTE } from "../constant";
import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";

const QuestionBank = () => {
  const { DIFFICULTY_LEVEL } = ACADEMICS_ROUTES;

  const navigate = useNavigate();
  const location = useLocation();
  const currentPath: string = location.pathname.split("/").pop() ?? "";

  const [options, setOptions] = useState({});
  const [answer, setAnswer] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [questionType, setQuestionType] = useState<string>("");
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  const [isStep1, setIsStep1] = useState(true);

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

  const [subQuestions, setSubQuestions] = useState<ISubQuestion[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const [subQuestionType, setSubQuestionType] = useState<string>("");
  const [subOptions, setSubOptions] = useState({});

  const [isSubModalOpen, seIsSubModalOpen] = useState(false);
  const toggleSubModal = () => seIsSubModalOpen(!isSubModalOpen);

  const [form] = AntdForm.useForm();
  const [comprehensive_question_form] = AntdForm.useForm();

  const { data: questionBankDropdownList } = useFetchQuestionBankDropdownListQuery();

  const [createQuestionBankMutation] = useCreateQuestionBankMutation();

  const { data: questionBankList, isLoading } = useFetchQuestionBankListQuery({
    searchValue,
    currentPage,
    pageSize,
    filterString,
  });

  const handleSelectedStep = () => setIsStep1(!isStep1);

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

  const handleCheckBoxChange = (selectedKey: string) => {
    setAnswer((prevAnswers) => {
      // Check if the selected key is already in the list
      if (prevAnswers.includes(selectedKey)) {
        // Remove the key if it already exists (uncheck)
        return prevAnswers.filter((key) => key !== selectedKey);
      } else {
        // Append the key if it does not exist (check)
        return [...prevAnswers, selectedKey];
      }
    });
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

  const handleAddSubQuestion = () => {
    setEditingIndex(null);
    toggleSubModal();
  };

  const handleEditSubQuestion = (index: number) => {
    setEditingIndex(index);
    setQuestionType(subQuestions[index].question_type ?? "");
    toggleSubModal();
  };

  useEffect(() => {
    setOptions(getOptionsByType(questionType));
  }, [questionType]);

  useEffect(() => {
    const filterString = filterValues?.reduce((acc, { column, value }) => {
      const columnFilters = value?.map((val) => `filter[${column}][]=${val}`).join("&");
      return acc ? `${acc}&${columnFilters}` : columnFilters;
    }, "");

    setFilterString(filterString);
  }, [filterValues, filteredColumns]);

  useEffect(() => {
    setSubOptions(getOptionsByType(subQuestionType));
  }, [subQuestionType]);

  const handleOnSubmitForm: AntdFormProps<IQuestionBankApiCreateResponse>["onFinish"] = async (values) => {
    const payload: IQuestionBankApiRequestData =
      questionType === "comprehension"
        ? {
            question_bank: {
              question_type: questionType,
              question: values.question,
              sub_questions: subQuestions.map((subQuestion) => ({
                question_type: subQuestion.question_type,
                question: subQuestion.question,
                difficulty_level_uid: subQuestion.difficulty_level_uid,
                options: subQuestion.options,
                correct_answer: subQuestion.correct_answer,
              })),
            },
          }
        : {
            question_bank: {
              difficulty_level_uid: values.difficulty_level_uid,
              question_type: questionType,
              correct_answer: answer,
              options: options,
              question: values.question,
            },
          };

    const response: IQuestionBankMutationResponse = await createQuestionBankMutation(payload);
    const { data } = response;

    if (data?.success) {
      toggleModal();
      setIsStep1(true);
      questionType === "comprehension" ? comprehensive_question_form.resetFields : form.resetFields();
      setSubQuestions([]);
    }
  };

  const handleOnCancel = () => {
    toggleModal();
    setIsStep1(true);
    questionType === "comprehension" ? comprehensive_question_form.resetFields : form.resetFields();
  };

  const handleOnCancelSubModal = () => {
    toggleSubModal();
  };

  const handleSubModalSubmit = (subQuestionData: IQuestionBankApiCreateResponse) => {
    // Add the subQuestionType to the subQuestionData
    const updatedSubQuestionData = {
      ...subQuestionData,
      question_type: subQuestionType, // Ensure the question_type is correctly set
    };

    if (editingIndex !== null) {
      // If editing, replace the existing sub-question with the new data
      const updatedSubQuestions = [...subQuestions];
      updatedSubQuestions[editingIndex] = updatedSubQuestionData;
      setSubQuestions(updatedSubQuestions);
    } else {
      // If adding a new sub-question, append it to the array
      setSubQuestions([...subQuestions, updatedSubQuestionData]);
    }
    handleOnCancelSubModal(); // Close the sub-modal after adding/editing
  };

  const handleSubQuestionType = (value: string) => {
    setSubQuestionType(value);
  };

  const handleDeleteSubQuestion = (indexToDelete: number) => {
    const updatedSubQuestions = subQuestions.filter((_, index) => index !== indexToDelete);
    setSubQuestions(updatedSubQuestions);
  };

  const handleButtonClick = () => {
    navigate(DIFFICULTY_LEVEL); // Replace with your desired route
  };

  return (
    <>
      {currentPath === DIFFICULTY_LEVEL_ROUTE ? (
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
          handleOnCancelSubModal={handleOnCancelSubModal}
          toggleSubModal={toggleSubModal}
          isSubModalOpen={isSubModalOpen}
          handleAddSubQuestion={handleAddSubQuestion}
          handleEditSubQuestion={handleEditSubQuestion}
          handleSubModalSubmit={handleSubModalSubmit}
          subQuestions={subQuestions}
          editingIndex={editingIndex}
          comprehensive_question_form={comprehensive_question_form}
          handleSubQuestionType={handleSubQuestionType}
          subQuestionType={subQuestionType}
          subOptions={subOptions}
          handleDeleteSubQuestion={handleDeleteSubQuestion}
          handleButtonClick={handleButtonClick}
        />
      )}
    </>
  );
};
export default QuestionBank;
