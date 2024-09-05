import React, { useEffect, /*useState,*/ useCallback, useRef } from "react";

import ToolsComponent from "@/features/Academics/EvaluationTools/Tools/components";

import { AntdForm } from "@/core/AntdWrappers";

import {
  useAddToolMutation,
  useFetchDropdownDataQuery,
  useFetchEduLevelsQuery,
  useFetchToolListQuery,
} from "@/features/Academics/EvaluationTools/Tools/api";

import {
  IDropdownOption,
  IFetchToolsListResponse,
  IToolFormValues,
  IToolsCreateValues,
  IValueLabel,
} from "@/features/Academics/EvaluationTools/Tools/Tools";
import { IErrorResponse } from "@/features/Settings/settings";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { resetState, setSelectedEduLevel, setSelectedEduLevelLabel, toggleModalOpen } from "../slice";

const Tools: React.FC = () => {
  // State for controlling modal visibility
  const dispatch = useAppDispatch();

  const isModalOpen = useAppSelector((state: RootState) => state.tools.isModalOpen);
  const selectedEduLevel = useAppSelector((state: RootState) => state.tools.selectedEduLevel);
  const selectedEduLevelLabel = useAppSelector((state: RootState) => state.tools.selectedEduLevelLabel);

  // const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  // Toggle modal visibility
  const toggleModal = () => dispatch(toggleModalOpen());

  // const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  // Handle modal cancel action
  const handleOnCancel = () => {
    form.resetFields();
    dispatch(resetState());
    console.log(
      "MI kaye",
      useAppSelector((state: RootState) => state.tools.dependentTools),
    );

    // toggleModal();
  };

  // Fetching education levels
  const { data: allEduLevels, isFetching: isEduLevelsFetching } = useFetchEduLevelsQuery();

  // State to manage the selected education level
  // const [selectedEduLevel, setSelectedEduLevel] = useState<string>();
  // const [selectedEduLevelLabel, setSelectedEduLevelLabel] = useState<string>();

  // Fetching active tools based on the selected education level
  const { data: activeToolsList, isLoading: activeToolsIsLoading } = useFetchToolListQuery({
    edu_level: selectedEduLevel || "",
    is_active: true,
  });

  // Fetching inactive tools based on the selected education level
  const { data: inactiveToolsList, isLoading: inactiveToolsIsLoading } = useFetchToolListQuery({
    edu_level: selectedEduLevel || "",
    is_active: false,
  });

  const lengthOfActiveToolsList = inactiveToolsList?.data.length;
  const lengthOfInActiveToolsList = activeToolsList?.data.length;

  // Mutation for adding a new tool
  const [addTool] = useAddToolMutation();

  // Fetching dropdown data for tool form (e.g., choose method values)
  const { data: toolsDropdownData } = useFetchDropdownDataQuery({
    edu_level: selectedEduLevel || "",
    is_active: true,
  });

  // Ref to handle the initial fetch logic
  const initialFetchHandled = useRef(false);

  // Set initial selected education level when the data is available
  useEffect(() => {
    if (!isEduLevelsFetching && allEduLevels?.data.edu_levels_list.length && !initialFetchHandled.current) {
      const firstEduLevel = allEduLevels.data.edu_levels_list[0];

      // Dispatch to set the first education level in Redux
      dispatch(setSelectedEduLevel(firstEduLevel.value));
      dispatch(setSelectedEduLevelLabel(firstEduLevel.label));

      // Mark initial fetch as handled to avoid resetting
      initialFetchHandled.current = true;
    }
  }, [isEduLevelsFetching, allEduLevels, dispatch]);

  console.log(allEduLevels?.data?.edu_levels_list, "mi kone?");

  const modifiedEduLevelsList =
    allEduLevels?.data?.edu_levels_list.reduce<Array<{ value: string; label: string }>>((acc, item) => {
      if (item.value === "b_ug" || item.value === "c_pg") {
        if (!acc.some((el) => el.value === "b_ug")) {
          acc.push({ value: "b_ug", label: "UG/PG" });
        }
      } else {
        acc.push(item);
      }
      return acc;
    }, []) || [];
  console.log(allEduLevels?.data.edu_levels_list, " ==== ");

  console.log("mi kaye ??? ", modifiedEduLevelsList);

  // Handle select change
  const handleEduLevelChange = (value: string, label: IValueLabel) => {
    form.setFieldValue("edu_level", value);
    dispatch(setSelectedEduLevel(label.value));
    dispatch(setSelectedEduLevelLabel(label.label));
  };

  // Data transformation function
  // Corrected data transformation function
  const transformToolData = (values: IToolFormValues, chooseMethodValues: IFetchToolsListResponse) => {
    const transformedChooseMethods = Array.isArray(values.choose_methods)
      ? values.choose_methods.reduce((acc: Record<string, string>, method: string) => {
          const methodLabel = chooseMethodValues?.data?.tool_assessment_method_list?.find(
            (item: IDropdownOption) => item.value === method,
          )?.label;
          if (methodLabel) {
            acc[method] = methodLabel;
          }
          return acc;
        }, {})
      : {};

    const transformedDependentTools = Array.isArray(values.dependent_tools)
      ? values.dependent_tools.reduce((acc: Record<string, string>, tool: string) => {
          if (typeof tool === "string") {
            acc[tool] = tool;
          }
          return acc;
        }, {})
      : {};

    return {
      tool_name: values.tool_name,
      edu_level: values.edu_level,
      tool_dependency: values.tool_dependency,
      assessment_level: values.assessment_level,
      publish: values.publish,
      co_attaint_applicability: values.co_attaint_applicability,
      end_exam_tool: values.end_exam_tool,
      tool_assessment_method: values.tool_assessment_method,
      choose_methods: transformedChooseMethods,
      dependent_tools: transformedDependentTools,
    };
  };

  // Handle create form submit
  const handleOnSubmit = useCallback(
    async (values: IToolsCreateValues) => {
      const response = await addTool({ tool: values.tool }).unwrap();
      if (response.success) {
        toggleModal();
        form.resetFields();
        dispatch(resetState());
      } else {
        const error = response.errors as IErrorResponse;

        const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
          name: field,
          errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
        }));
        form.setFields(fieldErrors);
      }
    },
    [addTool, toggleModal, form],
  );

  return (
    <ToolsComponent
      activeData={activeToolsList}
      inactiveData={inactiveToolsList}
      eduLevels={modifiedEduLevelsList}
      selectedEduLevel={selectedEduLevel || ""}
      setSelectedEduLevel={setSelectedEduLevel}
      selectedEduLevelLabel={selectedEduLevelLabel || ""}
      handleEduLevelChange={handleEduLevelChange}
      form={form}
      isModalOpen={isModalOpen}
      toggleModalOpen={toggleModal}
      handleOnCancel={handleOnCancel}
      chooseMethodValues={toolsDropdownData}
      handleFormSubmit={handleOnSubmit}
      lengthOfActiveToolsList={lengthOfActiveToolsList}
      lengthOfInActiveToolsList={lengthOfInActiveToolsList}
      activeToolsIsLoading={activeToolsIsLoading}
      inactiveToolsIsLoading={inactiveToolsIsLoading}
      transformToolData={transformToolData}
    />
  );
};

export default Tools;
