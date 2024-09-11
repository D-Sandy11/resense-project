import CourseCategoryActionPopOver from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/containers/CourseCategoryActionPopOver";

import translator from "@/i18n/translator";

import { DELETE, EDIT } from "@/features/Academics/CourseManagement/constants";
import {
  ICourseCategoryColumns,
  ICourseCategoryData,
  ICourseCategoryType,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { RIGHT } from "@/shared/CustomColumnSelector/constants";

export const updatedInitialValues = (courseCategoryData: ICourseCategoryType | undefined) => ({
  name: courseCategoryData?.name,
  subfaculty_key: courseCategoryData?.subfaculty_key,
});

const onCellStyle = (minWidth: number) => ({
  onCell: () => ({
    style: {
      minWidth: minWidth,
    },
  }),
});

export const categoryColumns: () => ICourseCategoryColumns[] = () => [
  {
    title: translator("courseMaster.category.course_category"),
    dataIndex: ["attributes", "name"],
    key: "course_category",
    ...onCellStyle(980),
  },
  {
    title: translator("courseMaster.action"),
    dataIndex: "action",
    key: "action",
    fixed: RIGHT,
    ...onCellStyle(60),
    render: (_: string, record: ICourseCategoryData) => <CourseCategoryActionPopOver item={record} />,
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
