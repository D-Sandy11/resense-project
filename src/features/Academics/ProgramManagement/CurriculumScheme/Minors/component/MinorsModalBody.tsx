import React, { useEffect } from "react";

import {
  IMinorsModalBody,
  IValueLabel,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";

import {
  AntdButton,
  AntdCard,
  AntdCheckbox,
  AntdCol,
  AntdDivider,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdSelect,
  AntdTypography,
} from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import { getMinorTypeDropdownData } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";

import { DELETE_BUTTON } from "@/assets/all-svg";
import { PlusOutlined } from "@/core/AntdIconsWrappers";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const MinorsModalBody: React.FC<IMinorsModalBody> = ({
  form,
  formName,
  handleFormSubmit,
  initialValues,
  curriculumSchemeData,
  handleEducationalUnitDropdownChange,
  selectedEducationUnitValue,
  educationUnitList,
  isDeleteAction,
  isEditAction,
  isUniversity,
  offeredByListData,
  handleAddMinor,
  handleRemoveMinor,
  handleFieldChange,
  minorsList,
  minorQualificationTitles,
  bosMinorsList,
  handleOfferedByDropdownChange,
  isBosScheme,
  usePrefixCode,
  setUsePrefixCode,
  setSelectedDepartmentCode,
  getPrefixCodeValue,
  handleBOSMinorChange,
  selectedBOSMinor,
}) => {
  useEffect(() => {
    const offeredByUid = form.getFieldValue("offered_by_uid");
    if (offeredByListData && offeredByUid && !isEditAction) {
      const selectedOfferedBy = offeredByListData.find((item) => item.value === offeredByUid);
      if (selectedOfferedBy) {
        setSelectedDepartmentCode && setSelectedDepartmentCode(selectedOfferedBy.code);
      }
    }
  }, [offeredByListData, form.getFieldValue("offered_by_uid"), form]);

  useEffect(() => {
    if (initialValues && form) {
      form.setFieldsValue({
        scheme_uid: initialValues?.scheme_uid,
        offered_by_uid: initialValues?.offered_by_uid,
        minor_type: initialValues?.minor_type,
        [`minor_code_${initialValues?.uid}`]: initialValues?.minor_code,
        edu_unit_uid: initialValues?.edu_unit_uid,
        [`bos_minor_${initialValues?.uid}`]:
          isUniversity && isBosScheme ? initialValues?.bos_minor_uid : initialValues?.minor_name,
        [`minor_qualification_title_${initialValues?.uid}`]: initialValues?.minor_qual_title_uid,
      });
    }
  }, [form, initialValues]);

  const getMinorQualificationOptions = () => {
    if (isEditAction && isUniversity && isBosScheme && bosMinorsList) {
      const selectedMinorData = bosMinorsList.find((bm) => bm.value === selectedBOSMinor);
      return selectedMinorData ? [selectedMinorData.minor_qual_title] : [];
    }
    return minorQualificationTitles;
  };

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {initialValues?.minor_name}
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdFlex vertical={true}>
            <Text className="fs-5 fw-medium">{translator("evaluationTools.basicInfo")}</Text>
            <AntdFlex vertical={true} gap={5}>
              {/* Curriculum Scheme Name */}
              <AntdRow gutter={152} className="px-0.5">
                <AntdCol span={isUniversity ? 8 : 12}>
                  <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-name")} />
                  <Item
                    className="mb-0"
                    name="scheme_uid"
                    initialValue={isEditAction ? initialValues?.scheme_uid : curriculumSchemeData?.uid}
                    rules={[{ required: true }]}
                  >
                    {isEditAction ? initialValues?.scheme_name : curriculumSchemeData?.name}
                  </Item>
                </AntdCol>

                {/* Educational Unit If University*/}
                {isUniversity && (
                  <>
                    <AntdCol span={8}>
                      <CustomAsteriskMark value={translator("programManagement.minors.eduUnit")} />
                      <Item
                        className="mb-0"
                        name="edu_unit_uid"
                        rules={[{ required: true }]}
                        initialValue={isEditAction ? initialValues?.edu_unit_uid : selectedEducationUnitValue}
                      >
                        <AntdSelect
                          onChange={(value, option) =>
                            handleEducationalUnitDropdownChange(value, option as IValueLabel)
                          }
                          options={educationUnitList}
                          disabled={isEditAction}
                        />
                      </Item>
                    </AntdCol>

                    <AntdCol span={8}>
                      <CustomAsteriskMark value={translator("programManagement.minors.offered_by")} />
                      <Item
                        className="mb-0"
                        name="offered_by_uid"
                        rules={[{ required: true }]}
                        initialValue={initialValues?.offered_by_uid}
                      >
                        <AntdSelect
                          options={offeredByListData}
                          onSelect={(value) => {
                            handleOfferedByDropdownChange && handleOfferedByDropdownChange(value);
                          }}
                          disabled={isEditAction}
                        />
                      </Item>
                    </AntdCol>
                  </>
                )}

                {/* if not university, then it will come in same col */}
                {!isUniversity && (
                  <AntdCol span={12}>
                    <CustomAsteriskMark value={translator("programManagement.minors.offered_by")} />
                    <Item
                      className="mb-0"
                      name="offered_by_uid"
                      rules={[{ required: true }]}
                      initialValue={initialValues?.offered_by_uid}
                    >
                      <AntdSelect
                        options={offeredByListData}
                        onSelect={(value) => {
                          handleOfferedByDropdownChange && handleOfferedByDropdownChange(value);
                        }}
                        disabled={isEditAction}
                      />
                    </Item>
                  </AntdCol>
                )}
              </AntdRow>

              <AntdDivider className="mb-0" />
              {/* Program Details */}
              <AntdFlex>
                <Text className="fs-5 fw-medium">{translator("programManagement.honors.programDetails")}</Text>
              </AntdFlex>

              {/* Minor Type Dropdown */}
              <AntdFlex vertical={true} gap={5}>
                <AntdRow gutter={152} className="px-0.5">
                  <AntdCol span={isUniversity ? 10 : 12}>
                    <CustomAsteriskMark value={translator("programManagement.bos-minors.minor-type")} />
                    <Item name="minor_type" className="mb-0" rules={[{ required: true }]}>
                      <AntdSelect
                        options={getMinorTypeDropdownData()}
                        disabled={!!initialValues && (!initialValues?.is_minor_qual_title_editable || isUniversity)}
                      />
                    </Item>
                  </AntdCol>
                </AntdRow>
              </AntdFlex>

              <AntdFlex>
                <Text className="fs-5 fw-medium">{translator("programManagement.minors.title")}</Text>
              </AntdFlex>

              {/* Add Minor Card */}
              <AntdRow gutter={152} className="px-0.5">
                <AntdCol span={24}>
                  <AntdCard className="rs-ord-add-card-custom">
                    {isEditAction ? (
                      <AntdRow gutter={16} className={`mb-0 mt-1 px-1`}>
                        {/* Minor Input (Dropdown or Text Input) */}
                        <AntdCol span={8} className="mb-0">
                          <CustomAsteriskMark value={translator("programManagement.minors.minor")} />
                          <Item
                            name={`bos_minor_${initialValues?.uid}`}
                            rules={[{ required: true, message: translator("programManagement.minors.plEntBOSMinor") }]}
                          >
                            {isUniversity && isBosScheme ? (
                              <AntdSelect
                                placeholder={translator("programManagement.minors.selBOSMinor")}
                                options={bosMinorsList}
                                defaultValue={initialValues?.uid}
                                onChange={(value) =>
                                  handleBOSMinorChange && handleBOSMinorChange(initialValues?.uid || "", value)
                                }
                                disabled={!initialValues?.is_minor_name_editable}
                              />
                            ) : (
                              <AntdInput
                                placeholder={translator("programManagement.minors.entBOSMinor")}
                                value={initialValues?.minor_name}
                                onChange={(e) =>
                                  handleFieldChange(initialValues?.uid || "", "bos_minor", e.target.value)
                                }
                                disabled={!initialValues?.is_minor_name_editable}
                              />
                            )}
                          </Item>
                        </AntdCol>

                        {/* Minor Code & Input */}
                        <AntdCol span={8} className="mb-0">
                          <CustomAsteriskMark value={translator("programManagement.minors.minor_code")} />
                          <Item
                            name={`minor_code_${initialValues?.uid}`}
                            rules={[
                              { required: true, message: translator("programManagement.minors.plEntBOSMinorCode") },
                            ]}
                          >
                            <AntdInput
                              placeholder={translator("programManagement.minors.entMinCode")}
                              value={initialValues?.minor_code}
                              addonBefore={usePrefixCode ? getPrefixCodeValue && getPrefixCodeValue() : null}
                              onChange={(e) => {
                                const inputValue = e.target.value;
                                handleFieldChange(initialValues?.uid || "", "minor_code", inputValue);
                              }}
                            />
                          </Item>
                        </AntdCol>

                        {/* Minor Qualification Title, (non-editable) */}
                        <AntdCol span={8}>
                          <CustomAsteriskMark value={translator("programManagement.minors.minor_qual_title")} />
                          <Item name={`minor_qualification_title_${initialValues?.uid}`} rules={[{ required: true }]}>
                            {isUniversity && isBosScheme && bosMinorsList ? (
                              // Non-editable field for BOS Minor qualification title
                              <AntdSelect
                                value={initialValues?.minor_qual_title_uid}
                                options={getMinorQualificationOptions()}
                                disabled={true}
                              />
                            ) : (
                              // Dropdown for non-BOS scheme qualification titles
                              <AntdSelect
                                placeholder={translator("programManagement.minors.selMinorQualTitle")}
                                options={minorQualificationTitles}
                                value={initialValues?.minor_qual_title_uid}
                                onChange={(value) =>
                                  handleFieldChange(initialValues?.uid || "", "minor_qualification_title", value)
                                }
                                disabled={!initialValues?.is_minor_qual_title_editable}
                              />
                            )}
                          </Item>
                        </AntdCol>
                      </AntdRow>
                    ) : (
                      // On Normal action
                      <>
                        {minorsList?.map((minor, index) => (
                          <>
                            <AntdRow
                              gutter={16}
                              key={minor.uid}
                              className={index === 0 ? `mb-0 mt-1 px-1` : `mb-0 mt-1 px-1`}
                            >
                              {/* Minor Input (Dropdown or Text Input) */}
                              <AntdCol span={8} className="mb-0">
                                {index === 0 ? (
                                  <CustomAsteriskMark value={translator("programManagement.minors.minor")} />
                                ) : (
                                  <></>
                                )}
                                <Item
                                  name={`bos_minor_${minor.uid}`}
                                  rules={[
                                    { required: true, message: translator("programManagement.minors.plEntBOSMinor") },
                                  ]}
                                  className={index === 0 ? `pt-2.5` : ``}
                                >
                                  {isUniversity && isBosScheme ? (
                                    <AntdSelect
                                      placeholder={translator("programManagement.minors.selBOSMinor")}
                                      options={bosMinorsList}
                                      value={minor.bos_minor}
                                      onChange={(value) => {
                                        const selectedMinor = bosMinorsList?.find((item) => item.value === value);
                                        handleFieldChange(minor.uid, "bos_minor", value);
                                        if (selectedMinor) {
                                          handleFieldChange(
                                            minor.uid,
                                            "minor_qualification_title",
                                            selectedMinor.minor_qual_title.value,
                                          );

                                          handleBOSMinorChange && handleBOSMinorChange(minor.uid, value);
                                        }
                                      }}
                                    />
                                  ) : (
                                    <AntdInput
                                      placeholder={translator("programManagement.minors.entBOSMinor")}
                                      value={minor.bos_minor}
                                      onChange={(e) => handleFieldChange(minor.uid, "bos_minor", e.target.value)}
                                    />
                                  )}
                                </Item>
                              </AntdCol>

                              {/* Minor Code Input */}
                              <AntdCol span={8} className="mb-0">
                                {index === 0 && (
                                  <>
                                    <CustomAsteriskMark value={translator("programManagement.minors.minor_code")} />
                                    <AntdRow gutter={100} className="">
                                      <AntdCol span={20} className="mr-3 mb-1">
                                        <AntdCheckbox
                                          checked={usePrefixCode}
                                          onChange={(e) => {
                                            setUsePrefixCode && setUsePrefixCode(e.target.checked);
                                          }}
                                          className="fs-1"
                                        >
                                          {translator("programManagement.minors.prefixCodeDeptCode")}
                                        </AntdCheckbox>
                                      </AntdCol>
                                    </AntdRow>
                                  </>
                                )}
                                <Item
                                  name={`minor_code_${minor.uid}`}
                                  rules={[
                                    {
                                      required: true,
                                      message: translator("programManagement.minors.plEntBOSMinorCode"),
                                    },
                                  ]}
                                >
                                  <AntdInput
                                    placeholder={translator("programManagement.minors.entMinCode")}
                                    value={minor.minor_code}
                                    addonBefore={usePrefixCode ? getPrefixCodeValue && getPrefixCodeValue() : null}
                                    onChange={(e) => {
                                      handleFieldChange(
                                        minor.uid,
                                        "minor_code",
                                        (getPrefixCodeValue && getPrefixCodeValue()) + e.target.value,
                                      );
                                    }}
                                  />
                                </Item>
                              </AntdCol>

                              {/* Minor Qualification Title (non-editable) */}
                              <AntdCol span={6}>
                                {index === 0 ? (
                                  <CustomAsteriskMark value={translator("programManagement.minors.minor_qual_title")} />
                                ) : (
                                  <></>
                                )}
                                <Item
                                  name={`minor_qualification_title_${minor.uid}`}
                                  rules={[{ required: true }]}
                                  className={index === 0 ? `pt-2.5` : ``}
                                >
                                  {isUniversity && isBosScheme ? (
                                    // Non-editable field for BOS Minor qualification title
                                    <AntdSelect
                                      value={minor.minor_qualification_title}
                                      options={[
                                        {
                                          value: minor.minor_qualification_title,
                                          label:
                                            bosMinorsList?.find((bm) => bm.value === minor.bos_minor)?.minor_qual_title
                                              ?.label || "",
                                        },
                                      ]}
                                      disabled={true}
                                    />
                                  ) : (
                                    // Dropdown for non-BOS scheme qualification titles
                                    <AntdSelect
                                      placeholder={translator("programManagement.minors.selMinorQualTitle")}
                                      options={minorQualificationTitles}
                                      value={minor.minor_qualification_title}
                                      onChange={(value) =>
                                        handleFieldChange(minor.uid, "minor_qualification_title", value)
                                      }
                                    />
                                  )}
                                </Item>
                              </AntdCol>

                              {/* Delete Button */}
                              {minorsList.length > 1 && index >= 1 && (
                                <AntdCol span={2}>
                                  <AntdButton
                                    type="text"
                                    className={index === 0 ? `` : `p-0.5 p-abs`}
                                    onClick={() => handleRemoveMinor && handleRemoveMinor(minor.uid)}
                                  >
                                    <DELETE_BUTTON />
                                  </AntdButton>
                                </AntdCol>
                              )}
                            </AntdRow>
                            <AntdDivider className="m-0" />
                          </>
                        ))}
                      </>
                    )}

                    {!isEditAction && (
                      <AntdFlex className="rs-ord-add-card-footer px-1 py-0.75">
                        <AntdButton
                          type="primary"
                          className="footer-action-btn mr-0.5 blue-hover-btn"
                          icon={<PlusOutlined />}
                          onClick={handleAddMinor}
                        />
                        <AntdTypography.Text className="fs-3 footer-text mx-0.1">
                          {translator("programManagement.minors.addMinor")}
                        </AntdTypography.Text>
                      </AntdFlex>
                    )}
                  </AntdCard>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default MinorsModalBody;
