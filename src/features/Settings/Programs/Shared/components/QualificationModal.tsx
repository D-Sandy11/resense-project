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
      <AntdFlex vertical={true}>
        <AntdFlex vertical={true} gap={12}>
          <AntdTypography.Text className="fs-5 fw-medium">Section A - Basic Qualification Title</AntdTypography.Text>
        </AntdFlex>

        <AntdRow gutter={16}>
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

                  <AntdForm.Item
                    name={fieldName}
                    //rules={isViewMode || isDraft ? [] : [{ validator: validateDetails(fieldName) }]}
                    rules={[]}
                    hidden={radioValue === "b_no"}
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
                    />
                  </AntdForm.Item>
                  <AntdDivider />
                </React.Fragment>
              );
            })}
          </>
        )}

        <AntdDivider />

        {/* Section B - Advance Qualification Title */}
        <AntdFlex vertical={true} gap={12}>
          <AntdTypography.Text className="fs-5 fw-medium">Section B - Advance Qualification Title</AntdTypography.Text>
        </AntdFlex>

        <AntdTypography.Text className="fs-5 fw-medium">Honors</AntdTypography.Text>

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

        <AntdDivider />

        {/* Double Minor Section */}
        {selectedProgramType === SELECTED_PROGRAM_TYPE.MAJOR_MINOR && (
          <>
            <AntdTypography.Text className="fs-5 fw-medium">Double Minor</AntdTypography.Text>

            <AntdForm.Item
              name={DOUBLE_MINOR}
              rules={isViewMode || isDraft ? [] : [{ validator: validateDetails(DOUBLE_MINOR) }]}
            >
              <CustomEditableRowTable
                initialDataSource={form.getFieldValue(DOUBLE_MINOR)}
                dataSource={form.getFieldValue(DOUBLE_MINOR)}
                columns={advanceQualificationTitleColumns(DOUBLE_MINOR, additionalProgramList)}
                handleSave={(row) => handleSave(row, DOUBLE_MINOR)}
                handleDelete={(row: any) => handleDelete(row, DOUBLE_MINOR)}
                isViewMode={isViewMode}
              />
            </AntdForm.Item>
          </>
        )}
      </AntdFlex>
    </>
  );
};

export default QualificationModal;
