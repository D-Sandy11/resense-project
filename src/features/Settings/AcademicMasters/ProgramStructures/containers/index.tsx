import React, { useEffect, useState } from "react";

import ProgramStructuresComponent from "@/features/Settings/AcademicMasters/ProgramStructures/components";
import EditableCell, {
  EditableContext,
} from "@/features/Settings/AcademicMasters/ProgramStructures/containers/EditableCellCpomponent";

import {
  useCreateNewProgramStructureMutation,
  useFetchProgramStructureConstantsQuery,
  useFetchProgramStructureListQuery,
  useValidateProgramNameMutation,
} from "@/features/Settings/AcademicMasters/ProgramStructures/api";
import { classColumns, classData, termTypesData } from "@/features/Settings/AcademicMasters/ProgramStructures/utils";
import {
  IClassColumns,
  IClassDetailData,
  IEditableRow,
  IProgramStructure,
  IProgramStructureItem,
  ITermTypeData,
} from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import { AntdForm } from "@/core/AntdWrappers";
import { FORM_KEYS, NO } from "@/features/Settings/AcademicMasters/ProgramStructures/constants";
import {
  PROGRAM_DURATIONS_CONSTANTS,
  NO_OF_CLASSES_CONSTANTS,
  ACADEMIC_PATTERNS_CONSTANTS,
  ACADEMIC_EXAM_PATTERNS_CONSTANTS,
  ADDITIONAL_MANDATORY_INTERNSHIP_DURATIONS_CONSTANTS,
  CLASS_DURATIONS_CONSTANTS,
  FINAL_EXAM_CONDUCTIONS_CONSTANTS,
  CUSTOM_ACADEMIC_EXAM_PATTERN_CONSTANTS,
} from "@/features/Settings/constants";
import { IErrorResponse, ISelectOption } from "@/features/Settings/settings";

const ProgramStructures: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  //Set modified program structure list data
  const [modifiedProgramStructureList, setModifiedProgramStructureList] = useState<IProgramStructureItem[]>([]);

  // Class details table data
  const [dataSource, setDatasource] = useState<IClassDetailData[]>([]);

  // Term Type table data
  const [termTypeDataSource, setTermTypeDataSource] = useState<ITermTypeData[]>([]);

  // Update faculty of study mutation
  const [createProgramStructureMutation] = useCreateNewProgramStructureMutation();

  // Query to fetch faculty of Study list
  const { data: programStructuresList, isLoading } = useFetchProgramStructureListQuery(
    {},
    { refetchOnFocus: true, refetchOnMountOrArgChange: true },
  );

  // Query to fetch system constants
  const { data: systemConstantsData } = useFetchProgramStructureConstantsQuery({
    value: [
      PROGRAM_DURATIONS_CONSTANTS,
      NO_OF_CLASSES_CONSTANTS,
      ACADEMIC_PATTERNS_CONSTANTS,
      ACADEMIC_EXAM_PATTERNS_CONSTANTS,
      ADDITIONAL_MANDATORY_INTERNSHIP_DURATIONS_CONSTANTS,
      CLASS_DURATIONS_CONSTANTS,
      FINAL_EXAM_CONDUCTIONS_CONSTANTS,
      CUSTOM_ACADEMIC_EXAM_PATTERN_CONSTANTS,
    ],
  });

  // Update faculty of study mutation
  const [validateNameMutation] = useValidateProgramNameMutation();

  // Create a form instance
  const [form] = AntdForm.useForm();

  // Get the value of fields for conditional form rendering
  const noOfClasses = AntdForm.useWatch(FORM_KEYS.NO_OF_CLASSES, form);
  const academicAndExamPattern = AntdForm.useWatch(FORM_KEYS.ACADEMIC_EXAM_PATTERN, form);
  const academicPattern = AntdForm.useWatch(FORM_KEYS.ACADEMIC_PATTERN, form);
  const promotionAlgo = AntdForm.useWatch(FORM_KEYS.APPLY_PROMOTION_ALGO, form);

  const isPromotionAlgoNo = promotionAlgo === NO;

  // Editable Row implementation
  const EditableRow: React.FC<IEditableRow> = ({ index, ...props }) => {
    // Table's form instance
    const [rowForm] = AntdForm.useForm();

    return (
      <AntdForm key={index} form={rowForm} component={false}>
        <EditableContext.Provider value={rowForm}>
          <tr {...props} />
        </EditableContext.Provider>
      </AntdForm>
    );
  };

  // Set components for passing down to the table
  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };

  // Update the columns of table by adding onCell property
  const columns = classColumns().map((col) => {
    if (!col.editable) {
      return col;
    }

    return {
      ...col,
      onCell: (record: IClassColumns) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave,
        selectOptions: systemConstantsData?.data,
        academicAndExamPattern,
        academicPattern,
      }),
    };
  });

  // Handle on save of of cell update in the table
  const handleSave = (row: IClassDetailData) => {
    const newData = [...dataSource];
    const index = newData.findIndex((item) => row.key === item.key);

    const item = newData[index];

    newData.splice(index, 1, {
      ...item,
      ...row,
    });

    setDatasource(newData);
  };

  // Handle on name submit
  const handleOnNameSubmit = async () => {
    const response = await validateNameMutation({
      program_structure: {
        name: form.getFieldValue(FORM_KEYS.NAME),
      },
    });

    if ("error" in response) {
      const error = response.error as IErrorResponse;
      form.setFields([
        {
          name: FORM_KEYS.NAME,
          errors: [`${error.data.base[0] || "Something went wrong"}`],
        },
      ]);
    }
  };

  //handle on create new program structure
  const handleOnSubmit = async (values: IProgramStructure) => {
    const programstructureData = {
      program_structure: {
        name: values.name,
        duration: values.duration,
        no_of_classes: values.no_of_classes,
        academic_pattern: values.academic_pattern,
        academic_exam_pattern: values.academic_exam_pattern,
        additional_internship_required: values.additional_internship_required,
        additional_internship_duration: values.additional_internship_duration,
        apply_promotion_algo: values.apply_promotion_algo,
        internship_no_of_credits: values.internship_no_of_credits,
        term_type: termTypeDataSource,
      },
      academic_exam_pattern: dataSource,
    };

    const response = await createProgramStructureMutation(programstructureData);

    const { data } = response;

    if (data?.success) {
      toggleModal();
      form.resetFields();
    }
  };

  // handle on cancel button
  const handleOnCancel = () => {
    toggleModal();
    form.resetFields();
  };

  //Handle on add term type
  const handleOnAddTermType = () => {
    setTermTypeDataSource(termTypesData);
  };

  //Handle on delete term type
  const handleOnDeleteTermType = () => {
    setTermTypeDataSource(termTypesData?.slice(0, -1));
  };

  //As per the discussion, Adding label of selected action to show it in the column of the table
  useEffect(() => {
    const modifiedProgramStructureListData = programStructuresList?.data?.map(
      (programStructure: IProgramStructureItem) => {
        // Find the matching academic pattern label
        const academicPatternLabel = systemConstantsData?.data[ACADEMIC_PATTERNS_CONSTANTS]?.find(
          (pattern: ISelectOption) => pattern.value === programStructure.attributes.academic_pattern,
        )?.label;

        // Find the matching academic and exam  pattern label
        const academicExamPatternLabel = systemConstantsData?.data[ACADEMIC_EXAM_PATTERNS_CONSTANTS]?.find(
          (pattern: ISelectOption) => pattern.value === programStructure.attributes.academic_exam_pattern,
        )?.label;

        return {
          ...programStructure,
          attributes: {
            ...programStructure.attributes,
            academic_pattern: academicPatternLabel,
            academic_exam_pattern: academicExamPatternLabel,
          },
        };
      },
    );

    setModifiedProgramStructureList(modifiedProgramStructureListData || []);
  }, [systemConstantsData, programStructuresList]);

  //Set term types data source on mount
  useEffect(() => {
    setTermTypeDataSource(termTypesData?.slice(0, -1));
  }, [termTypesData]);

  //If promotion algo changes clear the termtypes to default
  useEffect(() => {
    if (!isPromotionAlgoNo) {
      setTermTypeDataSource(termTypesData?.slice(0, -1));
    }
  }, [isPromotionAlgoNo]);

  //Set number of class details columns according to the value selected
  useEffect(() => {
    const selectedClassData = classData(noOfClasses, dataSource);
    setDatasource(selectedClassData);
  }, [noOfClasses]);

  return (
    <ProgramStructuresComponent
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      form={form}
      handleOnCancel={handleOnCancel}
      programStructureList={modifiedProgramStructureList}
      isLoading={isLoading}
      handleOnNameSubmit={handleOnNameSubmit}
      selectOptions={systemConstantsData?.data}
      handleOnSubmit={handleOnSubmit}
      noOfClasses={noOfClasses}
      components={components}
      dataSource={dataSource}
      columns={columns}
      handleOnAddTermType={handleOnAddTermType}
      handleOnDeleteTermType={handleOnDeleteTermType}
      termTypeDataSource={termTypeDataSource}
      isPromotionAlgoNo={isPromotionAlgoNo}
    />
  );
};

export default ProgramStructures;
