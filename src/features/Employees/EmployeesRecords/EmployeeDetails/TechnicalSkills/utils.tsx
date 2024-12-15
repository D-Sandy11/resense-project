import translator from "@/i18n/translator";
import TechnicalSkillActionPopOver from "./Container/TechnicalSkillActionPopover";
import DownloadDocument from "./Component/DownloadDocument";
import { ITechnicalSkillMeta } from "../EmployeeDetails";
import { IprogramActionList } from "./TechnicalSkill";
import { DELETE, EDIT, FREEZE, VERIFY } from "./constants";

export const technicalSkillsColumns = () => {
  const baseColumns = [
    {
      title: translator("employee.technicalSkill.skillOrTechnology"),
      dataIndex: ["attributes", "name"],
      key: "name",
    },
    {
      title: translator("employee.technicalSkill.level"),
      dataIndex: ["attributes", "level"],
      key: "level",
    },
    {
      title: translator("employee.technicalSkill.description"),
      dataIndex: ["attributes", "description"],
      key: "description",
    },
    {
      title: translator("employee.technicalSkill.document"),
      dataIndex: ["attributes", "number_of_documents"],
      key: "number_of_documents",
      render: (_: string, record: ITechnicalSkillMeta) => {
        return <>{record?.attributes?.number_of_documents ? <DownloadDocument item={record} /> : "NA"}</>;
      },
    },
    {
      title: translator("employee.technicalSkill.action"),
      dataIndex: "action",
      key: "action",
      render: (_: string, record: ITechnicalSkillMeta) => <TechnicalSkillActionPopOver item={record} />,
    },
  ];
  return baseColumns;
};

export const programActionList = ({ isVerified, isFreeze }: IprogramActionList) => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "employee.technicalSkill.editModalTitle",
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "employee.technicalSkill.deleteModalTitle",
  },
  {
    key: VERIFY,
    value: !isVerified ? "modal.verify" : "modal.verified",
    modalTitle: "employee.technicalSkill.verifyModalTitle",
  },
  {
    key: FREEZE,
    value: !isFreeze ? "modal.freeze" : "modal.unfreeze",
    modalTitle: "employee.technicalSkill.freezeModalTitle",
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
