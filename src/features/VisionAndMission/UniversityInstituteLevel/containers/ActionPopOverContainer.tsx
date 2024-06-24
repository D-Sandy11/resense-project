import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { skipToken } from "@reduxjs/toolkit/query";

import UniversityDeleteModal from "@/features/VisionAndMission/UniversityInstituteLevel/components/UniversityDeleteModal";
import UniversityComponentModal from "@/features/VisionAndMission/UniversityInstituteLevel/components/UniversityComponentModal";

import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import {
  useAcademicListQuery,
  useDeleteUniversityOrInstituteMutation,
  useEducationaUnitListQuery,
  useFreezeUniversityOrInstituteMutation,
  useShowUniversityOrInstituteQuery,
  useUpdateUniversityOrInstituteMutation,
} from "@/features/VisionAndMission/UniversityInstituteLevel/api";
import {
  initialValues,
  universityActionList,
  validationSchema,
} from "@/features/VisionAndMission/UniversityInstituteLevel/utils";

import { FREEZE, DELETE, EDIT, UNFREEZE } from "@/features/VisionAndMission/contants";
import {
  IActionPopoverContainerUniversityProps,
  IFreezeRequest,
  ISelctListProps,
  IVisionAndMission,
  IVisionAndMissionAttributes,
  IMissionComponent,
} from "@/features/VisionAndMission/UniversityInstituteLevel/univerisity";

const UniversityActionPopOver: React.FC<IActionPopoverContainerUniversityProps> = ({ item }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [selectedAction, setSelectedAction] = useState<string>("");
  const [components, setComponents] = useState<IMissionComponent[]>([{ label: "1", description: "" }]);
  const [selectedEducationalist, setSelectedEducationalist] = useState<string>("");
  const [selectedEducationalistLabel, setSelectedEducationalistLabel] = useState<string>("");

  const [updateUniversity] = useUpdateUniversityOrInstituteMutation();
  const [deleteUniversity] = useDeleteUniversityOrInstituteMutation();
  const [freezeUniversity] = useFreezeUniversityOrInstituteMutation();
  const { data: showUniversityData, refetch } = useShowUniversityOrInstituteQuery(
    isModalOpen ? { uid: item.attributes.uid } : skipToken,
  );
  const { data: academicYearData } = useAcademicListQuery(
    isModalOpen ? { edu_unit_uid: item.attributes.edu_unit_uid } : skipToken,
  );
  const { data: educationaListData } = useEducationaUnitListQuery();

  const permissions = {
    can_update: item.attributes.can_update,
    can_freeze: item.attributes.can_freeze,
    can_unfreeze: item.attributes.can_unfreeze,
    can_delete: item.attributes.can_delete,
  };

  const actionListArray = universityActionList(permissions);

  const isDeleteAction = selectedAction === DELETE;
  const isFreezeAction = selectedAction === FREEZE;
  const isunFreezeAction = selectedAction === UNFREEZE;

  useEffect(() => {
    if (isModalOpen) {
      fetchEducationalUnitLabel();
      refetch();
    }
  }, [isModalOpen, refetch]);

  useEffect(() => {
    if (showUniversityData) {
      setComponents(showUniversityData.data.attributes.mission_components);
    }
  }, [showUniversityData]);

  const fetchEducationalUnitLabel = async () => {
    const unit = educationaListData?.edu_unit_list.find((unit) => unit.value === item.attributes.edu_unit_uid);
    if (unit) {
      setSelectedEducationalistLabel(unit.label);
    }
  };

  const handleEducationalistChange = (value: string, option: ISelctListProps) => {
    formik.setFieldValue("educationalist", value);
    setSelectedEducationalist(value);
    setSelectedEducationalistLabel(option.label);
  };

  const handleOnUpdate = async (values: IVisionAndMissionAttributes) => {
    const universityData: IVisionAndMission = {
      vision_and_mission: {
        ...values,
        mission_components: components,
      },
    };

    const response = await updateUniversity({
      id: item.attributes.uid,
      data: universityData,
    });

    const { data } = response;

    if (data?.success) {
      toggleModal();
      formik.resetForm();
    }
  };

  const handleOnDelete = async () => {
    const response = await deleteUniversity(item.attributes.uid);
    const { data } = response;
    data?.success && toggleModal();
  };

  const handleOnFreeze = async () => {
    const freezeStatus: IFreezeRequest = {
      vision_and_mission: {
        is_freeze: true,
      },
    };

    const response = await freezeUniversity({
      id: item.attributes.uid,
      data: freezeStatus,
    });

    const { data } = response;
    if (data?.success) {
      toggleModal();
      formik.resetForm();
    }
  };

  const handleOnUnFreeze = async () => {
    const freezeStatus: IFreezeRequest = {
      vision_and_mission: {
        is_freeze: false,
      },
    };

    const response = await freezeUniversity({
      id: item.attributes.uid,
      data: freezeStatus,
    });

    const { data } = response;
    if (data?.success) {
      toggleModal();
      formik.resetForm();
    }
  };

  const handleOnSubmit = (values: IVisionAndMissionAttributes) => {
    switch (selectedAction) {
      case EDIT:
        return handleOnUpdate(values as IVisionAndMissionAttributes);
      case FREEZE:
        return handleOnFreeze();
      case UNFREEZE:
        return handleOnUnFreeze();
      case DELETE:
        return handleOnDelete();
      default:
        break;
    }
  };

  const universityValues = {
    ...showUniversityData?.data?.attributes,
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: showUniversityData ? universityValues : initialValues,
    validationSchema: selectedAction === EDIT && validationSchema,
    onSubmit: (values) => handleOnSubmit(values as IVisionAndMissionAttributes),
  });

  const handleAddComponent = () => {
    const newComponent: IMissionComponent = {
      uid: Math.random().toString(8),
      label: (components.length + 1).toString(),
      description: "",
      is_removable: false,
    };
    setComponents([...components, newComponent]);
    formik.setFieldValue("mission_components", [...components, newComponent]);
  };

  const handleRemoveComponent = (id: string) => {
    const newComponents = components.filter((component) => component.label !== id);

    const updatedComponents = newComponents.map((component, index) => ({
      ...component,
      label: String(index + 1),
    }));

    setComponents(updatedComponents);
    formik.setFieldValue("mission_components", updatedComponents);
  };

  const handleComponentChange = (id: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const newComponents = components.map((component) =>
      component.label === id ? { ...component, description: event.target.value } : component,
    );
    setComponents(newComponents);
    formik.setFieldValue("mission_components", newComponents);
  };

  return (
    <CustomActionPopoverComponent
      formik={formik}
      actionListArray={actionListArray}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isModalOpen}
      isPrimaryButtonDisabled={
        !isDeleteAction && !isFreezeAction && !isunFreezeAction && !(formik.isValid && formik.dirty)
      }
      toggleModal={toggleModal}
      className="full-screen-modal"
    >
      {selectedAction === EDIT ? (
        <UniversityComponentModal
          formik={formik}
          components={components}
          fromYearList={academicYearData?.data?.from_year || []}
          selectedAction={selectedAction}
          handleAddComponent={handleAddComponent}
          handleRemoveComponent={handleRemoveComponent}
          handleComponentChange={handleComponentChange}
          handleEducationalistChange={handleEducationalistChange}
          selectedEducationalist={selectedEducationalist}
          selectedEducationalistLabel={selectedEducationalistLabel}
        />
      ) : (
        <UniversityDeleteModal
          item={item}
          components={components}
          selectedEducationalistLabel={selectedEducationalistLabel}
        />
      )}
    </CustomActionPopoverComponent>
  );
};

export default UniversityActionPopOver;
