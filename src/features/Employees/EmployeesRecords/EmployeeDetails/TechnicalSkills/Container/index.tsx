import { useState } from "react";

import { AntdButton, AntdFlex, AntdRow } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
// import { CustomTable } from "@/shared/CustomTable";
// import { technicalSkillsColumns } from "../utils";
import TechnicalSkillComponent from "../Component";

// const data = [
//   {
//     skill: "skill",
//     level: "level",
//     description: "description",
//     document: "document",
//     action: "action",
//   },
//   {
//     skill: "skill",
//     level: "level",
//     description: "description",
//     document: "document",
//     action: "action",
//   },
// ];

export default function TechnicalSkillContainer() {
  const [isOpenTechnicalSkillModal, openTechnicalSkillModal] = useState(false);
  return (
    <AntdFlex vertical className="wp100">
      <AntdRow>
        <AntdButton type="primary" onClick={() => openTechnicalSkillModal(true)}>
          {translator("employee.technicalSkill.createButton")}
        </AntdButton>
      </AntdRow>
      <AntdRow>
        {/* <CustomTable dataSource={data} columns={technicalSkillsColumns()} /> */}
        <TechnicalSkillComponent isOpenTechnicalSkillModal={isOpenTechnicalSkillModal} />
      </AntdRow>
    </AntdFlex>
  );
}
