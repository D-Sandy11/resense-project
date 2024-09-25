import React, { useEffect } from "react";
import {
  AntdButton,
  AntdCard,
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
import { IBOSMinorModalBody } from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import { DELETE_BUTTON } from "@/assets/all-svg";
import { PlusOutlined } from "@/core/AntdIconsWrappers";
import { getMinorTypeDropdownData } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";
import { BOS_MINOR_CODE_PATTERN } from "@/utils/constants/validateConstant";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const BOSMinorModalBody: React.FC<IBOSMinorModalBody> = ({
  form,
  formName,
  bosMinorsList,
  handleAddBOSMinor,
  handleRemoveBOSMinor,
  handleFieldChange,
  curriculumSchemeData,
  handleFormSubmit,
  isDeleteAction,
  isEditAction,
  bosMinorsListData,
  minorsQualificationListData,
  initialValues,
}) => {
  useEffect(() => {
    if (initialValues && form) {
      form.setFieldsValue({
        scheme_uid: initialValues?.scheme_uid || curriculumSchemeData?.uid,
        bos_uid: initialValues?.bos_uid,
        minor_type: initialValues?.minor_type,
        [`bos_minor_${initialValues?.uid}`]: initialValues?.name,
        [`bos_minor_code_${initialValues?.uid}`]: initialValues?.code,
        [`minor_qualification_title_${initialValues?.uid}`]: initialValues?.minor_qual_title_uid,
      });
    }
  }, [initialValues, form]);

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {initialValues?.name}
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdFlex vertical={true}>
            <Text className="fs-5 fw-medium">{translator("evaluationTools.basicInfo")}</Text>
            <AntdFlex vertical={true} gap={5}>
              <AntdRow gutter={152} className="px-0.5">
                {/* Curriculum Scheme Name */}
                <AntdCol span={12}>
                  <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-name")} />
                  <Item
                    name="scheme_uid"
                    className="mb-0"
                    initialValue={initialValues ? initialValues?.scheme_uid : curriculumSchemeData?.uid}
                    rules={[{ required: true }]}
                  >
                    {initialValues ? initialValues?.scheme_name : curriculumSchemeData?.name}
                  </Item>
                </AntdCol>

                <AntdCol span={12}>
                  <CustomAsteriskMark value={translator("programManagement.bos-minors.bos")} />
                  {/* BOS Dropdown */}
                  <Item
                    name="bos_uid"
                    initialValue={initialValues && initialValues?.bos_uid}
                    rules={[{ required: true }]}
                    className="mb-0"
                  >
                    <AntdSelect options={bosMinorsListData} />
                  </Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
            <AntdDivider />
            <Text className="fs-5 fw-medium">{translator("programManagement.bos-minors.programDetails")}</Text>
            <AntdFlex vertical={true} gap={5}>
              <AntdRow gutter={152} className="px-0.5">
                {/* Minor Type Dropdown */}
                <AntdCol span={12}>
                  <CustomAsteriskMark value={translator("programManagement.bos-minors.minor-type")} />
                  <Item name="minor_type" className="mb-0" rules={[{ required: true }]}>
                    <AntdSelect options={getMinorTypeDropdownData()} />
                  </Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>

            {/* Add Minors Section */}
            <Text className="mt-0.5 fs-5 fw-medium">{translator("programManagement.bos-minors.addMinors")}</Text>
          </AntdFlex>

          {/* Start of the bosMinorsList mapping */}
          <AntdRow gutter={152} className="px-0.5">
            <AntdCol span={24}>
              <AntdCard className="rs-ord-add-card-custom">
                {isEditAction ? (
                  <AntdRow gutter={16} className="px-1 pt-1">
                    {/* BOS Minor Input */}
                    <AntdCol span={8}>
                      <CustomAsteriskMark value={translator("programManagement.bos-minors.name")} />
                      <Item
                        name={`bos_minor_${initialValues?.uid}`}
                        rules={[{ required: true, message: translator("programManagement.bos-minors.bosMinorVal1") }]}
                      >
                        <AntdInput
                          placeholder={translator("programManagement.bos-minors.placeholderName")}
                          value={initialValues && initialValues?.name}
                          onChange={(e) => handleFieldChange(initialValues?.uid || "", "bos_minor", e.target.value)}
                        />
                      </Item>
                    </AntdCol>

                    {/* BOS Minor Code Input */}
                    <AntdCol span={8}>
                      <CustomAsteriskMark value={translator("programManagement.bos-minors.code")} />
                      <Item
                        name={`bos_minor_code_${initialValues?.uid}`}
                        rules={[
                          { required: true, message: translator("programManagement.bos-minors.bosMinorVal2") },
                          {
                            pattern: BOS_MINOR_CODE_PATTERN,
                            message: translator("programManagement.bos-minors.codeValidation1"),
                          },
                        ]}
                      >
                        <AntdInput
                          placeholder={translator("programManagement.bos-minors.placeHolderCode")}
                          value={initialValues?.code}
                          onChange={(e) =>
                            handleFieldChange(initialValues?.uid || "", "bos_minor_code", e.target.value)
                          }
                        />
                      </Item>
                    </AntdCol>

                    {/* Minor Qualification Title Dropdown */}
                    <AntdCol span={6}>
                      <CustomAsteriskMark value={translator("programManagement.bos-minors.minor_qual_title")} />
                      <Item
                        name={`minor_qualification_title_${initialValues?.uid}`}
                        rules={[
                          { required: true, message: translator("programManagement.bos-minors.minorQualValidation1") },
                        ]}
                      >
                        <AntdSelect
                          placeholder={translator("programManagement.bos-minors.selQualTitle")}
                          options={minorsQualificationListData}
                          value={initialValues?.minor_qual_title_uid}
                          onChange={(value) =>
                            handleFieldChange(initialValues?.uid || "", "minor_qualification_title", value)
                          }
                        />
                      </Item>
                    </AntdCol>
                  </AntdRow>
                ) : (
                  <>
                    {bosMinorsList.map((minor, index) => (
                      <AntdRow gutter={16} key={minor.uid} className="px-1 pt-1">
                        {/* BOS Minor Input */}
                        <AntdCol span={8}>
                          {index === 0 ? (
                            <CustomAsteriskMark value={translator("programManagement.bos-minors.name")} />
                          ) : (
                            <></>
                          )}
                          <Item
                            name={`bos_minor_${minor.uid}`}
                            rules={[
                              { required: true, message: translator("programManagement.bos-minors.bosMinorVal1") },
                            ]}
                          >
                            <AntdInput
                              placeholder={translator("programManagement.bos-minors.placeholderName")}
                              value={minor.bos_minor}
                              onChange={(e) => handleFieldChange(minor.uid, "bos_minor", e.target.value)}
                            />
                          </Item>
                        </AntdCol>

                        {/* BOS Minor Code Input */}
                        <AntdCol span={8}>
                          {index === 0 ? (
                            <CustomAsteriskMark value={translator("programManagement.bos-minors.code")} />
                          ) : (
                            <></>
                          )}
                          <Item
                            name={`bos_minor_code_${minor.uid}`}
                            rules={[
                              { required: true, message: translator("programManagement.bos-minors.bosMinorVal2") },
                              {
                                pattern: /^[a-zA-Z0-9]{0,10}$/,
                                message: translator("programManagement.bos-minors.codeValidation1"),
                              },
                            ]}
                          >
                            <AntdInput
                              placeholder={translator("programManagement.bos-minors.entBosMinorCode")}
                              value={minor.bos_minor_code}
                              onChange={(e) => handleFieldChange(minor.uid, "bos_minor_code", e.target.value)}
                            />
                          </Item>
                        </AntdCol>

                        {/* Minor Qualification Title Dropdown */}
                        <AntdCol span={6}>
                          {index === 0 ? (
                            <CustomAsteriskMark value={translator("programManagement.bos-minors.minor_qual_title")} />
                          ) : (
                            <></>
                          )}
                          <Item
                            name={`minor_qualification_title_${minor.uid}`}
                            rules={[
                              {
                                required: true,
                                message: translator("programManagement.bos-minors.minorQualValidation1"),
                              },
                            ]}
                          >
                            <AntdSelect
                              placeholder={translator("programManagement.bos-minors.selQualTitle")}
                              options={minorsQualificationListData}
                              value={minor.minor_qualification_title}
                              onChange={(value) => handleFieldChange(minor.uid, "minor_qualification_title", value)}
                            />
                          </Item>
                        </AntdCol>

                        {/* Delete Button */}
                        {!isEditAction && bosMinorsList.length > 1 && (
                          <AntdCol span={2}>
                            <AntdButton
                              type="text"
                              className="p-0.5"
                              style={{ position: "absolute", right: "26px" }}
                              onClick={() => handleRemoveBOSMinor && handleRemoveBOSMinor(minor.uid)}
                            >
                              <DELETE_BUTTON />
                            </AntdButton>
                          </AntdCol>
                        )}
                      </AntdRow>
                    ))}

                    {!isEditAction && (
                      <AntdFlex className="rs-ord-add-card-footer px-1 py-0.75">
                        <AntdButton
                          type="primary"
                          className="footer-action-btn mr-0.5 blue-hover-btn"
                          icon={<PlusOutlined />}
                          onClick={handleAddBOSMinor}
                        />
                        <AntdTypography.Text className="fs-3 footer-text mx-0.1">
                          {translator("programManagement.bos-minors.add-bos-minor")}
                        </AntdTypography.Text>
                      </AntdFlex>
                    )}
                  </>
                )}
              </AntdCard>
            </AntdCol>
          </AntdRow>
        </>
      )}
    </AntdForm>
  );
};

export default BOSMinorModalBody;
