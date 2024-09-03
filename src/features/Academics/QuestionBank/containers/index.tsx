import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import QuestionBankComponent from "@/features/Academics/QuestionBank/components/index.tsx";
import DifficultyLevelContainer from "@/features/Academics/QuestionBank/DifficultyLevel/containers/index.tsx";

import { AntdForm, AntdFormProps } from "@/core/AntdWrappers";
import {
  useCreateQuestionBankMutation,
  useFetchQuestionBankDropdownListQuery,
  useFetchQuestionBankListQuery,
  useFetchQuestionTypeQuery,
} from "@/features/Academics/QuestionBank/api.ts";

import { filterData, getOptionsByType, questionBankColumns } from "@/features/Academics/QuestionBank/utils.tsx";

import { DIFFICULTY_LEVEL_ROUTE, QUESTION_TYPE } from "@/features/Academics/QuestionBank/constant.ts";
import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";
import {
  IDropdownValues,
  IFilterValues,
  IQuestionBankApiCreateResponse,
  IQuestionBankApiRequestData,
  IQuestionBankApiResponseData,
  IQuestionBankMutationResponse,
  ISubQuestion,
} from "@/features/Academics/QuestionBank/QuestionBank";
import { mapValuesWithLabels } from "@/utils/mapKeyWithLabels";

const { DIFFICULTY_LEVEL } = ACADEMICS_ROUTES;
const { COMPREHENSION } = QUESTION_TYPE;

const QuestionBank = () => {
  const [form] = AntdForm.useForm();
  const [comprehensive_question_form] = AntdForm.useForm();

  const navigate = useNavigate();
  const location = useLocation();
  const currentPath: string = location.pathname.split("/").pop() ?? "";

  const [options, setOptions] = useState({});
  const [answer, setAnswer] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [questionType, setQuestionType] = useState<string>("");
  const toggleModal = () => setIsModalOpen(!isModalOpen);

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

  const [modifiedQuestionBank, setModifiedQuestionBank] = useState<IQuestionBankApiResponseData[]>([]);

  const [subQuestionType, setSubQuestionType] = useState<string>("");
  const [subOptions, setSubOptions] = useState({});

  const [isSubModalOpen, seIsSubModalOpen] = useState(false);
  const toggleSubModal = () => seIsSubModalOpen(!isSubModalOpen);

  const { data: questionBankDropdownList } = useFetchQuestionBankDropdownListQuery();

  const [createQuestionBankMutation] = useCreateQuestionBankMutation();

  const { data: questionBankList, isLoading } = useFetchQuestionBankListQuery({
    searchValue,
    currentPage,
    pageSize,
    filterString,
  });

  const { data: listData } = useFetchQuestionTypeQuery({ value: ["question_types"] });

  const questionTypeOptions = listData?.data?.question_types;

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
    const filterString = filterValues?.reduce((acc, { column, value }) => {
      const columnFilters = value?.map((val) => `filter[${column}][]=${val}`).join("&");
      return acc ? `${acc}&${columnFilters}` : columnFilters;
    }, "");

    setFilterString(filterString);
  }, [filterValues, filteredColumns]);

  useEffect(() => {
    setSubOptions(getOptionsByType(subQuestionType));
  }, [subQuestionType]);

  const handleSetOptions = (questionType: string) => {
    setOptions(getOptionsByType(questionType));
  };

  const handleOnSubmitForm: AntdFormProps<IQuestionBankApiCreateResponse>["onFinish"] = async (values) => {
    const payload: IQuestionBankApiRequestData =
      questionType === COMPREHENSION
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
      questionType === COMPREHENSION ? comprehensive_question_form.resetFields : form.resetFields();
      setSubQuestions([]);
      setOptions({});
    }
  };

  const handleOnCancel = () => {
    toggleModal();
    questionType === COMPREHENSION ? comprehensive_question_form.resetFields : form.resetFields();
  };

  const handleOnCancelSubModal = () => {
    toggleSubModal();
  };

  const handleSubModalSubmit = (subQuestionData: ISubQuestion) => {
    const updatedSubQuestionData = { ...subQuestionData };
    if (editingIndex !== null) {
      const updatedSubQuestions = [...subQuestions];
      updatedSubQuestions[editingIndex] = updatedSubQuestionData;
      setSubQuestions(updatedSubQuestions);
    } else {
      setSubQuestions((prevSubQuestions) => [...prevSubQuestions, updatedSubQuestionData]);
    }
    handleOnCancelSubModal();
  };

  const handleSubQuestionType = (value: string) => {
    setSubQuestionType(value);
  };

  const handleDeleteSubQuestion = (indexToDelete: number) => {
    const updatedSubQuestions = subQuestions.filter((_, index) => index !== indexToDelete);
    setSubQuestions(updatedSubQuestions);
  };

  const handleButtonClick = () => {
    navigate(DIFFICULTY_LEVEL);
  };

  const handleRemoveOption = (key: string) => {
    const updatedOptions: Record<string, string> = { ...options };
    delete updatedOptions[key];
    setOptions(updatedOptions);
  };

  useEffect(() => {
    const modifiedFacultyListData = questionBankList?.data.map((data: IQuestionBankApiResponseData) => {
      // Since `question_type` is a string, we don't need to map over it. Directly use the string.
      const questionTypeLabel = data?.attributes?.question_type
        ? mapValuesWithLabels([data.attributes.question_type], questionTypeOptions)[0]
        : undefined; // Fetch the label for question_type

      return {
        ...data,
        attributes: {
          ...data.attributes,
          question_type: questionTypeLabel, // Update the `question_type` with its label
        },
      };
    });

    setModifiedQuestionBank(modifiedFacultyListData || []);
  }, [questionTypeOptions, questionBankList]);

  useEffect(() => {
    setOptions(getOptionsByType(questionType));
  }, [questionType]);

  return (
    <>
      {currentPath === DIFFICULTY_LEVEL_ROUTE ? (
        <DifficultyLevelContainer />
      ) : (
        <QuestionBankComponent
          isModalOpen={isModalOpen}
          handleCreateClick={toggleModal}
          handleOnCancel={handleOnCancel}
          questionBankList={modifiedQuestionBank}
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
          handleRemoveOption={handleRemoveOption}
          handleSetOptions={handleSetOptions}
        />
      )}
    </>
  );
};
export default QuestionBank;
