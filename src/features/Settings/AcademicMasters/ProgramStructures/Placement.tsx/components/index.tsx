import React from "react";
import { useEffect, useMemo } from "react";

import { AntdCol, AntdForm, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";

import {
  ayInitialValues,
  newColumns,
} from "@/features/Settings/AcademicMasters/ProgramStructures/Placement.tsx/containers/index";

import { STARTTERMNUMBER } from "@/features/Settings/AcademicMasters/ProgramStructures/constants";
import { IPlacementProps } from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";

const Placement: React.FC<IPlacementProps> = ({
  handleOnSubmit,
  form,
  formName,
  placementData,
  onTermDataChange,
  name,
  aePattern,
  selctedAction,
}) => {
  //  The startTermNumber doesnt increase when we pass the placementData to it
  const { columns, termData } = useMemo(
    () => newColumns(STARTTERMNUMBER, aePattern, selctedAction),
    [placementData, aePattern, selctedAction],
  );

  useEffect(() => {
    onTermDataChange(termData);
  }, [termData, onTermDataChange]);

  return (
    <AntdForm initialValues={ayInitialValues} form={form} name={formName} onFinish={handleOnSubmit}>
      <AntdRow>
        <AntdCol>
          <CustomAsteriskMark value={translator("settings.academicMasters.programStructure.name")}></CustomAsteriskMark>
          <AntdTypography className="pb-1.5">{name}</AntdTypography>
        </AntdCol>
      </AntdRow>
      <AntdRow>
        <AntdCol>
          <CustomTable
            dataSource={placementData}
            columns={columns}
            isPagination={false}
            className="custom-bordered-table"
          />
        </AntdCol>
      </AntdRow>
    </AntdForm>
  );
};

export default Placement;
