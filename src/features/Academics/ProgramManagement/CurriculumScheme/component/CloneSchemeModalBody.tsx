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
import translator from "@/i18n/translator";
import "../styles.scss";
import React, { useEffect, useMemo } from "react";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { ALPHANUMERIC_TWO_TO_SIX } from "@/utils/constants/validateConstant";
import { TIER_I } from "@/features/Academics/EvaluationTools/Tools/constants";
import { curriculumSchemeTypeDropdownData } from "../utils";
import { DATE_FORMAT } from "@/utils/constants/dateConstants";
import dayjs from "dayjs";
import { DELETE_BUTTON } from "@/assets/all-svg";
import { PlusOutlined } from "@/core/AntdIconsWrappers";
import { ICloneSchemeModalBody, IValueLabel } from "../CurriculumScheme";
import { DevTool } from "antd-form-devtools";
const { Text } = AntdTypography;
const { Item } = AntdForm;

const CloneSchemeModalBody: React.FC<ICloneSchemeModalBody> = ({
  form,
  formName,
  handleFormSubmit,
  isUniversity,
  eduLevels,
  // modalPrograms,
  handleAddModalProgram,
  dropDownProgramData,
  handleProgramChange,
  handleRemoveProgram,
  selectedEduLevel,
  selectedEduLevelLabel,
  handleEduLevelChange,
  curriculumSchemeOptions,
  modalPrograms,
  // handleSchemeSelection,
  programListData,
  handleSchemeInfoClick,
  // setSelectedSchemeInfoFromList,
  //   handleSchemeChange,
}) => {
  useEffect(() => {
    // Reset curriculum scheme selection when education level changes
    form.setFieldsValue({
      scheme_uid: undefined,
    });
  }, [selectedEduLevel, form]);

  useEffect(() => {
    if (modalPrograms) {
      modalPrograms.forEach((program) => {
        form.setFieldsValue({
          [`program_${program.uid}`]: program.programUid,
        });
      });
    }
  }, [modalPrograms, form, handleSchemeInfoClick]);

  // To check if an option should be disabled
  const isOptionDisabled = useMemo(() => {
    return (optionValue: string) => modalPrograms?.some((program) => program.programUid === optionValue);
  }, [modalPrograms]);

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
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
                <Item name="edu_level" initialValue={selectedEduLevel}>
                  <AntdSelect
                    placeholder={translator("evaluationTools.selectEduLevel")}
                    options={eduLevels}
                    onChange={(value, label) => handleEduLevelChange(value, label as IValueLabel)}
                  />
                </Item>
              </AntdFlex>
            </AntdCol>

            {/* Curriculum Scheme */}
            <AntdCol span={12} className="mb-0">
              <AntdFlex vertical>
                <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.cs")} />
                <Item name="scheme_uid" initialValue={curriculumSchemeOptions && curriculumSchemeOptions[0].value}>
                  <AntdSelect
                    placeholder={translator("programManagement.curriculum-scheme.placeholder.curr-scheme")}
                    options={curriculumSchemeOptions}
                    onChange={(value) => {
                      handleSchemeInfoClick(value);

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
              <Text> {selectedEduLevelLabel} </Text>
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
                            value={uid} // Use `uid` here
                            // options={dropDownProgramData}
                            options={(index === 0 ? dropDownProgramData : programListData)?.map(
                              (option: IValueLabel) => ({
                                ...option,
                                disabled: isOptionDisabled(option.value) && option.value !== program.programUid,
                              }),
                            )}
                            onChange={(value) => handleProgramChange(uid, value)} // Pass uid instead of index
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
                />
                <AntdTypography.Text className="fs-3 footer-text mx-0.1">
                  {translator("programManagement.curriculum-scheme.addProgram")}
                </AntdTypography.Text>
              </AntdFlex>
            </AntdCard>
          </AntdCol>
        </AntdRow>
      </AntdFlex>
      <DevTool />
    </AntdForm>
  );
};

export default CloneSchemeModalBody;
