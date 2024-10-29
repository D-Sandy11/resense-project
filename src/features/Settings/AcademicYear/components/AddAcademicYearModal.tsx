import React from "react";
import { AntdTypography, AntdFlex, AntdForm, AntdSelect, AntdCol, AntdRow } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { IAcademicYearAddFormProps } from "@/features/Settings/AcademicYear/academicYear";
import AcademicYearSection from "./AcademicYearSection";

const { Text } = AntdTypography;

const AddAcademicYearEditModel: React.FC<IAcademicYearAddFormProps> = ({
  values,
  errors,
  setFieldValue,
  dropDown,
  onAcademicYearChange,
  autoFetchDates = [],
}) => {
  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical gap="small">
        <AntdRow>
          <AntdCol span={12}>
            <AntdFlex vertical gap="small">
              <Text className="fs-3 form-label-text">{translator("settings.academicYear.selectAcademicYear")}</Text>
              <AntdForm.Item
                validateStatus={errors.academicYear ? "error" : ""}
                help={errors.academicYear ? translator(errors.academicYear) : ""}
                required
              >
                <AntdSelect
                  value={values.academicYear || undefined}
                  onChange={(value) => {
                    onAcademicYearChange(value);
                    setFieldValue("academicYear", value);
                  }}
                  placeholder={translator("settings.academicYear.selectAcademicYear")}
                  options={dropDown}
                />
              </AntdForm.Item>
            </AntdFlex>
          </AntdCol>
        </AntdRow>

        {values.academicYear &&
          (autoFetchDates.length > 0 ? (
            autoFetchDates.map(({ edu_level }) => (
              <AcademicYearSection
                key={edu_level}
                level={edu_level}
                values={values}
                errors={errors}
                setFieldValue={setFieldValue}
              />
            ))
          ) : (
            <AntdRow>
              <AntdCol span={24}>
                <Text type="warning">{translator("settings.academicYear.noEducationLevels")}</Text>
              </AntdCol>
            </AntdRow>
          ))}
      </AntdFlex>
    </AntdForm>
  );
};

export default AddAcademicYearEditModel;
