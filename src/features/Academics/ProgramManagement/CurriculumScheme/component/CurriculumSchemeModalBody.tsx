import React, { useEffect, useMemo } from "react";
import dayjs from "dayjs";

import { ICurriculumSchemeModalBody } from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import { IValueLabel } from "@/features/Academics/EvaluationTools/Tools/Tools";

import {
  AntdFlex,
  AntdForm,
  AntdTypography,
  AntdRow,
  AntdCol,
  AntdInput,
  AntdDivider,
  AntdSelect,
  AntdDatePicker,
  AntdCard,
  AntdButton,
  AntdTooltip,
} from "@/core/AntdWrappers";
import { PlusOutlined } from "@/core/AntdIconsWrappers";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";

import { curriculumSchemeTypeDropdownData } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";
import { DATE_FORMAT } from "@/utils/constants/dateConstants";
import { ALPHANUMERIC_TWO_TO_SIX } from "@/utils/constants/validateConstant";
import { UNIVERSITY } from "@/features/Settings/constants";
import { TIER_I } from "@/features/Academics/EvaluationTools/Tools/constants";

import { themeConfig } from "@/ThemeConfig";
import { DELETE_BUTTON } from "@/assets/all-svg";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const CurriculumSchemeModalBody: React.FC<ICurriculumSchemeModalBody> = ({
  form,
  formName,
  selectedEduLevelValue,
  selectedEduLevelLabel,
  handleEduLevelChange,
  handleAddModalProgram,
  handleRemoveProgram,
  handleProgramChange,
  modalPrograms,
  eduLevels,
  dropDownProgramData,
  handleFormSubmit,
  orgType,
  isDeleteAction,
  initialValues,
  curriculumSchemeName,
  matchedEduLevel,
  programListData,
}) => {
  const isUniversity = orgType === UNIVERSITY;

  // To check if an option should be disabled
  const isOptionDisabled = useMemo(() => {
    return (optionValue: string) => modalPrograms.some((program) => program.programUid === optionValue);
  }, [modalPrograms]);

  useEffect(() => {
    if (modalPrograms) {
      modalPrograms.forEach((program) => {
        form.setFieldsValue({
          [`program_${program.uid}`]: program.programUid,
        });
      });
    }
  }, [modalPrograms]);

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue({
        name: initialValues?.name,
        code: initialValues?.code,
        approval_date: dayjs(initialValues?.approval_date, DATE_FORMAT),
        scheme_type: initialValues?.scheme_type,
        edu_level: initialValues?.edu_level,
      });
    }
  }, [initialValues]);

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {curriculumSchemeName}
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdFlex vertical={true}>
            {/* --------- Basic Details ---------*/}
            <AntdFlex vertical={true} gap={5}>
              <Text className="fs-5 fw-medium">{translator("evaluationTools.basicInfo")}</Text>
              {/* Education Level */}
              <AntdRow gutter={152} className="px-0.5">
                <AntdCol span={12}>
                  <AntdFlex vertical>
                    <CustomAsteriskMark value={translator("evaluationTools.eduLevel")} />
                    <Item
                      name="edu_level"
                      hidden
                      initialValue={initialValues ? initialValues?.edu_level : selectedEduLevelValue}
                    >
                      <AntdInput type="hidden" />
                    </Item>

                    <Item className="mb-0">
                      <AntdSelect
                        placeholder={translator("evaluationTools.selectEduLevel")}
                        value={selectedEduLevelLabel ? selectedEduLevelLabel : matchedEduLevel}
                        options={eduLevels}
                        onChange={(value, label) => handleEduLevelChange(value, label as IValueLabel)}
                      />
                    </Item>
                  </AntdFlex>
                </AntdCol>
              </AntdRow>
              <AntdDivider />

              <AntdFlex vertical={true} gap={20}>
                {/* Scheme Details */}
                <Text className="fs-5 fw-medium">
                  {translator("programManagement.curriculum-scheme.scheme-details")}
                </Text>
                <AntdRow gutter={152} className="px-0.5">
                  {/* Curriculum Scheme Name */}
                  <AntdCol span={12}>
                    <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-name")} />
                    <Item initialValue={initialValues?.name} name="name" className="mb-0" rules={[{ required: true }]}>
                      <AntdInput
                        placeholder={translator("programManagement.curriculum-scheme.placeholder.scheme-name")}
                      />
                    </Item>
                  </AntdCol>

                  {/* Curriculum Scheme Code */}
                  <AntdCol span={12}>
                    <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-code")} />
                    <Item
                      initialValue={initialValues?.code}
                      className="mb-0"
                      name="code"
                      rules={[
                        { required: true },
                        {
                          pattern: ALPHANUMERIC_TWO_TO_SIX,
                          message: translator("programManagement.curriculum-scheme.validation.schemeCode"), // Use this message for the validation
                        },
                      ]}
                    >
                      <AntdInput
                        placeholder={translator("programManagement.curriculum-scheme.placeholder.scheme-code")}
                      />
                    </Item>
                  </AntdCol>
                </AntdRow>

                {/* Scheme type and scheme approval date */}
                <AntdRow gutter={152} className="px-0.5">
                  {/* Curriculum Scheme Type */}
                  <AntdCol span={12}>
                    <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-type")} />
                    <Item
                      name="scheme_type"
                      className="mb-0"
                      initialValue={initialValues ? initialValues?.scheme_type : isUniversity && TIER_I}
                      rules={[{ required: true }]}
                    >
                      <AntdSelect
                        placeholder={translator("programManagement.curriculum-scheme.placeholder.scheme-type")}
                        options={curriculumSchemeTypeDropdownData()}
                        disabled={isUniversity}
                      />
                    </Item>
                  </AntdCol>

                  {/* Scheme Approval Date */}
                  <AntdCol span={12}>
                    <CustomAsteriskMark
                      value={translator("programManagement.curriculum-scheme.scheme-approval-date")}
                    />
                    <Item
                      initialValue={initialValues && dayjs(initialValues.approval_date, DATE_FORMAT)}
                      className="mb-0"
                      name="approval_date"
                      rules={[{ required: true }]}
                    >
                      <AntdDatePicker
                        className="wp100"
                        format={DATE_FORMAT}
                        disabledDate={(current) => current && current > dayjs().endOf("day")}
                      />
                    </Item>
                  </AntdCol>
                </AntdRow>

                <AntdDivider className="mb-0" />

                {/* Mapped Programs */}
                {/* <AntdRow gutter={152} className="px-0.5">
                  <AntdCol>
                    <Text className="fs-5 fw-medium">
                      {translator("programManagement.curriculum-scheme.m-programs")}
                    </Text>
                  </AntdCol>

                  <AntdCol span={5}>
                    <AntdTooltip title={""}>
                      <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
                    </AntdTooltip>
                  </AntdCol>
                </AntdRow> */}

                <AntdFlex className="px-0.5" gap="small">
                  <Text className="fs-5 fw-medium">{translator("programManagement.curriculum-scheme.m-programs")}</Text>
                  <AntdTooltip
                    placement="right"
                    title={
                      <>
                        a. Based on the selection of the first program, remaining programs can be mapped.
                        <br />
                        b. If the program type of the first program is Major-Minor, then programs having the same
                        education levels, same duration, number of classes, academic pattern & terms, and exam pattern
                        can be mapped.
                      </>
                    }
                  >
                    <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
                  </AntdTooltip>
                </AntdFlex>

                {/* Card */}
                <AntdRow gutter={152} className="px-0.5">
                  <AntdCol span={11}>
                    <AntdCard
                      className="rs-ord-add-card-custom "
                      title={<CustomAsteriskMark value={translator("programManagement.curriculum-scheme.programs")} />}
                    >
                      {/* Add mapped programs */}
                      <AntdFlex vertical>
                        {modalPrograms?.map((program, index) => {
                          const { uid } = program;
                          return (
                            <AntdFlex
                              key={uid}
                              gap={60}
                              className="rs-ord-add-card-list px-1 py-0.75"
                              style={{ position: "relative" }}
                            >
                              <AntdFlex gap={12} className="wp100 flex-1">
                                <Item
                                  name={`program_${uid}`}
                                  className={`wp100 mb-0 ${index === 0 ? "mr-3.5" : ""}`}
                                  rules={[
                                    {
                                      validator: (_, value) => {
                                        if (!value || value.trim() === "") {
                                          return Promise.reject(
                                            translator("programManagement.validations.programSelection"),
                                          );
                                        }
                                        return Promise.resolve();
                                      },
                                    },
                                  ]}
                                  validateTrigger={["onChange", "onBlur"]}
                                >
                                  <AntdSelect
                                    showSearch
                                    value={uid} // Use `uid` here
                                    // options={index == 0 ? dropDownProgramData : programListData}
                                    options={(index === 0 ? dropDownProgramData : programListData)?.map((option) => ({
                                      ...option,
                                      disabled: isOptionDisabled(option.value) && option.value !== program.programUid,
                                    }))}
                                    onChange={(value) => handleProgramChange(uid, value)}
                                    disabled={modalPrograms.length > 1 && index === 0 && !!modalPrograms[0]?.programUid}
                                  />
                                </Item>
                              </AntdFlex>
                              <AntdFlex>
                                {modalPrograms.length > 1 && index >= 1 && (
                                  <AntdButton
                                    type="text"
                                    className="p-0.5 p-abs mr-16"
                                    style={{ right: "16px" }}
                                    onClick={() => handleRemoveProgram(uid)} // Pass uid to remove
                                    // onClick={() => handleRemoveProgram(index)} // Handle removal with index
                                  >
                                    <DELETE_BUTTON />
                                  </AntdButton>
                                )}
                              </AntdFlex>
                            </AntdFlex>
                          );
                        })}
                      </AntdFlex>

                      {/* Add Tool Button */}
                      <AntdFlex className="rs-ord-add-card-footer px-1 py-0.75">
                        <AntdButton
                          type="primary"
                          className="footer-action-btn mr-0.5 blue-hover-btn"
                          icon={<PlusOutlined />}
                          onClick={handleAddModalProgram}
                          disabled={!modalPrograms[0]?.programUid}
                        />
                        <AntdTypography.Text className="fs-3 footer-text mx-0.1">
                          {translator("programManagement.curriculum-scheme.addProgram")}
                        </AntdTypography.Text>
                      </AntdFlex>
                    </AntdCard>
                  </AntdCol>
                </AntdRow>
              </AntdFlex>
            </AntdFlex>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default CurriculumSchemeModalBody;
