import React from "react";
import dayjs from "dayjs";

import { AntdFlex, AntdTypography, AntdDatePicker, AntdCheckbox, AntdForm } from "@/core/AntdWrappers";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import translator from "@/i18n/translator";
import { STANDARD_DATE_FORMAT } from "@/utils/constants/dateConstants";

import { IAcademicYearEditFormProps } from "@/features/Settings/AcademicYear/academicYear";

const { Text } = AntdTypography;

const AcademicYearEditForm: React.FC<IAcademicYearEditFormProps> = ({
  values,
  errors,
  setFieldValue,
  touched,
  editFormik,
}) => {
  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical gap={20}>
        <AntdFlex vertical>
          <Text className="fs-3 form-label-text">{translator("settings.academicYear.title")}</Text>
          <Text className="fs-4">{values.academicYear}</Text>
        </AntdFlex>

        <Text className="fs-3 fw-bold">{values.academicType}</Text>

        <AntdFlex justify="space-between">
          <AntdFlex vertical gap="small">
            <CustomAsteriskMark value={translator("settings.academicYear.academicyearstartDate")} />
            <AntdForm.Item
              validateStatus={errors.startDate && touched.startDate ? "error" : ""}
              help={errors.startDate && touched.startDate ? translator(errors.startDate) : ""}
            >
              <AntdDatePicker
                value={values.startDate ? dayjs(values.startDate) : null}
                format={STANDARD_DATE_FORMAT}
                onChange={(date) => {
                  if (date && date.isValid()) {
                    setFieldValue("startDate", date.format("YYYY/MM/DD"));
                  }
                }}
                className="wp100"
                placement="bottomLeft"
                disabledDate={(current) => {
                  const academicYearStart = dayjs(values.academicYear.split("-")[0]);
                  return current && current < academicYearStart;
                }}
              />
            </AntdForm.Item>
          </AntdFlex>
          <AntdFlex vertical gap="small">
            <CustomAsteriskMark value={translator("settings.academicYear.academicyearEndDate")} />
            <AntdForm.Item
              validateStatus={errors.endDate && touched.endDate ? "error" : ""}
              help={errors.endDate && touched.endDate ? translator(errors.endDate) : ""}
            >
              <AntdDatePicker
                value={values.endDate ? dayjs(values.endDate) : null}
                format={STANDARD_DATE_FORMAT}
                onChange={(date) => {
                  if (date && date.isValid()) {
                    setFieldValue("endDate", date.format("YYYY/MM/DD"));
                  }
                }}
                className="wp100"
                placement="bottomLeft"
                disabledDate={(current) => {
                  const academicYearStart = dayjs(values.academicYear.split("-")[0]);
                  return current && current < academicYearStart;
                }}
              />
            </AntdForm.Item>
          </AntdFlex>
        </AntdFlex>

        <AntdForm.Item
          validateStatus={errors.applyToAll && touched.applyToAll ? "error" : ""}
          help={errors.applyToAll && touched.applyToAll ? translator(errors.applyToAll) : ""}
        >
          <AntdCheckbox name="applyToAll" checked={values.applyToAll} onChange={editFormik.handleChange}>
            {translator("settings.academicYear.checkboxText")}
          </AntdCheckbox>
        </AntdForm.Item>
      </AntdFlex>
    </AntdForm>
  );
};

export default AcademicYearEditForm;
