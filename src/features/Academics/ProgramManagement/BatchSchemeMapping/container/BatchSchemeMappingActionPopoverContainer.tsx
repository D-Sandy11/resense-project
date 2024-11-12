import { AntdForm } from "@/core/AntdWrappers";
import React, { useEffect, useMemo, useState } from "react";
import {
  EDIT,
  EDIT_BATCH_SCHEME_FORM,
  MAP_BATCH_SCHEME_FORM,
} from "@/features/Academics/ProgramManagement/BatchSchemeMapping/constants";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import { skipToken } from "@reduxjs/toolkit/query";
import {
  useFetchSingleBatchSchemeQuery,
  useUpdateBatchSchemeMutation,
} from "@/features/Academics/ProgramManagement/BatchSchemeMapping/api";
import BatchSchemeMappingModalBody from "@/features/Academics/ProgramManagement/BatchSchemeMapping/component/BatchSchemeMappingModalBody";
import { B_UG, C_PG, UG_PG } from "@/features/Academics/EvaluationTools/Tools/constants";
import { useFetchEduLevelsQuery } from "@/features/Academics/EvaluationTools/Tools/api";
import {
  IBatchSchemeMappingActionPopoverContainer,
  IBatchSchemeMappingPayload,
} from "@/features/Academics/ProgramManagement/BatchSchemeMapping/BatchSchemeMapping";
import { useFetchCurriculumSchemesListForBatchesQuery } from "@/features/Academics/ProgramManagement/CurriculumScheme/api";

const BatchSchemeMappingActionPopoverContainer: React.FC<IBatchSchemeMappingActionPopoverContainer> = ({
  item,
  actionList,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const [form] = AntdForm.useForm();

  const isEditAction = selectedAction === EDIT;

  const formName = isEditAction ? EDIT_BATCH_SCHEME_FORM : MAP_BATCH_SCHEME_FORM;

  const { data, refetch } = useFetchSingleBatchSchemeQuery(isModalOpen ? { uid: item.attributes.uid } : skipToken);
  const { data: allEduLevels } = useFetchEduLevelsQuery();

  const { data: curriculumSchemesData } = useFetchCurriculumSchemesListForBatchesQuery({
    edu_level: item.attributes.edu_level,
    program_uid: item.attributes.program_uid,
  });

  const [updateBatchScheme] = useUpdateBatchSchemeMutation();

  const dropdownData = curriculumSchemesData?.data?.curriculum_schemes_list;

  const initialValues = data?.data.attributes;

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen((status) => !status);

  // to pass it in the edit field
  const matchedEduLevel = useMemo(() => {
    const eduLevelValue = initialValues?.edu_level;

    if (eduLevelValue === B_UG || eduLevelValue === C_PG) {
      return UG_PG;
    }

    return allEduLevels?.data.edu_levels_list.find((eduLevel) => eduLevel.value === eduLevelValue)?.label;
  }, [initialValues?.edu_level, allEduLevels?.data.edu_levels_list]);

  const handleOnUpdate = async (values: IBatchSchemeMappingPayload) => {
    const response = await updateBatchScheme({ uid: item.attributes.uid, scheme_batch: values });
    if (response.data) {
      toggleModal();
    } else {
      // handle error
      console.log(response.error);
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      refetch(); // refetch data when modal is open
    }
  }, [isModalOpen, refetch]);

  useEffect(() => {
    if (initialValues && form) {
      form.setFieldsValue({
        scheme_uid: initialValues?.scheme_uid && initialValues?.scheme_uid,
        program_uid: initialValues?.program_uid && initialValues?.program_uid,
        edu_level: initialValues?.edu_level && initialValues?.edu_level,
        batch: initialValues?.batch && initialValues?.batch,
      });
    }
  }, [form, initialValues]);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      actionListArray={actionList}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className="rs-org-modal rs-org-modal-md scrollable-modal"
    >
      {isModalOpen && (
        <BatchSchemeMappingModalBody
          form={form}
          formName={formName}
          handleFormSubmit={handleOnUpdate}
          isEditAction={isEditAction}
          curriculumSchemesDropdownList={dropdownData}
          initialValues={initialValues}
          selectedEduLevel={matchedEduLevel}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default BatchSchemeMappingActionPopoverContainer;
