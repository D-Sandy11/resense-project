import ElectiveSpecializationActionPopOver from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/containers/ElectiveSpecializationActionPopOver";

import translator from "@/i18n/translator";

import {
  IElectiveSpecializationData,
  IElectiveSpecializationColumns,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { DELETE, EDIT } from "@/features/Academics/CourseManagement/constants";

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

export const tableColumns = [
  {
    title: "Elective Specialization",
    dataIndex: "name",
    key: "name",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },
];
