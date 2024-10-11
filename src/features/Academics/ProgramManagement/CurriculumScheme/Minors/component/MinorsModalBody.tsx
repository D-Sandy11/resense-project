import React from "react";
import { IMinorsModalBody, IValueLabel } from "../../CurriculumScheme";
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
import { getMinorTypeDropdownData } from "../../utils";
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
  // useGlobalPrefix,
  handleAddMinor,
  handleRemoveMinor,
  handleFieldChange,
  minorsList,
  // handleCheckboxChange,
  minorQualificationTitles,
  bosMinorsList,
  handleOfferedByDropdownChange,
  isBosScheme,
}) => {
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
                <AntdCol span={isUniversity ? 8 : 12}>
                  <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-name")} />
                  <Item
                    className="mb-0"
                    name="scheme_uid"
                    initialValue={initialValues ? initialValues?.scheme_uid : curriculumSchemeData?.uid}
                    rules={[{ required: true }]}
                  >
                    {initialValues ? initialValues?.scheme_name : curriculumSchemeData?.name}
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
                        initialValue={selectedEducationUnitValue}
                      >
                        <AntdSelect
                          onChange={(value, option) =>
                            handleEducationalUnitDropdownChange(value, option as IValueLabel)
                          }
                          options={educationUnitList}
                        />
                      </Item>
                    </AntdCol>

                    <AntdCol span={8}>
                      <CustomAsteriskMark value={translator("programManagement.minors.offered_by")} />
                      <Item className="mb-0" name="offered_by_uid" rules={[{ required: true }]}>
                        <AntdSelect
                          options={offeredByListData}
                          onSelect={(value) => {
                            handleOfferedByDropdownChange(value);
                          }}
                        />
                      </Item>
                    </AntdCol>
                  </>
                )}

                {/* if not university, then it will come in same col */}
                {!isUniversity && (
                  <AntdCol span={12}>
                    <CustomAsteriskMark value={translator("programManagement.minors.offered_by")} />
                    <Item className="mb-0" name="offered_by_uid" rules={[{ required: true }]}>
                      <AntdSelect
                        options={offeredByListData}
                        onSelect={(value) => {
                          handleOfferedByDropdownChange(value);
                        }}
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
                      <AntdSelect options={getMinorTypeDropdownData()} />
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
                    {minorsList.map((minor, index) => (
                      <>
                        <AntdRow
                          gutter={16}
                          key={minor.uid}
                          className={index === 0 ? `mb-0 mt-1 px-1` : `mb-0 mt-1 px-1`}
                        >
                          {/* Minor Input (Dropdown or Text Input) */}
                          <AntdCol span={8} className="mb-0">
                            {index === 0 ? <CustomAsteriskMark value="Minor" /> : <></>}
                            <Item
                              name={`bos_minor_${minor.uid}`}
                              rules={[{ required: true, message: "Please enter BOS Minor" }]}
                            >
                              {isUniversity && isBosScheme ? (
                                <AntdSelect
                                  placeholder="Select BOS Minor"
                                  options={bosMinorsList}
                                  value={minor.bos_minor}
                                  onChange={(value) => {
                                    handleFieldChange(minor.uid, "bos_minor", value);
                                  }}
                                />
                              ) : (
                                <AntdInput
                                  placeholder="Enter BOS Minor"
                                  value={minor.bos_minor}
                                  onChange={(e) => handleFieldChange(minor.uid, "bos_minor", e.target.value)}
                                />
                              )}
                            </Item>
                          </AntdCol>

                          {/* Minor Code Input */}
                          <AntdCol span={8} className="mb-0">
                            {index === 0 && (
                              <CustomAsteriskMark value={translator("programManagement.minors.minor_code")} />
                            )}
                            <Item
                              name={`minor_code_${minor.uid}`}
                              rules={[
                                { required: true, message: translator("programManagement.minors.plEntBOSMinorCode") },
                              ]}
                            >
                              <AntdInput
                                placeholder="Enter Minor Code"
                                value={minor.minor_code}
                                onChange={(e) => handleFieldChange(minor.uid, "minor_code", e.target.value)}
                              />
                            </Item>
                          </AntdCol>

                          {/* Minor Qualification Title (non-editable) */}
                          <AntdCol span={6} className="mb-0">
                            {index === 0 && <CustomAsteriskMark value="Minor Qualification Title" />}
                            <Item name={`minor_qualification_title_${minor.uid}`}>
                              <AntdSelect
                                placeholder={translator("programManagement.minors.selMinorQualTitle")}
                                options={minorQualificationTitles}
                                // value={minor.minor_qualification_title}
                              />
                            </Item>
                          </AntdCol>

                          {/* Delete Button */}
                          {minorsList.length > 1 && (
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
