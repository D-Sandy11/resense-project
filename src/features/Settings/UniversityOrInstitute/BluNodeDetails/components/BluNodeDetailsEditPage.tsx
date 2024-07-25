import React from "react";
import { Typography, AntdForm, AntdFlex, AntdSelect, AntdTooltip } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import { bluNodeDetailsModifier } from "@/features/Settings/UniversityOrInstitute/utils";

import {
  IbluNodeDetailsEditModal,
  IEduLevelItem,
} from "@/features/Settings/UniversityOrInstitute/universityOrInstitute";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";

import { themeConfig } from "@/ThemeConfig";

const { Text } = Typography;

const BasicDetailsEditModal: React.FC<IbluNodeDetailsEditModal> = ({
  contentTitle,
  setFieldValue,
  values,
  errors,
  touched,
  modalIdentifier,
  selectedItem,
  academicYearsData,
}) => {
  const selectedEduLevel = (selectedItem as IEduLevelItem)?.attributes?.label;
  const selectedActiveFrom = (selectedItem as IEduLevelItem)?.attributes?.active_from;
  const selectedEduUid = (selectedItem as IEduLevelItem)?.attributes?.uid;

  return (
    <>
      {modalIdentifier === bluNodeDetailsModifier.StartingYear && (
        <AntdForm layout="vertical">
          <AntdFlex vertical>
            <AntdFlex gap={12}>
              <Text type="secondary">{contentTitle}</Text>
              <AntdTooltip title={translator("settings.uniInstDetails.startingYearHelpText")}>
                <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
              </AntdTooltip>
            </AntdFlex>

            <AntdForm.Item
              validateStatus={touched.startingYear && errors.startingYear ? "error" : ""}
              help={touched.startingYear && errors.startingYear ? translator(errors.startingYear) : ""}
            >
              <AntdSelect
                placeholder={translator("settings.selectHere")}
                onChange={(value) => setFieldValue("startingYear", value)}
                value={values.startingYear}
                style={{ width: "40%" }}
                options={academicYearsData}
              />
            </AntdForm.Item>
          </AntdFlex>
        </AntdForm>
      )}

      {modalIdentifier === bluNodeDetailsModifier.EduLevelOffer && (
        <AntdForm layout="vertical">
          <AntdFlex gap="large" justify="space-between">
            <AntdFlex vertical className="flex-1">
              <Text type="secondary">{contentTitle}</Text>
              <div>
                <Text>{selectedEduLevel}</Text>
              </div>
            </AntdFlex>
            <AntdFlex vertical className="flex-1">
              <Text type="secondary">{translator("settings.uniInstDetails.activeFrom")}</Text>
              <AntdForm.Item
                validateStatus={touched.activeFrom && errors.activeFrom ? "error" : ""}
                help={touched.activeFrom && errors.activeFrom ? translator(errors.activeFrom) : ""}
              >
                <AntdSelect
                  placeholder={translator("settings.selectHere")}
                  onChange={(value) => {
                    setFieldValue("activeFrom", value);
                    setFieldValue("selectedEduId", selectedEduUid);
                  }}
                  value={values.activeFrom || selectedActiveFrom}
                  options={academicYearsData}
                />
              </AntdForm.Item>
            </AntdFlex>
          </AntdFlex>
        </AntdForm>
      )}
    </>
  );
};

export default BasicDetailsEditModal;
