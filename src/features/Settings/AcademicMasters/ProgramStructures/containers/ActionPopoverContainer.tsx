import React, { useCallback, useEffect, useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";

import { AntdForm } from "@/core/AntdWrappers";

import ProgramStructureModalBody from "@/features/Settings/AcademicMasters/ProgramStructures/components/ProgramStructureModalBody";
import EditableCell, {
  EditableContext,
} from "@/features/Settings/AcademicMasters/ProgramStructures/containers/EditableCellCpomponent";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import { ISystemConstantsData } from "@/shared/SystemConstant/systemConstant";
import useSystemConstantsData from "@/shared/SystemConstant/useSystemConstantsData";

import {
  IAyWisePlacement,
  IClassColumns,
  IClassDetailData,
  IEditableRow,
  IPlacementData,
  IProgramStructure,
  ITermDetail,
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
  useCreateAcademicTermMutation,
  useDeleteProgramStructureMutation,
  useFetchAYAcademicTermQuery,
  useFetchProgramStructureConstantsQuery,
  useFetchProgramStructureQuery,
  useUpdateAYAcademicTermMutation,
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
  TERM1,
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
  SET,
  VIEW,
  EDIT_TERM,
  PROGRAM_CLASS_CONSTANTS,
} from "@/features/Settings/constants";
import { IErrorResponse } from "@/features/Settings/settings";
import Placement from "../Placement/components";

const { ANNUAL } = ACADEMIC_PATTERN_CONSTANTS;

interface IActionPopoverContainer {
  item: IProgramStructure;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const systemConstants: ISystemConstantsData = useSystemConstantsData();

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
            PROGRAM_CLASS_CONSTANTS,
          ],
        }
      : skipToken,
  );

  // Update program structure mutation
  const [updateProgramStructureMutation] = useUpdateProgramStructureMutation();

  // Delete faculty of study mutation
  const [deleteProgramStructure] = useDeleteProgramStructureMutation();

  // Declaring variables for constants
  const isDeleteSelected = selectedAction === DELETE;
  const isEditSelected = selectedAction === EDIT;
  const isSetAction = selectedAction === SET;
  const isEditTermAction = selectedAction === EDIT_TERM;
  const isViewSelected = selectedAction === VIEW;

  //Query to fetch selected program structure data
  const { data, refetch } = useFetchProgramStructureQuery(
    isEditSelected || isSetAction || isEditTermAction
      ? {
          uid: item.uid,
        }
      : skipToken,
  );

  const programStructureData = data?.data?.attributes;
  const termTypeData = programStructureData?.term_type;
  const aePatternUids = data?.data?.attributes?.ae_pattern?.map((pattern) => pattern.uid);

  // AY wise placement details

  // Api call for Fetching data for AY Wise Academic Yerm
  const { data: fetchAcademicTermData, refetch: refetchPlacementData } = useFetchAYAcademicTermQuery(
    isViewSelected || isEditTermAction ? { program_structure_uid: item?.uid } : skipToken,
  );

  // Api calls for create Academic term
  const [addAcademicTerm] = useCreateAcademicTermMutation();

  // Api calls for update Academic term
  const [updateAcademicTerm] = useUpdateAYAcademicTermMutation();

  const [termData, setTermData] = useState<ITermDetail[]>();

  // Confirmation modal for on cancel
  const [isConfirmationModalVisible, setConfirmationModalVisible] = useState(false);

  // Store the data to display on the UI
  const [placementData, setPlacementData] = useState<IPlacementData[]>([]);

  // UseEfffect for useFetchProgramStructureQuery call during set API call
  useEffect(() => {
    if (!isDeleteSelected && !isEditSelected && isModalOpen) {
      const extractedData = data?.data?.attributes?.ae_pattern?.map((item) => ({
        class_name: systemConstants?.program_classes?.[item.class_name] || item.class_name,
        class_duration: item.class_duration ?? "",
        no_of_academic_terms: item.no_of_academic_terms ?? "",
      }));

      // Set the extracted data to state
      setPlacementData(extractedData || []);
    }
  }, [isModalOpen, data]);

  // UseEfffect for fetchAcademicTermData call during view and edit-term API call
  useEffect(() => {
    if (fetchAcademicTermData && isModalOpen && (isEditTermAction || isViewSelected)) {
      // Process the fetched academic term data when available and the modal is open

      const requiredData = fetchAcademicTermData?.data?.attributes?.ae_pattern?.map((item) => ({
        class_name: systemConstants?.program_classes?.[item.class_name] || item.class_name,
        class_duration: item.class_duration,
        no_of_academic_terms: item.no_of_academic_terms,
        ay_wise_placement: item.ay_wise_placement,
      }));
      setPlacementData(requiredData || []);
    }
  }, [fetchAcademicTermData, isModalOpen, systemConstants]);

  useEffect(() => {
    if (isModalOpen && isViewSelected) refetchPlacementData();
  }, [isModalOpen]);
  // Functionalities for AY wise Placement
  // Function set the Academic terms

  const handleOnSet = async () => {
    // Group the terms by "Term-1" and organize them into termDataGroups
    const termDataGroups = termData?.reduce((acc: IAyWisePlacement[], current: ITermDetail) => {
      // Check if the term name starts with "Term-1"
      if (current.term_name.startsWith(TERM1)) {
        // If true, create a new group with the current term and a unique ae_pattern_uid
        acc.push({
          ae_pattern_uid: aePatternUids?.shift(), // Get the next ae_pattern_uid from the list
          term_details: [current], // Start a new group with the current term
        });
      } else {
        // If the term name doesn't start with "Term-1", add it to the latest group in acc
        acc[acc.length - 1].term_details.push(current);
      }

      return acc; // Return the accumulated groups
    }, []);

    // Prepare the data to be sent in the API call to add academic terms
    const response = await addAcademicTerm({
      program_structure_uid: item?.uid, // The UID of the program structure
      ay_wise_placements: termDataGroups, // The grouped term data
    });

    // Destructure the data from the API response
    const { data } = response;

    // Check if the API call was successful
    if (data?.success) {
      toggleModal(); // Close the modal
      setTermData([]); // Clear the term data
    }
  };

  const toggleConfirmationModal = () => {
    setConfirmationModalVisible(!isConfirmationModalVisible);
  };

  const handleCancel = () => {
    toggleConfirmationModal(); // Close the confirmation modal
    form.resetFields();
    setTimeout(() => {
      toggleModal(); // Close the main modal
    }, 0);
  };

  const handleOnAywiseUpdate = async () => {
    const termDataGroups = termData?.reduce((acc: IAyWisePlacement[], current: ITermDetail) => {
      if (current.term_name.startsWith(TERM1)) {
        acc.push({
          ae_pattern_uid: aePatternUids?.shift(),
          term_details: [current], // Start a new group with the current term
        });
      } else {
        acc[acc.length - 1].term_details.push(current);
      }

      return acc; // Return the accumulated groups
    }, []);

    // Prepare the data to be sent in the API call to add academic terms
    const response = await updateAcademicTerm({
      program_structure_uid: item?.uid, // The UID of the program structure
      ay_wise_placements: termDataGroups, // The grouped term data
    });

    // Destructure the data from the API response
    const { data } = response;

    if (data?.success) {
      toggleModal();
      setTermData([]);
    }
  };

  // Callback function to update termData
  const handleTermDataChange = useCallback(
    (newTermData: ITermDetail[]) => {
      setTermData(newTermData);
      // remove termdata from dependency if not needed
    },
    [termData],
  );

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

    const selectedClassData = classData(
      value,
      formValues.class_details,
      systemConstantsData?.data[PROGRAM_CLASS_CONSTANTS],
    );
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
    newInitialValues.class_details = newInitialValues?.class_details?.map((detail) => ({
      ...detail,
      class_name_label: systemConstants?.program_classes?.[detail.class_name] || detail.class_name,
    }));
    setInitialValues(newInitialValues);
    form.setFieldsValue(newInitialValues);
  }, [programStructureData, form]);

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

  return (
    <>
      <NewCustomActionPopoverComponent
        formName={formName}
        actionListArray={programStructureActionList(item?.ay_wise_placement_of_terms)}
        form={form}
        isOpen={isOpen}
        togglePopoverOpen={togglePopoverOpen}
        isModalOpen={isModalOpen}
        toggleModal={handleOnCancel}
        selectedAction={selectedAction || ""}
        setSelectedAction={setSelectedAction}
        className={
          isEditSelected
            ? "full-screen-modal"
            : isDeleteSelected
              ? "rs-org-modal rs-org-modal-sm"
              : "rs-org-modal rs-org-modal-md"
        }
      >
        {selectedAction === EDIT || selectedAction === DELETE ? (
          <ProgramStructureModalBody
            item={item}
            formName={formName}
            isDeleteSelected={isDeleteSelected}
            isEditSelected={isEditSelected}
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
            handleCancel={handleCancel}
            isConfirmationModalVisible={isConfirmationModalVisible}
            toggleConfirmationModal={toggleConfirmationModal}
          />
        ) : (
          <Placement
            handleOnSubmit={isEditTermAction ? handleOnAywiseUpdate : isSetAction ? handleOnSet : toggleModal}
            form={form}
            formName={formName}
            placementData={placementData}
            onTermDataChange={handleTermDataChange}
            name={data?.data?.attributes?.name}
            aePattern={data?.data?.attributes?.ae_pattern?.length || 0}
            selctedAction={selectedAction}
          />
        )}
      </NewCustomActionPopoverComponent>
    </>
  );
};

export default ActionPopoverContainer;
