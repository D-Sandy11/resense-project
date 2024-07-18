import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { skipToken } from "@reduxjs/toolkit/query";

import DepartmentComponentModal from "@/features/VisionAndMission/DepartmentLevel/components/DepartmentComponentModal";
import DepartmentDeleteModal from "@/features/VisionAndMission/DepartmentLevel/components/DepartmentDeleteModal";

import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import {
  useAcademicListQuery,
  useDeleteDepartmentMutation,
  useEducationaUnitListQuery,
  useFreezeDepartmentMutation,
  useShowDepartmentQuery,
  useUpdateDepartmentMutation,
} from "@/features/VisionAndMission/DepartmentLevel/api";

import {
  initialValues,
  departmentActionList,
  validationSchema,
} from "@/features/VisionAndMission/DepartmentLevel/utils";

import { FREEZE, DELETE, EDIT, UNFREEZE } from "@/features/VisionAndMission/contants";
import {
  IActionPopoverContainerDepartmentProps,
  IFreezeRequest,
  ISelctListProps,
  IVisionAndMission,
  IVisionAndMissionAttributes,
  IMissionComponent,
  IDepartmentListProps,
  IEducationalProps,
} from "@/features/VisionAndMission/DepartmentLevel/department";

const DepartmentActionPopOver: React.FC<IActionPopoverContainerDepartmentProps> = ({ item }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [selectedAction, setSelectedAction] = useState<string>("");
  const [components, setComponents] = useState<IMissionComponent[]>([{ label: "1", description: "" }]);
  const [selectedEducationalist, setSelectedEducationalist] = useState<string>("");
  const [selectedEducationalistLabel, setSelectedEducationalistLabel] = useState<string>("");

  const { data: educationaListData } = useEducationaUnitListQuery();
  const [selectedDepartmentLabel, setSelectedDepartmentLabel] = useState<string>("");
  const [selectedDepartmentValue, setSelectedDepartmentValue] = useState<string>("");

  const [updateDepartment] = useUpdateDepartmentMutation();
  const [deleteDepartment] = useDeleteDepartmentMutation();
  const [freezeDepartment] = useFreezeDepartmentMutation();

  const { data: showUniversityData, refetch } = useShowDepartmentQuery(
    isModalOpen ? { uid: item.attributes.uid, dept_uid: item.attributes.dept_uid } : skipToken,
  );

  const { data: academicYearData } = useAcademicListQuery(
    isModalOpen
      ? selectedEducationalist && selectedDepartmentValue
        ? { edu_unit_uid: selectedEducationalist, dept_uid: selectedDepartmentValue }
        : selectedEducationalist
          ? { edu_unit_uid: selectedEducationalist }
          : {}
      : skipToken,
  );

  const [departments, setDepartments] = useState<IDepartmentListProps[]>([]);

  const handleEduUnitChange = (value: string, option: IEducationalProps) => {
    handleEducationalistChange(value, option);
    const selectedUnit = educationaListData?.edu_unit_list.find((unit) => unit.value === value);
    setDepartments(selectedUnit ? selectedUnit?.departments : []);
  };

  const handleDepartmentChange = (value: string, option: IDepartmentListProps) => {
    formik.setFieldValue("department", value);
    setSelectedDepartmentLabel(option.label);
    setSelectedDepartmentValue(value);
  };

  const handleEducationalistChange = (value: string, option: ISelctListProps) => {
    formik.setFieldValue("educationalist", value);
    setSelectedEducationalist(value);
    setSelectedEducationalistLabel(option.label);
  };

  const permissions = {
    can_update: item.attributes.can_update,
    can_freeze: item.attributes.can_freeze,
    can_unfreeze: item.attributes.can_unfreeze,
    can_delete: item.attributes.can_delete,
  };

  const actionListArray = departmentActionList(permissions);

  const isDeleteAction = selectedAction === DELETE;
  const isFreezeAction = selectedAction === FREEZE;
  const isunFreezeAction = selectedAction === UNFREEZE;

  useEffect(() => {
    if (isModalOpen) {
      fetchEducationalUnitLabel();
      fetchDepartmentLabel();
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

  const fetchDepartmentLabel = async () => {
    const unit = educationaListData?.edu_unit_list.find((unit) =>
      unit.departments.some((dept) => dept.value === item.attributes.dept_uid),
    );

    if (unit) {
      const department = unit.departments.find((dept) => dept.value === item.attributes.dept_uid);
      if (department) {
        setSelectedDepartmentLabel(department.label);
      }
    }
  };

  const handleOnUpdate = async (values: IVisionAndMissionAttributes) => {
    const universityData: IVisionAndMission = {
      vision_and_mission: {
        ...values,
        mission_components: components,
      },
    };

    const response = await updateDepartment({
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
    const response = await deleteDepartment(item.attributes.uid);
    const { data } = response;
    data?.success && toggleModal();
  };

  const handleOnFreeze = async () => {
    const freezeStatus: IFreezeRequest = {
      vision_and_mission: {
        is_freeze: true,
      },
    };

    const response = await freezeDepartment({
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

    const response = await freezeDepartment({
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

  const departmentValues = {
    ...showUniversityData?.data?.attributes,
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: showUniversityData ? departmentValues : initialValues,
    validationSchema: selectedAction === EDIT && validationSchema,
    onSubmit: (values) => handleOnSubmit(values as IVisionAndMissionAttributes),
  });

  const handleAddComponent = () => {
    const newComponent: IMissionComponent = {
      uid: Math.random().toString(8),
      label: (components.length + 1).toString(),
      description: "",
      is_removable: true,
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
        <DepartmentComponentModal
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
          departments={departments}
          selectedDepartmentLabel={selectedDepartmentLabel}
          selectedDepartmentValue={selectedDepartmentValue}
          handleEduUnitChange={handleEduUnitChange}
          handleDepartmentChange={handleDepartmentChange}
        />
      ) : (
        <DepartmentDeleteModal
          item={item}
          components={components}
          selectedEducationalistLabel={selectedEducationalistLabel}
          selectedDepartmentLabel={selectedDepartmentLabel}
        />
      )}
    </CustomActionPopoverComponent>
  );
};

export default DepartmentActionPopOver;
