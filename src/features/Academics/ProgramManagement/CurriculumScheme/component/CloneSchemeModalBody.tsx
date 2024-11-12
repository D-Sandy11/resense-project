import React, { useEffect } from "react";
import dayjs from "dayjs";

import {
  AntdButton,
  AntdCard,
  AntdCol,
  AntdDatePicker,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdSelect,
  AntdTypography,
} from "@/core/AntdWrappers";
import { PlusOutlined } from "@/core/AntdIconsWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";

import { curriculumSchemeTypeDropdownData } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";
import { TIER_I } from "@/features/Academics/EvaluationTools/Tools/constants";
import { ALPHANUMERIC_TWO_TO_SIX } from "@/utils/constants/validateConstant";
import { DATE_FORMAT } from "@/utils/constants/dateConstants";
import {
  ICloneSchemeModalBody,
  IProgramField,
  IValueLabel,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";

import "@/features/Academics/ProgramManagement/CurriculumScheme/styles.scss";
import { DELETE_BUTTON } from "@/assets/all-svg";

const { Text } = AntdTypography;
const { Item, List } = AntdForm;

const CloneSchemeModalBody: React.FC<ICloneSchemeModalBody> = ({
  form,
  formName,
  handleFormSubmit,
  isUniversity,
  eduLevels,
  dropDownProgramData,
  curriculumSchemeOptions,
  programListData,
  handleCloneEduLevelChange,
  programsForCloneScheme,
}) => {
  useEffect(() => {
    if (programsForCloneScheme) {
      // Set the programs directly in the form without using state
      form.setFieldsValue({
        program_uids: programsForCloneScheme.map((program: IValueLabel) => ({
          program: program.value,
          programValue: program.label,
        })),
      });
    }
  }, [programsForCloneScheme, form]);

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit} className="flex-1">
      <AntdFlex vertical={true}>
        {/* Clone Using */}
        <AntdFlex vertical={true} gap={5} className="custom-flex-background">
          <Text className="fw-bold primary-text">{translator("programManagement.curriculum-scheme.cloneUsing")}</Text>
        </AntdFlex>
        <AntdFlex vertical={true} gap={5} className="mt-1">
          <AntdRow gutter={152} className="px-0.5">
            {/* Education Level */}
            <AntdCol span={12} className="mb-0">
              <AntdFlex vertical>
                <CustomAsteriskMark value={translator("evaluationTools.eduLevel")} />
                <Item name="edu_level">
                  <AntdSelect
                    placeholder={translator("evaluationTools.selectEduLevel")}
                    options={eduLevels}
                    onChange={(value) => {
                      form.setFieldsValue({ edu_level: value });
                      handleCloneEduLevelChange(value);
                    }}
                  />
                </Item>
              </AntdFlex>
            </AntdCol>

            {/* Curriculum Scheme */}
            <AntdCol span={12} className="mb-0">
              <AntdFlex vertical>
                <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.cs")} />
                <Item name="scheme_uid">
                  <AntdSelect
                    placeholder={translator("programManagement.curriculum-scheme.placeholder.curr-scheme")}
                    options={curriculumSchemeOptions}
                    onChange={(value) => {
                      form.setFieldsValue({
                        scheme_uid: value,
                      });
                    }}
                  />
                </Item>
              </AntdFlex>
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        {/* New Scheme Details */}
        <AntdFlex vertical={true} gap={5} className="custom-flex-background mb-1">
          <Text className="fw-bold primary-text">
            {translator("programManagement.curriculum-scheme.newSchemeDetails")}
          </Text>
        </AntdFlex>
        {/* Basic Details */}
        <Text className="fs-4 fw-medium">{translator("settings.uniInstDetails.basicDetails")}</Text>
        <AntdFlex vertical={true} gap={4}>
          <AntdRow>
            <AntdCol span={10} className="mx-1">
              <Text className="fs-3 form-label-text d-block mb-0.5">{translator("evaluationTools.eduLevel")}</Text>
              <Text>
                {eduLevels.find((item: IValueLabel) => item.value === form.getFieldValue("edu_level"))?.label || ""}
              </Text>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
        {/* Scheme Details */}
        <Text className="fs-4 fw-medium mt-1">{translator("programManagement.curriculum-scheme.scheme-details")}</Text>
        <AntdFlex vertical={true} gap={5}>
          <AntdRow gutter={152} className="px-0.5">
            <AntdCol span={8}>
              <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-name")} />
              <Item name="name" rules={[{ required: true }]} className="mb-0">
                <AntdInput placeholder={translator("programManagement.curriculum-scheme.placeholder.scheme-name")} />
              </Item>
            </AntdCol>

            <AntdCol span={8}>
              <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-code")} />
              <Item
                name="code"
                rules={[
                  { required: true },
                  {
                    pattern: ALPHANUMERIC_TWO_TO_SIX,
                    message: translator("programManagement.curriculum-scheme.validation.schemeCode"), // Use this message for the validation
                  },
                ]}
                className="mb-0"
              >
                <AntdInput placeholder={translator("programManagement.curriculum-scheme.placeholder.scheme-code")} />
              </Item>
            </AntdCol>

            {/* Curriculum Scheme Type */}
            <AntdCol span={8}>
              <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-type")} />
              <Item
                name="scheme_type"
                initialValue={isUniversity && TIER_I}
                rules={[{ required: true }]}
                className="mb-0"
              >
                <AntdSelect
                  placeholder={translator("programManagement.curriculum-scheme.placeholder.scheme-type")}
                  options={curriculumSchemeTypeDropdownData()}
                  disabled={isUniversity}
                />
              </Item>
            </AntdCol>
          </AntdRow>

          <AntdRow gutter={152} className="px-0.5">
            <AntdCol span={8}>
              <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-approval-date")} />
              <Item
                //   initialValue={initialValues && dayjs(initialValues.approval_date, "DD-MM-YYYY")}
                name="approval_date"
                rules={[{ required: true }]}
                className="mb-0"
              >
                <AntdDatePicker
                  className="wp100"
                  format={DATE_FORMAT}
                  disabledDate={(current) => current && current > dayjs().endOf("day")}
                />
              </Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        {/* Map Program(s) */}
        <Text className="fs-4 fw-medium mt-1">{translator("programManagement.curriculum-scheme.m-programs")}</Text>
        <AntdRow gutter={152} className="px-0.5">
          <AntdCol span={11}>
            <AntdCard
              className="rs-ord-add-card-custom"
              title={<CustomAsteriskMark value={translator("programManagement.curriculum-scheme.programs")} />}
            >
              <List name="program_uids">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map((field, index) => (
                      <AntdFlex
                        key={field.key}
                        gap={60}
                        className="rs-ord-add-card-list px-1 py-0.75"
                        style={{ position: "relative" }}
                      >
                        <AntdFlex gap={12} className="wp100 flex-1">
                          <Item
                            name={[field.name, "program"]}
                            className={`wp100 mb-0 ${index === 0 ? "mr-3.5" : ""}`}
                            rules={[
                              {
                                validator: (_, value) => {
                                  if (!value || value.trim() === "") {
                                    return Promise.reject(translator("programManagement.validations.programSelection"));
                                  }
                                  return Promise.resolve();
                                },
                              },
                            ]}
                            validateTrigger={["onChange", "onBlur"]}
                          >
                            <AntdSelect
                              showSearch
                              options={(index === 0 ? dropDownProgramData : programListData)?.map((option) => ({
                                ...option,
                                disabled: (form.getFieldValue("program_uids") || []).some(
                                  (fieldValue: IProgramField, fieldIndex: number) =>
                                    fieldValue?.program === option.value && fieldIndex !== index,
                                ),
                              }))}
                              disabled={
                                index === 0 &&
                                form.getFieldValue("program_uids")[0]?.program && // Check if the first item has a value
                                fields.length > 1 // Check if there are more than one programs
                              }
                              onChange={(value) => {
                                const currentPrograms = form.getFieldValue("program_uids");
                                currentPrograms[index].programUid = value;
                                form.setFieldsValue({ program_uids: currentPrograms });
                              }}
                            />
                          </Item>
                        </AntdFlex>
                        {fields.length > 1 && index >= 1 && (
                          <AntdButton type="text" onClick={() => remove(field.name)} className="p-0.5">
                            <DELETE_BUTTON />
                          </AntdButton>
                        )}
                      </AntdFlex>
                    ))}

                    {/* Add Program Button */}
                    <AntdFlex className="rs-ord-add-card-footer px-1 py-0.75">
                      <AntdButton
                        type="primary"
                        className="footer-action-btn mr-0.5 blue-hover-btn"
                        icon={<PlusOutlined />}
                        onClick={() => add()}
                      />
                      <AntdTypography.Text className="fs-3 footer-text mx-0.1">
                        {translator("programManagement.curriculum-scheme.addProgram")}
                      </AntdTypography.Text>
                    </AntdFlex>
                  </>
                )}
              </List>
            </AntdCard>
          </AntdCol>
        </AntdRow>
      </AntdFlex>
    </AntdForm>
  );
};

export default CloneSchemeModalBody;
