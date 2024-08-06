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
  ITermTypeData,
} from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import {
  classColumns,
  classData,
  programStructureActionList,
  termTypesData,
  updatedInitialValues,
} from "@/features/Settings/AcademicMasters/ProgramStructures/utils";
import {
  useDeleteProgramStructureMutation,
  useFetchProgramStructureConstantsQuery,
  useFetchProgramStructureQuery,
  useUpdateProgramStructureMutation,
  useValidateProgramNameMutation,
} from "@/features/Settings/AcademicMasters/ProgramStructures/api";

import {
  ACADEMIC_PATTERN_CONSTANTS,
  DIFFERENT,
  FORM_KEYS,
  NA,
  NO,
  SAME,
  TERM_WISE,
  YES,
} from "@/features/Settings/AcademicMasters/ProgramStructures/constants";
import {
  PROGRAM_DURATIONS_CONSTANTS,
  NO_OF_CLASSES_CONSTANTS,
  ACADEMIC_PATTERNS_CONSTANTS,
  ACADEMIC_EXAM_PATTERNS_CONSTANTS,
  ADDITIONAL_MANDATORY_INTERNSHIP_DURATIONS_CONSTANTS,
  CLASS_DURATIONS_CONSTANTS,
  FINAL_EXAM_CONDUCTIONS_CONSTANTS,
  CUSTOM_ACADEMIC_EXAM_PATTERN_CONSTANTS,
  EDIT,
  DELETE,
} from "@/features/Settings/constants";
import { IErrorResponse } from "@/features/Settings/settings";
const { ANNUAL } = ACADEMIC_PATTERN_CONSTANTS;

interface IActionPopoverContainer {
  item: IProgramStructure;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // Term Type table data
  const [termTypeDataSource, setTermTypeDataSource] = useState<ITermTypeData[]>([]);

  //Promotional algorithm disable state
  const [isPromotionAlgoDisabled, setPromotionAlgoDisabled] = useState<boolean>(false);

  //initial values for update form
  const [initialValues, setInitialValues] = useState<IProgramStructure | object>({});

  // Maintaining the selected action name
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  // Query to fetch system constants
  const { data: systemConstantsData } = useFetchProgramStructureConstantsQuery(
    isModalOpen
      ? {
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
        }
      : skipToken,
  );

  // Update program structure mutation
  const [updateProgramStructureMutation] = useUpdateProgramStructureMutation();

  // Delete faculty of study mutation
  const [deleteProgramStructure] = useDeleteProgramStructureMutation();

  //Query to fetch selected program structure data
  const { data, refetch } = useFetchProgramStructureQuery(
    selectedAction === EDIT && isModalOpen
      ? {
          uid: item.uid,
        }
      : skipToken,
  );

  const programStructureData = data?.data?.attributes;
  const isDeleteSelected = selectedAction === DELETE;
  const termTypeData = programStructureData?.term_type;

  // Update faculty of study mutation
  const [validateNameMutation] = useValidateProgramNameMutation();

  //Create a form instance
  const [form] = AntdForm.useForm();

  const formName = isDeleteSelected ? `${item.uid}-deleteProgramStructure` : `${item.uid}-updateProgramStructure`;

  //Get the value of selected number of classes for showing those many rows in class details
  const noOfClasses = AntdForm.useWatch(FORM_KEYS.NO_OF_CLASSES, form);
  const academicAndExamPattern = AntdForm.useWatch(FORM_KEYS.ACADEMIC_EXAM_PATTERN, form);
  const academicPattern = AntdForm.useWatch(FORM_KEYS.ACADEMIC_PATTERN, form);
  const promotionAlgo = AntdForm.useWatch(FORM_KEYS.APPLY_PROMOTION_ALGO, form);
  const classDetails = AntdForm.useWatch(FORM_KEYS.CLASS_DETAILS, form);

  const isPromotionAlgoNo = promotionAlgo === NO;

  const EditableRow: React.FC<IEditableRow> = ({ index, ...props }) => {
    //Table's form instance
    const [rowForm] = AntdForm.useForm();

    //to validate fields if any field is empty
    useEffect(() => {
      if (academicAndExamPattern || academicPattern) {
        rowForm.validateFields();
      }
    }, [academicAndExamPattern, academicPattern]);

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
        academicPattern,
      }),
    };
  });

  //Handle on save of of cell update in table
  const handleSave = (row: IClassDetailData) => {
    const formValues = form.getFieldsValue();

    const newData = [...formValues.class_details];
    const index = newData.findIndex((item) => row.uid === item.uid);

    const item = newData[index];

    if (row.final_exam_applicable === NO) {
      row.final_exam_conduction = NA;
    }

    newData.splice(index, 1, {
      ...item,
      ...row,
    });

    form.setFieldValue(FORM_KEYS.CLASS_DETAILS, newData);
  };

  //handle on name submit
  const handleOnNameSubmit = async () => {
    const nameValue = form.getFieldValue(FORM_KEYS.NAME);
    const response = await validateNameMutation({
      program_structure: {
        name: nameValue,
      },
    });

    if (response?.data?.success) {
      form.setFieldValue(FORM_KEYS.NAME, nameValue);
    } else {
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
      academic_exam_pattern: values.class_details,
    };

    const response = await updateProgramStructureMutation({
      uid: item.uid,
      params: programstructureData,
    });

    const { data } = response;

    if (data?.success) {
      toggleModal();
    }
  };

  //On Delete Button Click Event
  const handleOnDelete = async () => {
    const response = await deleteProgramStructure(item.uid);

    const { data } = response;

    if (data?.success) {
      toggleModal();
    }
  };

  //Handle on add term type
  const handleOnAddTermType = () => {
    setTermTypeDataSource(termTypesData);
  };

  //Handle on delete term type
  const handleOnDeleteTermType = () => {
    setTermTypeDataSource(termTypesData?.slice(0, -1));
  };

  //Handle on no of classes change
  const handleOnNoClassesChange = (value: number) => {
    const formValues = form.getFieldsValue();

    const selectedClassData = classData(value, formValues.class_details);
    form.setFieldValue(FORM_KEYS.CLASS_DETAILS, selectedClassData);
  };

  //Handle on Academic Pattern change
  const handleOnAcademicPatternChange = (value: string) => {
    const formValues = form.getFieldsValue();

    const isAcademicPatternAnnual = value === ANNUAL;

    // Initialize or update the dataSource based on the academicPattern or academicAndExamPattern
    const updatedDataSource: IClassDetailData[] = formValues.class_details.map((record: IClassDetailData) => {
      return {
        ...record,
        class_duration: isAcademicPatternAnnual ? "1" : "",
        no_of_academic_terms: isAcademicPatternAnnual ? 1 : "",
      };
    });
    form.setFieldValue(FORM_KEYS.CLASS_DETAILS, updatedDataSource);
  };

  //Handle on no of classes change
  const handleOnAcademicAndExamPatternChange = (value: string) => {
    const formValues = form.getFieldsValue();

    const isAcademicExamPatternSame = value === SAME;

    // Initialize or update the dataSource based on the academicPattern or academicAndExamPattern
    const updatedDataSource: IClassDetailData[] = formValues.class_details.map((record: IClassDetailData) => {
      return {
        ...record,
        final_exam_applicable: isAcademicExamPatternSame ? YES : "",
        final_exam_conduction: isAcademicExamPatternSame ? TERM_WISE : "",
      };
    });

    form.setFieldValue(FORM_KEYS.CLASS_DETAILS, updatedDataSource);

    if (isAcademicExamPatternSame) {
      form.setFieldValue(FORM_KEYS.APPLY_PROMOTION_ALGO, "");
    }
  };

  //Handle on additional mandatory internship
  const handleOnAdditionalMandatoryInternship = (value: string) => {
    if (value === NO) {
      form.setFieldsValue({
        [FORM_KEYS.INTERNSHIP_NO_OF_CREDITS]: "",
        [FORM_KEYS.ADDITIONAL_INTERNSHIP_DURATION]: "",
      });
    }
  };

  //Set term types data source on mount
  useEffect(() => {
    if (termTypeData?.length) {
      setTermTypeDataSource(termTypeData);
    } else {
      setTermTypeDataSource(termTypesData?.slice(0, -1));
    }
  }, [termTypesData, termTypeData]);

  //If promotion algo changes clear the termtypes to default
  useEffect(() => {
    if (!isPromotionAlgoNo) {
      setTermTypeDataSource(termTypesData?.slice(0, -1));
    }
  }, [isPromotionAlgoNo]);

  //This useEffect set or resets the value of promotion algorithm as per the following conditions
  useEffect(() => {
    const hasLongDurationClass = classDetails?.some(
      (classItem: IClassDetailData) => Number(classItem.class_duration) > 1,
    );

    const isPromotionAlgoDisabled =
      academicAndExamPattern === DIFFERENT || (academicAndExamPattern === SAME && hasLongDurationClass);

    setPromotionAlgoDisabled(isPromotionAlgoDisabled);

    if (isPromotionAlgoDisabled) {
      form.setFieldValue(FORM_KEYS.APPLY_PROMOTION_ALGO, NO);
    }
  }, [form, academicAndExamPattern, classDetails]);

  //Refetch data only if modal opened
  useEffect(() => {
    if (selectedAction === EDIT && isModalOpen) {
      refetch();
    }
  }, [selectedAction, refetch, isModalOpen]);

  //set dynamic initial values of the form, because form does not re-render even if initial values changed
  useEffect(() => {
    const newInitialValues = updatedInitialValues(programStructureData);
    setInitialValues(newInitialValues);
    form.setFieldsValue(newInitialValues);
  }, [programStructureData, form]);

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
        columns={columns}
        initialValues={isDeleteSelected ? {} : initialValues}
        handleOnAddTermType={handleOnAddTermType}
        handleOnDeleteTermType={handleOnDeleteTermType}
        termTypeDataSource={termTypeDataSource}
        isPromotionAlgoNo={isPromotionAlgoNo}
        handleOnNoClassesChange={handleOnNoClassesChange}
        handleOnAcademicPatternChange={handleOnAcademicPatternChange}
        handleOnAcademicAndExamPatternChange={handleOnAcademicAndExamPatternChange}
        handleOnAdditionalMandatoryInternship={handleOnAdditionalMandatoryInternship}
        isPromotionAlgoDisabled={isPromotionAlgoDisabled}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
