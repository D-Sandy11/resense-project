import ElectiveSpecializationActionPopOver from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/containers/ElectiveSpecializationActionPopOver";

import translator from "@/i18n/translator";

import {
  IElectiveSpecializationType,
  IElectiveSpecializationData,
  IElectiveSpecializationColumns,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { DELETE, EDIT } from "@/features/Academics/CourseManagement/constants";

export const updatedInitialValues = (electiveSpecializationData: IElectiveSpecializationType | undefined) => ({
  name: electiveSpecializationData?.name,
  subfaculty_key: electiveSpecializationData?.subfaculty_key,
});

export const electiveSpecializationColumns: () => IElectiveSpecializationColumns[] = () => [
  {
    title: translator("courseMaster.elective_specialization.elective_specialization"),
    dataIndex: ["attributes", "name"],
    key: "elective_specialization",
  },
  {
    title: translator("courseMaster.action"),
    dataIndex: "action",
    key: "action",
    render: (_: string, record: IElectiveSpecializationData) => <ElectiveSpecializationActionPopOver item={record} />,
  },
];

export const initialValue: IElectiveSpecializationType = {
  name: "",
  subfaculty_key: "",
};

export const programActionList = () => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "courseMaster.elective_specialization.editModalTitle",
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "courseMaster.elective_specialization.deleteModalTitle",
  },
];
