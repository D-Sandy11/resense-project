/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { CustomEditableRowTable } from "@/shared/CustomEditableRowTable";
import { AntdCol, AntdDivider, AntdFlex, AntdForm, AntdRadio, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import {
  qualificationTitlecolumns,
  advanceQualificationTitleColumns,
  validateDetails,
} from "@/features/Settings/Programs/utils";
import { FORM_KEYS, SELECTED_PROGRAM_TYPE } from "@/features/Settings/Programs/constants";

const { HONORS, DOUBLE_MINOR, MULTIPLE_EXIT, YEARS_DATA } = FORM_KEYS;

const QualificationModal: React.FC<any> = ({
  form,
  selectedProgramType,
  aePatternData,
  additionalProgramList,
  handleSave,
  handleDelete,
  isViewMode,
  yearRadioValues,
  handleYearRadioChange,
  multipleExit,
  setMultipleExit,
  isDraft,
}) => {
  return (
    <>
      <AntdFlex vertical>
        <AntdFlex vertical gap={22}>
          <AntdFlex className="p-0.5 text-bg-light">
            <AntdTypography.Text className="fs-5 text-primary fw-bold">
              Section A - Basic Qualification Title{" "}
            </AntdTypography.Text>
          </AntdFlex>

          <AntdFlex vertical className="px-0.5">
            <AntdRow gutter={20}>
              <AntdCol span={4}>
                <AntdTypography.Text className="fs-5 fw-medium">Multiple Exit</AntdTypography.Text>
              </AntdCol>
              <AntdCol span={4}>
                <AntdForm.Item
                  name={MULTIPLE_EXIT}
                  rules={[
                    {
                      required: true,
                      message: "Please select multiple Exit.",
                    },
                  ]}
                >
                  <AntdRadio.Group value={multipleExit} onChange={(e) => setMultipleExit(e.target.value)}>
                    <AntdRadio value={"a_yes"}>{"Yes"}</AntdRadio>
                    <AntdRadio value={"b_no"}>{"No"}</AntdRadio>
                  </AntdRadio.Group>
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </AntdFlex>
        <AntdDivider />

        {/* CustomEditableRowTable based on Multiple Exit */}
        {multipleExit === "b_no" ? (
          <AntdForm.Item
            name={YEARS_DATA}
            rules={isViewMode || isDraft ? [] : [{ validator: validateDetails(YEARS_DATA) }]}
          >
            <CustomEditableRowTable
              initialDataSource={[]}
              dataSource={form.getFieldValue(YEARS_DATA)}
              columns={qualificationTitlecolumns(selectedProgramType, additionalProgramList, multipleExit)}
              handleSave={(row) => handleSave(row, YEARS_DATA)}
              handleDelete={(row: any) => handleDelete(row, YEARS_DATA)}
              isViewMode={isViewMode}
            />
          </AntdForm.Item>
        ) : (
          <>
            {aePatternData?.map((item: any, index: any) => {
              const fieldName = `${index + 1}`;
              const radioFieldName = `yearRadio${index + 1}`;
              const radioValue = yearRadioValues[radioFieldName];
              const isLastIndex = index === aePatternData.length - 1;

              return (
                <React.Fragment key={fieldName}>
                  <AntdFlex vertical className="px-0.5">
                    <AntdRow gutter={16}>
                      <AntdCol span={4}>
                        <AntdTypography.Text className="fs-5 fw-medium">{item.class_name}</AntdTypography.Text>
                      </AntdCol>
                      <AntdCol span={4}>
                        <AntdForm.Item name={radioFieldName} rules={[]}>
                          <AntdRadio.Group
                            value={radioValue}
                            onChange={(e) => handleYearRadioChange(index, e.target.value)}
                          >
                            <AntdRadio value={"a_yes"}>{"Yes"}</AntdRadio>
                            <AntdRadio value={"b_no"}>{"No"}</AntdRadio>
                          </AntdRadio.Group>
                        </AntdForm.Item>
                      </AntdCol>
                    </AntdRow>
                  </AntdFlex>

                  <AntdForm.Item name={fieldName} rules={[]} hidden={radioValue === "b_no"} className="mb-0">
                    <CustomEditableRowTable
                      initialDataSource={form.getFieldValue(fieldName)}
                      dataSource={form.getFieldValue(fieldName)}
                      columns={qualificationTitlecolumns(
                        selectedProgramType,
                        additionalProgramList,
                        multipleExit,
                        isLastIndex,
                      )}
                      handleSave={(row) => handleSave(row, fieldName)}
                      handleDelete={(row: any) => handleDelete(row, fieldName)}
                      isViewMode={isViewMode}
                    />
                  </AntdForm.Item>
                  <AntdDivider />
                </React.Fragment>
              );
            })}
          </>
        )}

        {/* Section B - Advance Qualification Title */}
        <AntdFlex vertical gap={22}>
          <AntdFlex className="p-0.5 text-bg-light">
            <AntdTypography.Text className="fs-5 text-primary fw-bold">
              Section B - Advance Qualification Title{" "}
            </AntdTypography.Text>
          </AntdFlex>

          <AntdFlex vertical className="px-0.5" gap={20}>
            <AntdTypography.Text className="fs-5 fw-medium">Honors </AntdTypography.Text>

            <AntdForm.Item name={HONORS} rules={isViewMode || isDraft ? [] : [{ validator: validateDetails(HONORS) }]}>
              <CustomEditableRowTable
                initialDataSource={form.getFieldValue(HONORS)}
                dataSource={form.getFieldValue(HONORS)}
                columns={advanceQualificationTitleColumns(HONORS, additionalProgramList)}
                handleSave={(row) => handleSave(row, HONORS)}
                handleDelete={(row: any) => handleDelete(row, HONORS)}
                isViewMode={isViewMode}
              />
            </AntdForm.Item>
          </AntdFlex>
          <AntdDivider className="m-0" />

          {/* Double Minor Section */}
          {selectedProgramType == SELECTED_PROGRAM_TYPE.MAJOR_MINOR && (
            <>
              <AntdFlex vertical gap={22} className="px-0.5">
                <AntdTypography.Text className="fs-5 fw-medium">Double Minor </AntdTypography.Text>

                <AntdForm.Item name={DOUBLE_MINOR} rules={[]}>
                  <CustomEditableRowTable
                    initialDataSource={form.getFieldValue(DOUBLE_MINOR)}
                    dataSource={form.getFieldValue(DOUBLE_MINOR)}
                    columns={advanceQualificationTitleColumns(DOUBLE_MINOR, additionalProgramList)}
                    handleSave={(row) => handleSave(row, DOUBLE_MINOR)}
                    handleDelete={(row: any) => handleDelete(row, DOUBLE_MINOR)}
                    isViewMode={isViewMode}
                  />
                </AntdForm.Item>
              </AntdFlex>
            </>
          )}
        </AntdFlex>
      </AntdFlex>
    </>
  );
};

export default QualificationModal;
