import * as Yup from "yup";

import ActionPopover from "@/features/Settings/AcademicMasters/FacultyOfStudy/containers/ActionPopover";
import { AntdFlex, AntdTag } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import {
  IFacultyData,
  IfacultyAndSubFacultyDetails,
  ISubFacultyAttributes,
} from "@/features/Settings/AcademicMasters/FacultyOfStudy/faculty";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import { DELETE, EDIT } from "@/features/Settings/constants";
import { ISystemConstantsData } from "@/shared/SystemConstant/systemConstant";

export const facultyInitialValues: IfacultyAndSubFacultyDetails = {
  facultyOfStudy: "",
  subFacultyOfStudy: [],
};

export const updateFacultyInitialValues = (name: string, subFacultyOfStudy: string[]) => {
  return { facultyOfStudy: name, subFacultyOfStudy: subFacultyOfStudy };
};

export const validationSchema = Yup.object({
  facultyOfStudy: Yup.string()
    .min(3, "settings.academicMasters.facultyOfStudy.minCharactersRequired")
    .required("settings.academicMasters.facultyOfStudy.facultyRequired"),
  subFacultyOfStudy: Yup.array()
    .of(Yup.string())
    .min(1, "settings.academicMasters.facultyOfStudy.subFacultyMinRequired")
    .required("settings.academicMasters.facultyOfStudy.subFacultyRequired"),
});

//Faculty action list
export const facultyActionList = (isDeletable: boolean = false): IAction[] => {
  const actionList: IAction[] = [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: "settings.academicMasters.facultyOfStudy.editTitle",
    },
    {
      key: DELETE,
      value: "modal.delete",
      modalTitle: "settings.academicMasters.facultyOfStudy.deleteTitle",
    },
  ];

  if (isDeletable) {
    return actionList;
  } else {
    return actionList.filter((ele) => ele.key !== DELETE);
  }
};

//Faculty columns
const facultyColumns = (systemConstants: ISystemConstantsData) => [
  {
    title: translator("settings.academicMasters.facultyOfStudy.facultyColumn"),
    dataIndex: ["attributes", "name"],
    key: "facultyOfStudy",
  },
  {
    title: translator("settings.academicMasters.facultyOfStudy.subFacultyColumn"),
    dataIndex: ["attributes", "sub_faculties"],
    key: "subFacultyOfStudy",
    render: (record: { data: ISubFacultyAttributes[] }) => (
      <AntdFlex wrap gap="small">
        {record?.data?.map((subFaculty, index) => (
          <AntdTag key={index} className="m-0">
            {systemConstants.sub_faculties?.[subFaculty.attributes.subfaculty_key] || "_"}
          </AntdTag>
        ))}
      </AntdFlex>
    ),
  },
  {
    title: translator("settings.academicMasters.facultyOfStudy.actionColumn"),
    key: "action",
    render: (item: IFacultyData) => <ActionPopover item={item.attributes} />,
  },
];

export default facultyColumns;
