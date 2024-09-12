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
import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";
import { mapValuesWithLabels } from "@/utils/mapKeyWithLabels";

import { DIFFICULTY_LEVEL_ROUTE, QUESTION_TYPE } from "@/features/Academics/QuestionBank/constant.ts";
import {
  IDropdownValues,
  IFilterValues,
  IQuestionBankApiCreateResponse,
  IQuestionBankApiRequestData,
  IQuestionBankApiResponseData,
  IQuestionBankMutationResponse,
  ISubQuestion,
} from "@/features/Academics/QuestionBank/QuestionBank";

const { DIFFICULTY_LEVEL } = ACADEMICS_ROUTES;
const { COMPREHENSION } = QUESTION_TYPE;

const QuestionBank = () => {
  const [form] = AntdForm.useForm();
  const [sub_question_form] = AntdForm.useForm();

  const navigate = useNavigate();
  const location = useLocation();
  const currentPath: string = location.pathname.split("/").pop() ?? "";

  const [options, setOptions] = useState({});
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

  const [modifiedQuestionBank, setModifiedQuestionBank] = useState<IQuestionBankApiResponseData[]>([]);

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

  const handleAddOptions = (isSubQuestion = false) => {
    const keys = Object.keys(options);
    const nextKey = (keys.length + 1).toString();
    const updatedOptions = { ...options, [nextKey]: "" };
    setOptions(updatedOptions);
    if (isSubQuestion) sub_question_form.setFieldsValue({ options: updatedOptions });
    else form.setFieldsValue({ options: updatedOptions });
  };

  const handleAddSubQuestion = () => {
    toggleSubModal();
  };

  useEffect(() => {
    const filterString = filterValues?.reduce((acc, { column, value }) => {
      const columnFilters = value?.map((val) => `filter[${column}][]=${val}`).join("&");
      return acc ? `${acc}&${columnFilters}` : columnFilters;
    }, "");

    setFilterString(filterString);
  }, [filterValues, filteredColumns]);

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
                correct_answer: Array.isArray(subQuestion.correct_answer)
                  ? subQuestion.correct_answer.flat().filter((item): item is string => typeof item === "string")
                  : subQuestion.correct_answer
                    ? [subQuestion.correct_answer]
                    : undefined,
              })),
            },
          }
        : {
            question_bank: {
              difficulty_level_uid: values.difficulty_level_uid,
              question_type: questionType,
              correct_answer: Array.isArray(values.correct_answer)
                ? values.correct_answer.flat().filter((item): item is string => typeof item === "string")
                : values.correct_answer
                  ? [values.correct_answer]
                  : undefined,
              options: values.options,
              question: values.question,
            },
          };

    const response: IQuestionBankMutationResponse = await createQuestionBankMutation(payload);
    const { data } = response;

    if (data?.success) {
      toggleModal();
      form.resetFields();
      setSubQuestions([]);
      setOptions({});
    }
  };

  const handleOnCancel = () => {
    toggleModal();
    setOptions("");
    setQuestionType("");
    form.resetFields();
  };

  const handleOnCancelSubModal = () => {
    sub_question_form.resetFields();
    toggleSubModal();
  };

  const handleSubModalSubmit = (
    subQuestionData: ISubQuestion,
    isSubQuestion = false,
    editingIndex: number | null = null,
  ) => {
    const previousQuestionType = editingIndex !== null ? subQuestions[editingIndex]?.question_type : "";

    // Ensure correct_answer is an array of strings or undefined
    const normalizedCorrectAnswer: string[] | undefined = subQuestionData.correct_answer
      ? Array.isArray(subQuestionData.correct_answer)
        ? subQuestionData.correct_answer.filter((answer): answer is string => answer !== undefined)
        : [subQuestionData.correct_answer]
      : undefined;

    const updatedSubQuestionData: ISubQuestion = {
      ...(editingIndex !== null ? subQuestions[editingIndex] : {}),
      ...subQuestionData,
      question_type: subQuestionData.question_type || previousQuestionType,
      correct_answer: normalizedCorrectAnswer, // Ensure correct_answer is always a string array or undefined
    };

    if (editingIndex !== null) {
      const updatedSubQuestions = [...subQuestions];
      updatedSubQuestions[editingIndex] = updatedSubQuestionData;
      setSubQuestions(updatedSubQuestions);
    } else {
      setSubQuestions((prevSubQuestions) => [...prevSubQuestions, updatedSubQuestionData]);
    }

    if (!isSubQuestion) handleOnCancelSubModal();
    sub_question_form.resetFields();
  };

  const handleDeleteSubQuestion = (indexToDelete: number) => {
    const updatedSubQuestions = subQuestions.filter((_, index) => index !== indexToDelete);
    setSubQuestions(updatedSubQuestions);
  };

  const handleButtonClick = () => {
    navigate(DIFFICULTY_LEVEL);
  };

  const handleRemoveOption = (key: string, isSubQuestion = false) => {
    const updatedOptions: Record<string, string> = { ...options };
    delete updatedOptions[key];
    const reorderedOptions: Record<string, string> = {};
    Object.values(updatedOptions).forEach((value, index) => {
      reorderedOptions[String(index + 1)] = value;
    });

    setOptions(reorderedOptions);
    if (isSubQuestion) sub_question_form.setFieldsValue({ options: reorderedOptions });
    else form.setFieldsValue({ options: reorderedOptions });
  };

  const handleOptionChange = (key: string, newValue: string) => {
    setOptions((prevOptions) => ({
      ...prevOptions,
      [key]: newValue,
    }));
  };

  useEffect(() => {
    const modifiedFacultyListData = questionBankList?.data.map((data: IQuestionBankApiResponseData) => {
      const questionTypeLabel = data?.attributes?.question_type
        ? mapValuesWithLabels([data.attributes.question_type], questionTypeOptions)[0]
        : undefined;

      return {
        ...data,
        attributes: {
          ...data.attributes,
          question_type: questionTypeLabel,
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
          questionType={questionType}
          handleAddOptions={handleAddOptions}
          handleOnCancelSubModal={handleOnCancelSubModal}
          isSubModalOpen={isSubModalOpen}
          handleAddSubQuestion={handleAddSubQuestion}
          handleSubModalSubmit={handleSubModalSubmit}
          subQuestions={subQuestions}
          sub_question_form={sub_question_form}
          handleDeleteSubQuestion={handleDeleteSubQuestion}
          handleButtonClick={handleButtonClick}
          handleRemoveOption={handleRemoveOption}
          handleSetOptions={handleSetOptions}
          handleOptionChange={handleOptionChange}
        />
      )}
    </>
  );
};
export default QuestionBank;
