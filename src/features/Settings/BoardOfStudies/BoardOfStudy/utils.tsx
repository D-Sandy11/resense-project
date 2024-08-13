import ActionPopover from "@/features/Settings/BoardOfStudies/BoardOfStudy/containers/ActionPopOverContainer";

import { AntdFlex, AntdTag } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";

import {
  IBoardOfStudies,
  IBoardOfStudyType,
  IDropdownDataResponse,
  IFaculty,
} from "@/features/Settings/BoardOfStudies/BoardOfStudies";
import { DELETE, EDIT } from "@/features/Settings/BoardOfStudies/BoardOfStudy/constant";

export const updatedInitialValues = (boardOfStudyData: IBoardOfStudyType | undefined) => ({
  name: boardOfStudyData?.name,
  code: boardOfStudyData?.code,
  faculty_of_study_uid: boardOfStudyData?.faculty_of_study_uid,
  subfaculty_of_study: boardOfStudyData?.subfaculty_of_study,
});

export const boardOfStudiesColumns = () => [
  {
    title: translator("settings.boardOfStudies.name"),
    dataIndex: ["attributes", "name"],
    key: "name",
  },
  {
    title: translator("settings.boardOfStudies.code"),
    dataIndex: ["attributes", "code"],
    key: "code",
  },
  {
    title: translator("settings.boardOfStudies.facultyOfStudy"),
    dataIndex: ["attributes", "faculty_of_study"],
    key: "faculty_of_study",
  },
  {
    title: translator("settings.boardOfStudies.subFacultyOfStudy"),
    dataIndex: ["attributes", "subfaculty_of_study"],
    key: "subfaculty_of_study",
    render: (subfaculty_of_study: string[]) => (
      <AntdFlex wrap gap="small">
        {subfaculty_of_study.map((subFaculty, index) => (
          <AntdTag key={index} className="m-0">
            {subFaculty}
          </AntdTag>
        ))}
      </AntdFlex>
    ),
  },

  {
    title: translator("settings.boardOfStudies.action"),
    dataIndex: "action",
    key: "action",
    render: (_: string, record: IBoardOfStudies) => {
      return <ActionPopover item={record} />;
    },
  },
];

export const boardOfStudiesActionList = (is_editable: boolean, is_deletable: boolean): IAction[] => {
  const actions = [];

  if (is_editable) {
    actions.push({
      key: EDIT,
      value: "modal.edit",
      modalTitle: "settings.boardOfStudies.modalTitle.edit",
    });
  }

  if (is_deletable) {
    actions.push({
      key: DELETE,
      value: "modal.delete",
      modalTitle: "settings.boardOfStudies.modalTitle.delete",
    });
  }
  return actions;
};

export const mapFaculty = (dropdownData: IDropdownDataResponse): Array<{ value: string; label: string }> => {
  return (
    dropdownData?.data?.faculty?.map((level: IFaculty) => ({
      value: level.value,
      label: level.label,
    })) || []
  );
};

export const initialValue: IBoardOfStudyType = {
  name: "",
  code: "",
  faculty_of_study_uid: "",
  subfaculty_of_study: [],
};
