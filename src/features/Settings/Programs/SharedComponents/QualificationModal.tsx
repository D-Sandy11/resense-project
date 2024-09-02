/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { CustomEditableRowTable } from "@/shared/CustomEditableRowTable";
import { AntdCol, AntdDivider, AntdFlex, AntdForm, AntdRadio, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { qualificationTitlecolumns, qualificationTitleColumns } from "@/features/Settings/Programs/utils";
import { FORM_KEYS, SELECTED_PROGRAM_TYPE } from "@/features/Settings/Programs/constants";

const { HONORS, DOUBLE_MINOR, MULTIPLE_EXIT } = FORM_KEYS;

const QualificationModal: React.FC<any> = ({
  form,
  selectedProgramType,
  aePatternData,
  additionalProgramList,
  handleSave,
  handleDelete,
}) => {
  const [multipleExit, setMultipleExit] = useState("yes");

  useEffect(() => {
    // Set form's multiple_exit field to "yes" on component mount
    form.setFieldValue(MULTIPLE_EXIT, "yes");
  }, [form]);

  // const initialHoonorDataSource = [
  //   {
  //     key: "1",
  //     additionalRequirement: "",
  //     minCreditsHonorCourses: "",
  //     minTotalProgramCredit: "",
  //     qualification: "",
  //     qualificationTitle: "",
  //   },
  // ];

  // const initialDoubleMinorDataSource = [
  //   {
  //     key: "1",
  //     additionalRequirement: "",
  //     minCreditsHonorCourses: "",
  //     minTotalProgramCredit: "",
  //     qualification: "",
  //     qualificationTitle: "",
  //   },
  // ];

  return (
    <>
      <AntdFlex vertical={true}>
        <AntdFlex vertical={true} gap={12}>
          <AntdTypography.Text className="fs-5 fw-medium">Section A - Basic Qualification Title </AntdTypography.Text>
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
          <CustomEditableRowTable
            initialDataSource={[]}
            columns={qualificationTitlecolumns(selectedProgramType, additionalProgramList)}
            handleSave={(row) => handleSave(row, HONORS)}
            handleDelete={(key: any) => handleDelete(key, HONORS)}
          />
        ) : (
          <>
            {aePatternData?.map((item: any, index: any) => {
              const fieldName = `${index + 1}`;
              return (
                <React.Fragment key={fieldName}>
                  <AntdRow gutter={16}>
                    <AntdCol span={4}>
                      <AntdTypography.Text className="fs-5 fw-medium">{item.class_name}</AntdTypography.Text>
                    </AntdCol>
                    <AntdCol span={4}>
                      <AntdForm.Item name={`yearRadio${index + 1}`} rules={[]}>
                        <AntdRadio.Group>
                          <AntdRadio value={"a_yes"}>{"Yes"}</AntdRadio>
                          <AntdRadio value={"b_no"}>{"No"}</AntdRadio>
                        </AntdRadio.Group>
                      </AntdForm.Item>
                    </AntdCol>
                  </AntdRow>

                  <AntdForm.Item name={fieldName} rules={[]}>
                    <CustomEditableRowTable
                      initialDataSource={[]} //{form.getFieldValue(fieldName)}
                      columns={qualificationTitlecolumns(selectedProgramType, additionalProgramList)}
                      handleSave={(row) => handleSave(row, fieldName)}
                      handleDelete={(key: any) => handleDelete(key, fieldName)}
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
          <AntdTypography.Text className="fs-5 fw-medium">Section B - Advance Qualification Title </AntdTypography.Text>
        </AntdFlex>

        <AntdTypography.Text className="fs-5 fw-medium">Honors </AntdTypography.Text>

        <AntdForm.Item name={HONORS} rules={[]}>
          <CustomEditableRowTable
            initialDataSource={[]} //{form.getFieldValue(HONORS)}
            columns={qualificationTitleColumns(HONORS, additionalProgramList)}
            handleSave={(row) => handleSave(row, HONORS)}
            handleDelete={(key: any) => handleDelete(key, HONORS)}
          />
        </AntdForm.Item>

        <AntdDivider />

        {/* Double Minor Section */}
        {selectedProgramType == SELECTED_PROGRAM_TYPE.MAJOR_MINOR && (
          <>
            <AntdTypography.Text className="fs-5 fw-medium">Double Minor </AntdTypography.Text>

            <AntdForm.Item name={DOUBLE_MINOR} rules={[]}>
              <CustomEditableRowTable
                initialDataSource={[]} //{form.getFieldValue(DOUBLE_MINOR)}
                columns={qualificationTitleColumns(DOUBLE_MINOR, additionalProgramList)}
                handleSave={(row) => handleSave(row, DOUBLE_MINOR)}
                handleDelete={(key: any) => handleDelete(key, DOUBLE_MINOR)}
              />
            </AntdForm.Item>
          </>
        )}
      </AntdFlex>
    </>
  );
};

export default QualificationModal;
