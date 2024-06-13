import React from "react";
import { Typography, AntdForm, Select, AntdRow, AntdCol } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import { IbluNodeDetailsEditModal } from "../universityOrInstitute";
import {
  bluNodeDetailsModifier,
  startingYearOptions,
  activeFromOptions,
} from "@/features/Settings/UniversityOrInstitute/utils";

const { Text } = Typography;

const BasicDetailsEditModal: React.FC<IbluNodeDetailsEditModal> = ({
  contentTitle,
  setFieldValue,
  values,
  errors,
  touched,
  modalIdentifier,
}) => {
  return (
    <AntdForm layout="vertical">
      {modalIdentifier === bluNodeDetailsModifier.StartingYear && (
        <AntdRow>
          <AntdCol span={12}>
            <AntdRow>
              <AntdCol span={12}>
                <Text className="fs-3 form-label-text d-block mb-0.5">
                  {contentTitle}
                  <Text className="error-message fs-2">*</Text>
                </Text>
                <AntdForm.Item
                  validateStatus={touched.startingYear && errors.startingYear ? "error" : ""}
                  help={touched.startingYear && errors.startingYear ? translator(errors.startingYear) : ""}
                >
                  <Select
                    placeholder={translator("settings.selectHere")}
                    onChange={(value) => setFieldValue("startingYear", value)}
                    value={values.startingYear}
                  >
                    {startingYearOptions.map((option) => (
                      <Select.Option key={option.value} value={option.value} name="startingYear">
                        {option.label}
                      </Select.Option>
                    ))}
                  </Select>
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdCol>
        </AntdRow>
      )}

      {(modalIdentifier === bluNodeDetailsModifier.EduLevelOffer1 ||
        modalIdentifier === bluNodeDetailsModifier.EduLevelOffer2) && (
        <AntdRow>
          <AntdCol span={12}>
            <AntdRow>
              <AntdCol span={24}>
                <Text className="fs-3 form-label-text d-block mb-0.5">
                  {contentTitle} <Text className="error-message fs-2">*</Text>
                </Text>
                <div>
                  <Text>{values.eduLevelOffer1}</Text>
                </div>
              </AntdCol>
            </AntdRow>
          </AntdCol>
          <AntdCol span={12}>
            <AntdRow>
              <AntdCol span={12}>
                <Text className="fs-3 form-label-text">
                  {translator("settings.uniInstDetails.activeFrom")} <Text className="error-message fs-2">*</Text>
                </Text>
                <AntdForm.Item
                  validateStatus={touched.eduLevelOffer1 && errors.eduLevelOffer1 ? "error" : ""}
                  help={touched.eduLevelOffer1 && errors.eduLevelOffer1 ? translator(errors.eduLevelOffer1) : ""}
                >
                  <Select
                    placeholder={translator("settings.selectHere")}
                    onChange={(value) => setFieldValue("activeFrom", value)}
                    value={values.startingYear}
                    style={{ width: "100%" }}
                  >
                    {activeFromOptions.map((option) => (
                      <Select.Option key={option.value} value={option.value} name="startingYear">
                        {option.label}
                      </Select.Option>
                    ))}
                  </Select>
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdCol>
        </AntdRow>
      )}
    </AntdForm>
  );
};

export default BasicDetailsEditModal;
