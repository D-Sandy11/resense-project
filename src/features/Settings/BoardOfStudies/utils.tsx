import translator from "@/i18n/translator";
import { IBoardOfStudies } from "./BoardOfStudies";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import { DELETE, EDIT } from "../constants";
import ActionPopover from "./containers/ActionPopOverContainer";

export const mock_data = [
  {
    id: "62",
    type: "xyz",
    attributes: {
      uid: "21672438-e5d6-4008-925b-d0635579e8e3",
      name: "BOS 1",
      code: "UN",
      faculty_of_study: "faculty_of_study",
      sub_faculty_of_study: {
        data: [
          {
            id: "1",
            type: "sub_faculty",
            attributes: {
              subfaculty_key: "management",
              is_disable: true,
            },
          },
          {
            id: "2",
            type: "sub_faculty",
            attributes: {
              subfaculty_key: "commerce",
              is_disable: true,
            },
          },
        ],
      },
      is_editable: true,
      is_deletable: true,
    },
  },
];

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
    dataIndex: ["attributes", "facultyOfStudy"],
    key: "facultyOfStudy",
  },
  {
    title: translator("settings.boardOfStudies.subFacultyOfStudy"),
    dataIndex: ["attributes", "subFacultyOfStudy"],
    key: "subFacultyOfStudy",
  },

  {
    title: translator("employeeMasters.action"),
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
