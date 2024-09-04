/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { AntdDivider, AntdFlex, AntdForm, AntdTypography } from "@/core/AntdWrappers";
import { CustomEditableRowTable } from "@/shared/CustomEditableRowTable";
import { affiliationTypeColumn, intakeInformationColumn, validateDetails } from "@/features/Settings/Programs/utils";
import { FORM_KEYS } from "../../constants";

const { PROGRAM_AFFILIATION, PROGRAM_INTAKE } = FORM_KEYS;

const BatchWiseInfoModal: React.FC<any> = ({
  form,
  handleSave,
  commencementYearData,
  affiliationTypeData,
  isViewMode,
}) => {
  // const initialAffiliationTypeDataSource = [
  //   { key: "1", applicable_from: "2002-2003", affiliation_type: "", applicable_till: "" },
  // ];

  // const initialIntakeInformationDataSource = [
  //   {
  //     applicable_from: "2002-2003",
  //     registration_year_intake: "",
  //     lateral_entry_intake: "",
  //     additional_div_intake: "",
  //     applicable_till: "",
  //   },
  // ];

  return (
    <>
      <AntdFlex vertical={true}>
        <AntdTypography.Text className="fs-5 fw-medium">Intake Information</AntdTypography.Text>
        <AntdForm.Item name={PROGRAM_INTAKE} rules={isViewMode ? [] : [{ validator: validateDetails(PROGRAM_INTAKE) }]}>
          <CustomEditableRowTable
            initialDataSource={form.getFieldValue(PROGRAM_INTAKE)} //initialIntakeInformationDataSource
            columns={intakeInformationColumn(commencementYearData)}
            handleSave={(row) => handleSave(row, PROGRAM_INTAKE)}
            showActions={false}
            enableRowSelection={false}
            showAddItem={false}
            isViewMode={isViewMode}
          />
        </AntdForm.Item>
      </AntdFlex>

      <AntdDivider />

      <AntdFlex vertical={true}>
        <AntdTypography.Text className="fs-5 fw-medium">Affiliation Type</AntdTypography.Text>
        <AntdForm.Item
          name={PROGRAM_AFFILIATION}
          rules={isViewMode ? [] : [{ validator: validateDetails(PROGRAM_AFFILIATION) }]}
        >
          <CustomEditableRowTable
            initialDataSource={form.getFieldValue(PROGRAM_AFFILIATION)} //initialAffiliationTypeDataSource
            columns={affiliationTypeColumn(commencementYearData, affiliationTypeData)}
            handleSave={(row) => handleSave(row, PROGRAM_AFFILIATION)}
            showActions={false}
            enableRowSelection={false}
            showAddItem={false}
            isViewMode={isViewMode}
          />
        </AntdForm.Item>
      </AntdFlex>
    </>
  );
};

export default BatchWiseInfoModal;
