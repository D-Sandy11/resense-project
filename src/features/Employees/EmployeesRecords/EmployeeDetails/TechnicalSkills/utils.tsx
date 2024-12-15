import translator from "@/i18n/translator";
import TechnicalSkillActionPopOver from "./Container/TechnicalSkillActionPopover";
import DownloadDocument from "./Component/DownloadDocument";
import { ITechnicalSkillMeta } from "../EmployeeDetails";
import { IprogramActionList } from "./TechnicalSkill";
import { DELETE, EDIT, FREEZE, VERIFY } from "./constants";

export const technicalSkillsColumns = () => {
  const baseColumns = [
    {
      title: translator("Skill/Technology"),
      dataIndex: ["attributes", "name"],
      key: "name",
    },
    {
      title: translator("Level"),
      dataIndex: ["attributes", "level"],
      key: "level",
    },
    {
      title: translator("Description"),
      dataIndex: ["attributes", "description"],
      key: "description",
    },
    {
      title: translator("Document"),
      dataIndex: ["attributes", "number_of_documents"],
      key: "number_of_documents",
      render: (_: string, record: ITechnicalSkillMeta) => {
        return <>{record?.attributes?.number_of_documents ? <DownloadDocument item={record} /> : "NA"}</>;
      },
    },
    {
      title: translator("courseMaster.action"),
      dataIndex: "action",
      key: "action",
      render: (_: string, record: ITechnicalSkillMeta) => <TechnicalSkillActionPopOver item={record} />,
    },
  ];
  return baseColumns;
};

export const programActionList = ({ isVerified, isFreeze }: IprogramActionList) => [
  {
    key: EDIT, //TODO
    value: "modal.edit",
    modalTitle: "Update Technical Skill", //TODO
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "Delete Technical Skill", //TODO
  },
  {
    key: VERIFY, //TODO
    value: !isVerified ? "modal.verify" : "modal.verified",
    modalTitle: "Verify Technical Skill", //TODO
  },
  {
    key: FREEZE, //TODO
    value: !isFreeze ? "modal.freeze" : "modal.unfreeze",
    modalTitle: "Freeze Technical Skill", //TODO
  },
];

export const tableColumns = [
  {
    title: "Name",
    dataIndex: ["name"],
    key: "name",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },

  {
    title: "Level",
    dataIndex: ["level"],
    key: "level",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },

  {
    title: "Description",
    dataIndex: ["description"],
    key: "description",
    fixed: "left",
    width: 150,
    checked: true,
    visibility: "freeze",
    render: (text: string) => text || "_",
  },
];
