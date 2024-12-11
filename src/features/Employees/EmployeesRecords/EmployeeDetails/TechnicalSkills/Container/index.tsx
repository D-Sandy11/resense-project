import { useState } from "react";

import { AntdButton, AntdCol, AntdFlex, AntdRow } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { CustomTable } from "@/shared/CustomTable";
import { technicalSkillsColumns } from "../utils";
import TechnicalSkillComponent from "../Component";
import { useFetchTechnicalSkillsDataQuery } from "../../api";

export default function TechnicalSkillContainer() {
  const [isOpenTechnicalSkillModal, openTechnicalSkillModal] = useState(false);
  const { data } = useFetchTechnicalSkillsDataQuery({ employee_uid: "67662c5e-5fe2-4695-84a3-888777075258" });
  return (
    <AntdFlex vertical className="wp100">
      <AntdRow>
        <AntdButton type="primary" onClick={() => openTechnicalSkillModal(true)}>
          {translator("employee.technicalSkill.createButton")}
        </AntdButton>
      </AntdRow>
      <AntdRow>
        <AntdCol span={23}>
          <CustomTable isPagination={false} dataSource={data?.data || []} columns={technicalSkillsColumns()} />
          <TechnicalSkillComponent
            isOpenTechnicalSkillModal={isOpenTechnicalSkillModal}
            openTechnicalSkillModal={openTechnicalSkillModal}
          />
        </AntdCol>
      </AntdRow>
    </AntdFlex>
  );
}
