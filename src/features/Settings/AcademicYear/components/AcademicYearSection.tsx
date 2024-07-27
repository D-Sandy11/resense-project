import React from "react";
import dayjs from "dayjs";

import { AntdFlex, AntdDatePicker, AntdForm, AntdTypography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import { DATE_FORMAT_YYYY_MM_DD } from "@/utils/constants/dateConstants";

import { IAcademicYearSection } from "@/features/Settings/AcademicYear/academicYear";

const { Title, Text } = AntdTypography;

const AcademicYearSection: React.FC<IAcademicYearSection> = ({ level, values, errors, setFieldValue }) => {
  const startDateField = `${level}StartDate`;
  const endDateField = `${level}EndDate`;

  return (
    <>
      <Title level={5}>{translator(`settings.academicYear.${level}`)}</Title>

      <AntdFlex justify="space-between">
        <AntdFlex vertical>
          <Text>{translator("settings.academicYear.academicyearstartDate")}</Text>
          <AntdForm.Item
            validateStatus={errors[startDateField] ? "error" : ""}
            help={errors[startDateField] ? translator(errors[startDateField]) : ""}
            required
          >
            <AntdDatePicker
              value={values[startDateField] ? dayjs(values[startDateField], DATE_FORMAT_YYYY_MM_DD) : null}
              format={DATE_FORMAT_YYYY_MM_DD}
              onChange={(date) => setFieldValue(startDateField, date ? date.format(DATE_FORMAT_YYYY_MM_DD) : undefined)}
              className="wp100"
              placement="bottomLeft"
              disabledDate={(current) => {
                const academicYearStart = dayjs(values.academicYear.split("-")[0]);
                return current && current < academicYearStart;
              }}
            />
          </AntdForm.Item>
        </AntdFlex>
        <AntdFlex vertical>
          <Text>{translator("settings.academicYear.academicyearEndDate")}</Text>
          <AntdForm.Item
            validateStatus={errors[endDateField] ? "error" : ""}
            help={errors[endDateField] ? translator(errors[endDateField]) : ""}
            required
          >
            <AntdDatePicker
              value={values[endDateField] ? dayjs(values[endDateField], DATE_FORMAT_YYYY_MM_DD) : null}
              format={DATE_FORMAT_YYYY_MM_DD}
              onChange={(date) => setFieldValue(endDateField, date ? date.format(DATE_FORMAT_YYYY_MM_DD) : undefined)}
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
    </>
  );
};

export default AcademicYearSection;
