import CourseCategoryActionPopOver from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/containers/CourseCategoryActionPopOver";

import translator from "@/i18n/translator";
import { DELETE, EDIT } from "@/features/Academics/CourseManagement/constants";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";

import {
  ICourseCategoryColumns,
  ICourseCategoryData,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";

export const categoryColumns: () => ICourseCategoryColumns[] = () => [
  {
    title: translator("courseMaster.category.course_category"),
    dataIndex: ["attributes", "name"],
    key: "course_category",
  },
  {
    title: translator("courseMaster.action"),
    dataIndex: "action",
    key: "action",
    fixed: RIGHT,
    render: (_: string, record: ICourseCategoryData) => <CourseCategoryActionPopOver item={record} />,
  },
];

export const programActionList = () => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "courseMaster.category.editModalTitle",
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "courseMaster.category.deleteModalTitle",
  },
];

export const tableColumns = [
  {
    title: "Course Category",
    dataIndex: ["name"],
    key: "name",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },
];
