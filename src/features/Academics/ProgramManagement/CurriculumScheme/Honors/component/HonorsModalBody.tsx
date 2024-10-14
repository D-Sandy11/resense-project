import React, { useEffect, useState } from "react";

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
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import translator from "@/i18n/translator";

import { humanizeText } from "@/utils/textUtils";

import { IHonorsModalBody } from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import {
  validateUniqueHonorCode,
  validateUniqueName,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";

import { DELETE_BUTTON } from "@/assets/all-svg";
import { PlusOutlined } from "@/core/AntdIconsWrappers";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const HonorsModalBody: React.FC<IHonorsModalBody> = ({
  form,
  formName,
  handleFormSubmit,
  isDeleteAction,
  isEditAction,
  honorsName,
  handleEditHonor,
  initialValues,
  programDropdown,
  selectedProgramValue,
  curriculumSchemeData,
  honorsList,
  handleAddHonor,
  handleRemoveHonor,
  useGlobalPrefix,
  handleGlobalPrefixChange,
}) => {
  useEffect(() => {
    if (initialValues && form) {
      form.setFieldsValue({
        program_uid: initialValues?.program_uid || selectedProgramValue,
        scheme_uid: initialValues?.scheme_uid || curriculumSchemeData?.uid,
      });
    }
  }, [initialValues, selectedProgramValue, form, curriculumSchemeData?.uid]);

  const [honorCode, setHonorCode] = useState("");

  const handleHonorCodeChange = (schemeCode: string, programCode: string, alphanumeric: string) => {
    const concatenatedCode = `${schemeCode}${programCode}${alphanumeric}`;
    setHonorCode(concatenatedCode);
  };

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {humanizeText(honorsName || "")} ?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdFlex vertical={true}>
            {/* --------- Basic Details ---------*/}
            <AntdFlex vertical={true} gap={5}>
              <Text className="fs-5 fw-medium">{translator("evaluationTools.basicInfo")}</Text>
              <AntdRow gutter={152} className="px-0.5">
                {/* Curriculum Scheme Name */}
                <AntdCol span={12}>
                  <CustomAsteriskMark value={translator("programManagement.curriculum-scheme.scheme-name")} />
                  <Item
                    initialValue={isEditAction ? initialValues?.scheme_uid : curriculumSchemeData?.uid} // This will store the UID as the value
                    name="scheme_uid"
                    className="mb-0"
                    rules={[{ required: true }]}
                  >
                    {/* Hidden Input to hold the value */}
                    <AntdInput type="hidden" value={curriculumSchemeData?.uid} />

                    {/* Display the Curriculum Scheme Name */}
                    <AntdInput
                      className="fs-5 fw-medium mb-0"
                      value={isEditAction ? initialValues?.scheme_name : curriculumSchemeData?.name}
                      disabled
                    />
                  </Item>
                </AntdCol>
              </AntdRow>

              <AntdDivider />

              {/* Program Details */}
              <AntdFlex>
                <Text className="fs-5 fw-medium">{translator("programManagement.honors.programDetails")}</Text>
              </AntdFlex>

              {/* Program Dropdown */}
              <AntdRow gutter={152} className="px-0.5">
                <AntdCol span={12}>
                  <CustomAsteriskMark value={translator("programManagement.honors.program")} />
                  <Item
                    name="program_uid"
                    className="mb-0"
                    rules={[{ required: true }]}
                    initialValue={isEditAction ? initialValues?.program_uid : selectedProgramValue}
                  >
                    <AntdSelect options={programDropdown} />
                  </Item>
                </AntdCol>
              </AntdRow>

              <AntdDivider />

              {/* Add Honors  */}
              <AntdFlex>
                <Text className="fs-5 fw-medium">{translator("programManagement.honors.title")}</Text>
              </AntdFlex>
              <AntdRow gutter={152} className="px-0.5">
                <AntdCol span={23}>
                  <AntdCard className="rs-ord-add-card-custom">
                    {isEditAction ? (
                      /* Editing a single honor */
                      <AntdRow gutter={24} className="px-1 pt-1">
                        {/* Honor Name */}
                        <AntdCol span={11}>
                          <CustomAsteriskMark value={translator("programManagement.honors.name")} />
                          <Item
                            name={`honor_name_${initialValues?.uid}`}
                            initialValue={initialValues?.name}
                            rules={[
                              { required: true, message: translator("programManagement.honors.validationName1") },
                              { validator: (_, value) => validateUniqueName(_, value, initialValues?.uid || "", form) },
                            ]}
                            validateTrigger={["onBlur", "onChange"]}
                          >
                            <AntdInput
                              placeholder={translator("programManagement.honors.entHonName")}
                              value={initialValues?.name}
                              onChange={(e) => handleEditHonor(initialValues?.uid || "", { name: e.target.value })}
                            />
                          </Item>
                        </AntdCol>

                        {/* Honor Code */}
                        <AntdCol span={11}>
                          <CustomAsteriskMark value={translator("programManagement.honors.code")} />
                          <Item
                            name={`honor_code_${initialValues?.uid}`}
                            initialValue={initialValues?.code}
                            rules={[
                              { required: true, message: translator("programManagement.honors.plEntHonorCode") },
                              {
                                validator(_, value) {
                                  return validateUniqueHonorCode(_, value || "", initialValues?.uid || "", form);
                                },
                              },
                            ]}
                            validateTrigger={["onBlur", "onChange"]}
                          >
                            <AntdInput
                              placeholder="1-14 Alphanumeric"
                              value={initialValues?.code}
                              onChange={(e) => handleEditHonor(initialValues?.uid || "", { code: e.target.value })}
                              maxLength={14}
                            />
                          </Item>
                        </AntdCol>
                      </AntdRow>
                    ) : (
                      <>
                        {/* Render honor fields */}
                        {honorsList.map((honor, index) => (
                          <AntdRow gutter={24} key={honor.uid} className={`{${index} === 0} ? px-1 pt-1`}>
                            {/* Honor Name */}
                            <AntdCol span={11}>
                              {/* Show label and asterisk only for the first honor */}
                              {honorsList[0].uid === honor.uid && (
                                <CustomAsteriskMark value={translator("programManagement.honors.name")} />
                              )}
                              <Item
                                name={`honor_name_${honor.uid}`} // Use UID instead of index
                                rules={[
                                  { required: true, message: translator("programManagement.honors.validationName1") },
                                  { validator: (_, value) => validateUniqueName(_, value, honor.uid, form) },
                                ]}
                                validateTrigger={["onBlur", "onChange"]}
                              >
                                <AntdInput
                                  placeholder={translator("programManagement.honors.entHonName")}
                                  className={index === 0 ? "mt-2" : ""}
                                  value={honorsName && honorsName}
                                  onChange={(e) => handleEditHonor(honor.uid, { name: e.target.value })}
                                />
                              </Item>
                            </AntdCol>

                            {/* Honor Code */}
                            <AntdCol span={11}>
                              {/* Show label and asterisk only for the first honor */}
                              {honorsList[0].uid === honor.uid && (
                                <>
                                  <CustomAsteriskMark value={translator("programManagement.honors.code")} />
                                  <AntdCheckbox
                                    checked={useGlobalPrefix}
                                    onChange={handleGlobalPrefixChange}
                                    className="mb-0.5"
                                    style={{ marginLeft: "5px" }} // Adjust margin to fit below the label
                                  >
                                    {translator("programManagement.honors.prefixCodeError")}
                                  </AntdCheckbox>
                                </>
                              )}
                              <Item
                                name={`honor_code_${honor.uid}`} // Use UID instead of index
                                rules={[
                                  { required: true, message: translator("programManagement.honors.validationCode1") },
                                  {
                                    validator(_, value) {
                                      return validateUniqueHonorCode(_, value || honorCode, honor.uid, form);
                                    },
                                  },
                                ]}
                                validateTrigger={["onBlur", "onChange"]} // Add validation trigger
                              >
                                {useGlobalPrefix ? (
                                  <AntdFlex gap={10}>
                                    <AntdInput
                                      placeholder={translator("programManagement.curriculum-scheme.scheme-code")}
                                      disabled
                                      value={curriculumSchemeData?.code}
                                      onChange={(e) =>
                                        handleHonorCodeChange(
                                          e.target.value,
                                          curriculumSchemeData?.code || "",
                                          honorCode.split("").slice(2).join(""),
                                        )
                                      } // Pass the updated scheme code and keep the current alphanumeric
                                    />
                                    <AntdInput
                                      placeholder="Program Code"
                                      disabled
                                      value={curriculumSchemeData?.code}
                                      onChange={(e) =>
                                        handleHonorCodeChange(
                                          curriculumSchemeData?.code || "",
                                          e.target.value,
                                          honorCode.split("").slice(2).join(""),
                                        )
                                      } // Pass the updated program code
                                    />
                                    <AntdInput
                                      placeholder="0-2 Alphanumeric"
                                      maxLength={2}
                                      minLength={0}
                                      onChange={(e) =>
                                        handleHonorCodeChange(
                                          curriculumSchemeData?.code || "",
                                          curriculumSchemeData?.code || "",
                                          e.target.value,
                                        )
                                      } // Pass the updated alphanumeric
                                    />
                                  </AntdFlex>
                                ) : (
                                  <AntdInput
                                    placeholder="1-14 Alphanumeric"
                                    onChange={(e) => handleEditHonor(honor.uid, { code: e.target.value })}
                                    maxLength={14}
                                  />
                                )}
                              </Item>
                            </AntdCol>

                            {/* Delete Button */}

                            {honorsList.length > 1 && index >= 1 && (
                              <AntdCol span={2}>
                                <AntdButton
                                  type="text"
                                  className="p-0.5"
                                  style={{ position: "absolute", right: "26px" }}
                                  onClick={() => handleRemoveHonor && handleRemoveHonor(honor.uid)}
                                >
                                  <DELETE_BUTTON />
                                </AntdButton>
                              </AntdCol>
                            )}
                          </AntdRow>
                        ))}

                        {/* Add Honor Button (placed outside the honor list) */}
                        <AntdFlex className="rs-ord-add-card-footer px-1 py-0.75">
                          <AntdButton
                            type="primary"
                            className="footer-action-btn mr-0.5 blue-hover-btn"
                            icon={<PlusOutlined />}
                            onClick={handleAddHonor}
                          />
                          <AntdTypography.Text className="fs-3 footer-text mx-0.1">
                            {translator("programManagement.honors.addHonor")}
                          </AntdTypography.Text>
                        </AntdFlex>
                      </>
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

export default HonorsModalBody;
