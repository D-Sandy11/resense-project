import React, { useEffect, useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";

import { AntdForm } from "@/core/AntdWrappers";
import ProgramStructureModalBody from "@/features/Settings/AcademicMasters/ProgramStructures/components/ProgramStructureModalBody";
import EditableCell, {
  EditableContext,
} from "@/features/Settings/AcademicMasters/ProgramStructures/containers/EditableCellCpomponent";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import {
  IClassColumns,
  IClassDetailData,
  IEditableRow,
  IProgramStructure,
} from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import {
  classColumns,
  classData,
  programStructureActionList,
  updatedInitialValues,
} from "@/features/Settings/AcademicMasters/ProgramStructures/utils";
import {
  useDeleteProgramStructureMutation,
  useFetchProgramStructureConstantsQuery,
  useFetchProgramStructureQuery,
  useUpdateProgramStructureMutation,
  useValidateProgramNameMutation,
} from "@/features/Settings/AcademicMasters/ProgramStructures/api";

import { DELETE } from "@/utils/constants/apiConstants";

interface IActionPopoverContainer {
  item: IProgramStructure;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  //class details table data
  const [dataSource, setDatasource] = useState<IClassDetailData[]>([]);

  //initial values for update form
  const [initialValues, setInitialValues] = useState<IProgramStructure | object>({});

  // Maintaining the selected action name
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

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

  // Update program structure mutation
  const [updateProgramStructureMutation] = useUpdateProgramStructureMutation();

  // Delete faculty of study mutation
  const [deleteProgramStructure] = useDeleteProgramStructureMutation();

  //Query to fetch selected program structure data
  const { data, refetch } = useFetchProgramStructureQuery(
    selectedAction
      ? {
          uid: item.uid,
        }
      : skipToken,
  );

  const programStructureData = data?.data?.attributes;
  const isDeleteSelected = selectedAction === DELETE;
  const classDetails = programStructureData?.ae_pattern;

  // Update faculty of study mutation
  const [validateNameMutation] = useValidateProgramNameMutation();

  //Create a form instance
  const [form] = AntdForm.useForm();

  const formName = isDeleteSelected ? "deleteProgramStructure" : "updateProgramStructure";

  //Get the value of selected number of classes for showing those many rows in class details
  const noOfClasses = AntdForm.useWatch("no_of_classes", form);
  const academicAndExamPattern = AntdForm.useWatch("academic_exam_pattern", form);

  const EditableRow: React.FC<IEditableRow> = ({ index, ...props }) => {
    //Table's form instance
    const [rowForm] = AntdForm.useForm();

    return (
      <AntdForm key={index} form={rowForm} component={false}>
        <EditableContext.Provider value={rowForm}>
          <tr {...props} />
        </EditableContext.Provider>
      </AntdForm>
    );
  };

  //Set components for passing down to the table
  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };

  //Update the columns of table by adding onCell property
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
      }),
    };
  });

  //Handle on save of of cell update in table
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

  //handle on name submit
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

    const response = await updateProgramStructureMutation({
      uid: programStructureData?.uid,
      params: programstructureData,
    });

    const { data } = response;

    if (data?.success) {
      toggleModal();
      form.resetFields();
    }
  };

  //On Delete Button Click Event
  const handleOnDelete = async () => {
    const response = await deleteProgramStructure(programStructureData?.uid);

    const { data } = response;

    if (data?.success) {
      toggleModal();
    }
  };

  useEffect(() => {
    //To merge the data which is coming from backend
    const mergeData = (classDetails: IClassDetailData[], dataSource: IClassDetailData[]) => {
      return dataSource.map((item: IClassDetailData) => {
        const backendItem = classDetails?.find(
          (classDetailsItem: IClassDetailData) => classDetailsItem.class_name === item.class_name,
        );
        return backendItem ? { ...item, ...backendItem } : item;
      });
    };

    const selectedClassData = classData(noOfClasses, dataSource);
    const mergedData = mergeData(classDetails || [], selectedClassData);

    setDatasource(mergedData);
  }, [noOfClasses]);

  //set dynamic initial values of the form, because form does not re-render even if initial values changed
  useEffect(() => {
    const newInitialValues = updatedInitialValues(programStructureData);
    setInitialValues(newInitialValues);
    form.setFieldsValue(newInitialValues);
  }, [programStructureData, form]);

  //To fetch the data when action is selected
  useEffect(() => {
    if (selectedAction !== null) {
      refetch();
    }
  }, [selectedAction]);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      actionListArray={programStructureActionList}
      form={form}
      isOpen={isOpen}
      togglePopoverOpen={togglePopoverOpen}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      selectedAction={selectedAction || ""}
      setSelectedAction={setSelectedAction}
      className={!isDeleteSelected ? "full-screen-modal" : "rs-org-modal rs-org-modal-sm"}
    >
      <ProgramStructureModalBody
        item={item}
        formName={formName}
        isDeleteSelected={isDeleteSelected}
        form={form}
        handleOnNameSubmit={handleOnNameSubmit}
        selectOptions={systemConstantsData?.data}
        handleOnSubmit={isDeleteSelected ? handleOnDelete : handleOnSubmit}
        noOfClasses={noOfClasses}
        components={components}
        dataSource={dataSource}
        columns={columns}
        initialValues={isDeleteSelected ? {} : initialValues}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
