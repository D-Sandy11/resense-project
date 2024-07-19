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
import { skipToken } from "@reduxjs/toolkit/query";
import { classColumns, classData } from "@/features/Settings/AcademicMasters/ProgramStructures/utils";
import {
  IClassColumns,
  IClassDetailData,
  IEditableRow,
  IProgramStructure,
} from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import { AntdForm } from "@/core/AntdWrappers";

const ProgramStructures: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Class details table data
  const [dataSource, setDatasource] = useState<IClassDetailData[]>([]);

  // Update faculty of study mutation
  const [createProgramStructureMutation] = useCreateNewProgramStructureMutation();

  // Query to fetch faculty of Study list
  const { data: programStructuresList, isLoading } = useFetchProgramStructureListQuery({}, { refetchOnFocus: true });

  // Query to fetch system constants
  const { data: systemConstantsData } = useFetchProgramStructureConstantsQuery(
    isModalOpen
      ? {
          value: [
            "program_durations",
            "no_of_classes",
            "academic_patterns",
            "academic_exam_patterns",
            "additional_mandatory_internship_durations",
            "class_durations",
            "final_exam_conductions",
          ],
        }
      : skipToken,
  );

  // Update faculty of study mutation
  const [validateNameMutation] = useValidateProgramNameMutation();

  // Create a form instance
  const [form] = AntdForm.useForm();

  // Get the value of fields for conditional form rendering
  const noOfClasses = AntdForm.useWatch("no_of_classes", form);
  const academicAndExamPattern = AntdForm.useWatch("academic_exam_pattern", form);
  const academicPattern = AntdForm.useWatch("academic_pattern", form);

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
        name: form.getFieldValue("name"),
      },
    });

    if (!response?.data?.success) {
      form.setFields([
        {
          name: "name",
          errors: [`${response?.data?.message}`],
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
        term_type: values.term_type,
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
      programStructureList={programStructuresList?.data}
      isLoading={isLoading}
      handleOnNameSubmit={handleOnNameSubmit}
      selectOptions={systemConstantsData?.data}
      handleOnSubmit={handleOnSubmit}
      noOfClasses={noOfClasses}
      components={components}
      dataSource={dataSource}
      columns={columns}
    />
  );
};

export default ProgramStructures;
