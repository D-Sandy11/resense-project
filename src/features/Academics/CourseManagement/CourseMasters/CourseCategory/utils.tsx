import CourseCategoryActionPopOver from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/containers/CourseCategoryActionPopOver";

import translator from "@/i18n/translator";

import { DELETE, EDIT } from "@/features/Academics/CourseManagement/constants";
import {
  ICourseCategoryData,
  ICourseCategoryType,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";

export const updatedInitialValues = (courseCategoryData: ICourseCategoryType | undefined) => ({
  name: courseCategoryData?.name,
  subfaculty_key: courseCategoryData?.subfaculty_key,
});

export const categoryColumns = () => [
  {
    title: translator("courseMaster.category.course_category"),
    dataIndex: ["attributes", "name"],
    key: "course_category",
  },
  {
    title: translator("courseMaster.action"),
    dataIndex: "action",
    key: "action",
    render: (_: string, record: ICourseCategoryData) =>
      record.attributes.is_deletable ? <CourseCategoryActionPopOver item={record} /> : "",
  },
];

export const initialValue: ICourseCategoryType = {
  name: "",
  subfaculty_key: "",
};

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
