/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { AntdDivider, AntdFlex, AntdForm, AntdTypography } from "@/core/AntdWrappers";
import { CustomEditableRowTable } from "@/shared/CustomEditableRowTable";
import {
  affiliationTypeColumn,
  intakeInformationColumn,
  validateDetailsWithRequiredVal,
} from "@/features/Settings/Programs/utils";
import { FORM_KEYS } from "../../constants";

const { PROGRAM_AFFILIATION, PROGRAM_INTAKE } = FORM_KEYS;

const BatchWiseInfoModal: React.FC<any> = ({
  form,
  handleSave,
  commencementYearData,
  affiliationTypeData,
  isViewMode,
  isDraft,
  handleDelete,
}) => {
  return (
    <>
      <AntdFlex vertical={true} gap={20} className="px-0.5">
        <AntdTypography.Text className="fs-5 fw-medium">Intake Information</AntdTypography.Text>
        <AntdForm.Item
          name={PROGRAM_INTAKE}
          rules={
            isViewMode
              ? []
              : [
                  {
                    validator: validateDetailsWithRequiredVal(
                      PROGRAM_INTAKE,
                      intakeInformationColumn(commencementYearData),
                    ),
                  },
                ]
          } //isDraft
        >
          <CustomEditableRowTable
            initialDataSource={form.getFieldValue(PROGRAM_INTAKE)}
            dataSource={form.getFieldValue(PROGRAM_INTAKE)}
            columns={intakeInformationColumn(commencementYearData)}
            handleSave={(row) => handleSave(row, PROGRAM_INTAKE)}
            handleDelete={(row: any) => handleDelete(row, PROGRAM_INTAKE)}
            showActions={false}
            enableRowSelection={false}
            showAddItem={false}
            isViewMode={isViewMode}
            isMappedWithBosProgram={false}
          />
        </AntdForm.Item>
      </AntdFlex>

      <AntdDivider />

      <AntdFlex vertical={true} gap={20} className="px-0.5">
        <AntdTypography.Text className="fs-5 fw-medium">Affiliation Type</AntdTypography.Text>
        <AntdForm.Item
          name={PROGRAM_AFFILIATION}
          rules={
            isViewMode || isDraft
              ? []
              : [
                  {
                    validator: validateDetailsWithRequiredVal(
                      PROGRAM_AFFILIATION,
                      affiliationTypeColumn(commencementYearData, affiliationTypeData),
                    ),
                  },
                ]
          }
        >
          <CustomEditableRowTable
            initialDataSource={form.getFieldValue(PROGRAM_AFFILIATION)}
            dataSource={form.getFieldValue(PROGRAM_AFFILIATION)}
            columns={affiliationTypeColumn(commencementYearData, affiliationTypeData)}
            handleSave={(row) => handleSave(row, PROGRAM_AFFILIATION)}
            handleDelete={(row: any) => handleDelete(row, PROGRAM_AFFILIATION)}
            showActions={false}
            enableRowSelection={false}
            showAddItem={false}
            isViewMode={isViewMode}
            isMappedWithBosProgram={false}
          />
        </AntdForm.Item>
      </AntdFlex>
    </>
  );
};

export default BatchWiseInfoModal;
