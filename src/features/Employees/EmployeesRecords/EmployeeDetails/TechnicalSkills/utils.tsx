import translator from "@/i18n/translator";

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
