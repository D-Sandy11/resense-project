import React from "react";
import { AntdFlex, Typography, AntdForm, Select } from "@/core/AntdWrappers";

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
        <AntdFlex vertical>
          <AntdFlex>
            <Text type="secondary">{contentTitle}</Text>
          </AntdFlex>

          <AntdForm.Item
            validateStatus={touched.startingYear && errors.startingYear ? "error" : ""}
            help={touched.startingYear && errors.startingYear ? translator(errors.startingYear) : ""}
          >
            <Select
              placeholder={translator("settings.selectHere")}
              onChange={(value) => setFieldValue("startingYear", value)}
              value={values.startingYear}
              style={{ width: "40%" }}
            >
              {startingYearOptions.map((option) => (
                <Select.Option key={option.value} value={option.value} name="startingYear">
                  {option.label}
                </Select.Option>
              ))}
            </Select>
          </AntdForm.Item>
        </AntdFlex>
      )}

      {(modalIdentifier === bluNodeDetailsModifier.EduLevelOffer1 ||
        modalIdentifier === bluNodeDetailsModifier.EduLevelOffer2) && (
        <AntdFlex gap="large" justify="space-between">
          <AntdFlex vertical className="flex-1">
            <Text type="secondary">{contentTitle}</Text>
            <div>
              <Text>{values.eduLevelOffer1}</Text>
            </div>
          </AntdFlex>
          <AntdFlex vertical className="flex-1">
            <Text type="secondary">{translator("settings.uniInstDetails.activeFrom")}</Text>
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
          </AntdFlex>
        </AntdFlex>
      )}
    </AntdForm>
  );
};

export default BasicDetailsEditModal;
