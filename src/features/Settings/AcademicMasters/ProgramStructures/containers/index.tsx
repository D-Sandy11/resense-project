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
  IClassDetail,
  IClassDetailData,
  IEditableRow,
  IProgramStructure,
  IProgramStructureItem,
  ITermTypeData,
} from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import { AntdForm } from "@/core/AntdWrappers";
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
} from "@/features/Settings/constants";
import { IErrorResponse, ISelectOption } from "@/features/Settings/settings";
const { ANNUAL } = ACADEMIC_PATTERN_CONSTANTS;

const ProgramStructures: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  //Set modified program structure list data
  const [modifiedProgramStructureList, setModifiedProgramStructureList] = useState<IProgramStructureItem[]>([]);

  // Confirmation modal for on cancel
  const [isConfirmationModalVisible, setConfirmationModalVisible] = useState(false);

  // Term Type table data
  const [termTypeDataSource, setTermTypeDataSource] = useState<ITermTypeData[]>([]);

  //Promotional algorithm disable state
  const [isPromotionAlgoDisabled, setPromotionAlgoDisabled] = useState<boolean>(false);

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
  const classDetails = AntdForm.useWatch(FORM_KEYS.CLASS_DETAILS, form);

  if (classDetails) {
    const updatedClassDetails = classDetails.map((classItem: IClassDetail) => {
      if (classItem.final_exam_applicable === "yes" && classItem.final_exam_conduction === "NA") {
        return {
          ...classItem,
          final_exam_conduction: "",
        };
      }
      return classItem;
    });
    form.setFieldValue(FORM_KEYS.CLASS_DETAILS, updatedClassDetails);
  }

  const isPromotionAlgoNo = promotionAlgo === NO;

  // Editable Row implementation
  const EditableRow: React.FC<IEditableRow> = ({ index, ...props }) => {
    // Table's form instance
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

  // Handle on name submit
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

    const response = await createProgramStructureMutation(programstructureData);

    const { data } = response;

    if (data?.success) {
      toggleModal();
      form.resetFields();
    }
  };

  const toggleConfirmationModal = () => {
    setConfirmationModalVisible(!isConfirmationModalVisible);
  };

  const handleOnCancel = () => {
    const formValues = form.getFieldsValue(); // Get all the form values
    const allFieldsEmpty = Object.values(formValues).every((value) => !value); // Check if all values are empty

    if (allFieldsEmpty) {
      // If all fields are empty, directly close the modal
      toggleModal();
      form.resetFields(); // Reset form fields if necessary
    } else {
      // Otherwise, show the confirmation modal
      toggleConfirmationModal();
    }
  };

  // Handle the final cancellation after confirmation
  const handleCancel = () => {
    toggleConfirmationModal(); // Close the confirmation modal
    form.resetFields();
    setTimeout(() => {
      toggleModal(); // Close the main modal
    }, 0);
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
    const updatedClassData = selectedClassData.map((classItem) => ({
      ...classItem,
      class_duration: classItem.class_duration ?? "1",
    }));
    form.setFieldValue(FORM_KEYS.CLASS_DETAILS, updatedClassData);
  };

  //Handle on Academic Pattern change
  const handleOnAcademicPatternChange = (value: string) => {
    const formValues = form.getFieldsValue();

    const isAcademicPatternAnnual = value === ANNUAL;

    // Initialize or update the dataSource based on the academicPattern or academicAndExamPattern
    const updatedDataSource: IClassDetailData[] = formValues.class_details?.map((record: IClassDetailData) => {
      return {
        ...record,
        class_duration: isAcademicPatternAnnual ? "1" : "1",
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
    const updatedDataSource: IClassDetailData[] = formValues.class_details?.map((record: IClassDetailData) => {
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
    } else {
      form.setFieldValue(FORM_KEYS.APPLY_PROMOTION_ALGO, "");
    }
  }, [form, academicAndExamPattern, classDetails]);

  return (
    <ProgramStructuresComponent
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      form={form}
      isEditSelected={false}
      handleOnCancel={handleOnCancel}
      programStructureList={modifiedProgramStructureList}
      isLoading={isLoading}
      handleOnNameSubmit={handleOnNameSubmit}
      selectOptions={systemConstantsData?.data}
      handleOnSubmit={handleOnSubmit}
      noOfClasses={noOfClasses}
      components={components}
      columns={columns}
      handleOnAddTermType={handleOnAddTermType}
      handleOnDeleteTermType={handleOnDeleteTermType}
      termTypeDataSource={termTypeDataSource}
      isPromotionAlgoNo={isPromotionAlgoNo}
      handleOnNoClassesChange={handleOnNoClassesChange}
      handleOnAcademicPatternChange={handleOnAcademicPatternChange}
      handleOnAcademicAndExamPatternChange={handleOnAcademicAndExamPatternChange}
      handleOnAdditionalMandatoryInternship={handleOnAdditionalMandatoryInternship}
      isPromotionAlgoDisabled={isPromotionAlgoDisabled}
      handleCancel={handleCancel}
      isConfirmationModalVisible={isConfirmationModalVisible}
      toggleConfirmationModal={toggleConfirmationModal}
    />
  );
};

export default ProgramStructures;
