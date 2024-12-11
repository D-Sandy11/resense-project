import translator from "@/i18n/translator";

export const technicalSkillsColumns = () => {
  const baseColumns = [
    {
      title: translator("Skill/Technology"),
      dataIndex: "skill",
      key: "skill",
    },
    {
      title: translator("Level"),
      dataIndex: "level",
      key: "level",
    },
    {
      title: translator("Description"),
      dataIndex: "description",
      key: "description",
    },
    {
      title: translator("Document"),
      dataIndex: "document",
      key: "document",
    },
    {
      title: translator("Action"),
      dataIndex: "action",
      key: "action",
    },
  ];
  return baseColumns;
};
