import React from "react";
import dayjs from "dayjs";

import { AntdDatePicker, AntdForm, AntdTypography, AntdRow, AntdCol } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import { STANDARD_DATE_FORMAT } from "@/utils/constants/dateConstants";

import { IAcademicYearSection } from "@/features/Settings/AcademicYear/academicYear";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const { Title } = AntdTypography;

const AcademicYearSection: React.FC<IAcademicYearSection> = ({ level, values, errors, setFieldValue }) => {
  const startDateField = `${level}StartDate`;
  const endDateField = `${level}EndDate`;
  const academicYearStart = dayjs(values.academicYear.split("-")[0]);

  return (
    <>
      <Title level={5}>{translator(`settings.academicYear.${level}`)}</Title>

      <AntdRow>
        <AntdCol span={12}>
          <AntdRow>
            <AntdCol span={12}>
              <AntdForm.Item
                validateStatus={errors[startDateField] ? "error" : ""}
                help={errors[startDateField] ? translator(errors[startDateField] ?? "") : ""}
              >
                <CustomAsteriskMark value={translator("settings.academicYear.academicyearstartDate")} />
                <AntdDatePicker
                  value={values[startDateField] ? dayjs(values[startDateField]) : null}
                  format={STANDARD_DATE_FORMAT}
                  onChange={(date) => {
                    if (date && date.isValid()) {
                      setFieldValue(startDateField, date.format("YYYY/MM/DD"));
                    }
                  }}
                  className="wp100"
                  placement="bottomLeft"
                  disabledDate={(current) => {
                    return current && current < academicYearStart;
                  }}
                  defaultPickerValue={values[startDateField] ? dayjs(values[startDateField]) : academicYearStart}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdCol>

        <AntdCol span={12}>
          <AntdRow>
            <AntdCol span={12}>
              <AntdForm.Item
                validateStatus={errors[endDateField] ? "error" : ""}
                help={errors[endDateField] ? translator(errors[endDateField] ?? "") : ""}
              >
                <CustomAsteriskMark value={translator("settings.academicYear.academicyearEndDate")} />
                <AntdDatePicker
                  value={values[endDateField] ? dayjs(values[endDateField]) : null}
                  format={STANDARD_DATE_FORMAT}
                  onChange={(date) => {
                    if (date && date.isValid()) {
                      setFieldValue(endDateField, date.format("YYYY/MM/DD"));
                    }
                  }}
                  className="wp100"
                  placement="bottomLeft"
                  disabledDate={(current) => {
                    const academicYearStart = dayjs(values.academicYear.split("-")[0]);
                    return current && current < academicYearStart;
                  }}
                  defaultPickerValue={values[endDateField] ? dayjs(values[endDateField]) : academicYearStart}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdCol>
      </AntdRow>
    </>
  );
};

export default AcademicYearSection;
