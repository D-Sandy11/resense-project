/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { CustomEditableRowTable } from "@/shared/CustomEditableRowTable";
import { AntdCol, AntdDivider, AntdFlex, AntdForm, AntdRadio, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import {
  qualificationTitlecolumns,
  advanceQualificationTitleColumns,
  validateDetails,
  validateDetails1,
  validateDetailsWithRequiredVal,
} from "@/features/Settings/Programs/utils";
import { FORM_KEYS, SELECTED_PROGRAM_TYPE } from "@/features/Settings/Programs/constants";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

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
  isMappedWithBosProgram,
}) => {
  const getRadioValue = (fieldName: string): string => {
    return yearRadioValues?.[fieldName] || "b_no"; // Default to 'b_no' if undefined
  };

  return (
    <>
      <AntdFlex vertical>
        <AntdFlex vertical gap={20}>
          <AntdFlex className="p-0.5 text-bg-light">
            <AntdTypography.Text className="fs-5 text-primary fw-bold">
              Section A - Basic Qualification Title{" "}
            </AntdTypography.Text>
          </AntdFlex>

          <AntdFlex vertical className="px-0.5">
            <AntdRow gutter={20}>
              <AntdCol span={4}>
                <CustomAsteriskMark value="Multiple Exit" />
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
                  <AntdRadio.Group
                    value={multipleExit}
                    onChange={(e) => setMultipleExit(e.target.value)}
                    disabled={isViewMode || isMappedWithBosProgram}
                  >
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
              initialDataSource={form.getFieldValue(YEARS_DATA)}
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
              const radioValue = getRadioValue(radioFieldName);
              const isLastIndex = index === aePatternData.length - 1;

              return (
                <React.Fragment key={fieldName}>
                  <AntdFlex vertical className="px-0.5">
                    <AntdRow gutter={16}>
                      <AntdCol span={4}>
                        <CustomAsteriskMark value={item.class_name} />
                      </AntdCol>
                      <AntdCol span={4}>
                        <AntdForm.Item name={radioFieldName} rules={[]} hidden={isLastIndex}>
                          <AntdRadio.Group
                            value={radioValue}
                            onChange={(e) => handleYearRadioChange(index, e.target.value)}
                            disabled={isViewMode || isMappedWithBosProgram}
                          >
                            <AntdRadio value={"a_yes"}>{"Yes"}</AntdRadio>
                            <AntdRadio value={"b_no"}>{"No"}</AntdRadio>
                          </AntdRadio.Group>
                        </AntdForm.Item>
                      </AntdCol>
                    </AntdRow>
                  </AntdFlex>

                  <AntdForm.Item
                    name={fieldName}
                    rules={
                      // isViewMode || isDraft || radioValue !== "a_yes"
                      isViewMode || (radioValue !== "a_yes" && isDraft)
                        ? []
                        : [{ validator: validateDetails1(fieldName, radioValue) }]
                      //  [{ validator: validateDetails(fieldName) }]
                    }
                    hidden={radioValue === "b_no"}
                    className="mb-2"
                  >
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
                      isMappedWithBosProgram={isMappedWithBosProgram}
                    />
                  </AntdForm.Item>
                  {!isLastIndex && <AntdDivider />}
                </React.Fragment>
              );
            })}
          </>
        )}

        {/* Section B - Advance Qualification Title */}

        {selectedProgramType !== SELECTED_PROGRAM_TYPE.NORMAL_WITHOUT_AQT && (
          <AntdFlex vertical gap={20}>
            <AntdFlex className="p-0.5 text-bg-light">
              <AntdTypography.Text className="fs-5 text-primary fw-bold">
                Section B - Advance Qualification Title{" "}
              </AntdTypography.Text>
            </AntdFlex>

            <AntdFlex vertical className="px-0.5" gap={20}>
              <AntdTypography.Text className="fs-5 fw-medium">Honors</AntdTypography.Text>

              <AntdForm.Item
                name={HONORS}
                rules={
                  isViewMode || isDraft
                    ? []
                    : [
                        {
                          validator: validateDetailsWithRequiredVal(
                            HONORS,
                            advanceQualificationTitleColumns(HONORS, additionalProgramList),
                          ),
                        },
                      ]
                }
              >
                <CustomEditableRowTable
                  initialDataSource={form.getFieldValue(HONORS)}
                  dataSource={form.getFieldValue(HONORS)}
                  columns={advanceQualificationTitleColumns(HONORS, additionalProgramList)}
                  handleSave={(row) => handleSave(row, HONORS)}
                  handleDelete={(row: any) => handleDelete(row, HONORS)}
                  isViewMode={isViewMode}
                  isMappedWithBosProgram={isMappedWithBosProgram}
                />
              </AntdForm.Item>
            </AntdFlex>

            {/* Double Minor Section */}
            {selectedProgramType == SELECTED_PROGRAM_TYPE.MAJOR_MINOR && (
              <>
                <AntdDivider className="m-0" />
                <AntdFlex vertical gap={20} className="px-0.5">
                  <AntdTypography.Text className="fs-5 fw-medium">Double Minor </AntdTypography.Text>

                  <AntdForm.Item
                    name={DOUBLE_MINOR}
                    rules={
                      isViewMode || isDraft
                        ? []
                        : [
                            {
                              validator: validateDetailsWithRequiredVal(
                                DOUBLE_MINOR,
                                advanceQualificationTitleColumns(DOUBLE_MINOR, additionalProgramList),
                              ),
                            },
                          ]
                    }
                  >
                    <CustomEditableRowTable
                      initialDataSource={form.getFieldValue(DOUBLE_MINOR)}
                      dataSource={form.getFieldValue(DOUBLE_MINOR)}
                      columns={advanceQualificationTitleColumns(DOUBLE_MINOR, additionalProgramList)}
                      handleSave={(row) => handleSave(row, DOUBLE_MINOR)}
                      handleDelete={(row: any) => handleDelete(row, DOUBLE_MINOR)}
                      isViewMode={isViewMode}
                      isMappedWithBosProgram={isMappedWithBosProgram}
                    />
                  </AntdForm.Item>
                </AntdFlex>
              </>
            )}
          </AntdFlex>
        )}
      </AntdFlex>
    </>
  );
};

export default QualificationModal;
