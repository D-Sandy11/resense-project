import React from "react";
import dayjs from "dayjs";

import { AntdForm, Typography, AntdCol, AntdRow, AntdDatePicker, AntdFlex } from "@/core/AntdWrappers";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { STANDARD_DATE_FORMAT } from "@/utils/constants/dateConstants";

import translator from "@/i18n/translator";

import { ITermDurationSection } from "@/features/Settings/TermDuration/termDuration";

const { Text } = Typography;

const TermDurationSection: React.FC<ITermDurationSection> = ({ term, values, errors, setFieldValue }) => {
  const startDateField = `${term}StartDate`;
  const endDateField = `${term}EndDate`;

  return (
    <AntdFlex vertical gap="small">
      <Text className="fs-3 fw-bold">{translator(`settings.termDuration.${term}`)}</Text>
      <AntdRow>
        <AntdCol span={12}>
          <AntdRow>
            <AntdCol span={12}>
              <AntdForm.Item
                validateStatus={errors[startDateField] ? "error" : ""}
                help={errors[startDateField] ? translator(errors[startDateField] ?? "") : ""}
              >
                <CustomAsteriskMark value={translator("settings.termDuration.startDate")} />
                <AntdDatePicker
                  value={values[startDateField] ? dayjs(values[startDateField]) : null}
                  format={STANDARD_DATE_FORMAT}
                  onChange={(date) => {
                    if (date && date.isValid()) {
                      setFieldValue(startDateField, date.format("YYYY/MM/DD"));
                    }
                  }}
                  className="wp100"
                  disabledDate={(current) => {
                    const academicYearStart = dayjs(values.academicYear.split("-")[0]);
                    return current && current < academicYearStart;
                  }}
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
                <CustomAsteriskMark value={translator("settings.termDuration.endDate")} />
                <AntdDatePicker
                  value={values[endDateField] ? dayjs(values[endDateField]) : null}
                  format={STANDARD_DATE_FORMAT}
                  onChange={(date) => {
                    if (date && date.isValid()) {
                      setFieldValue(endDateField, date.format("YYYY/MM/DD"));
                    }
                  }}
                  className="wp100"
                  disabledDate={(current) => {
                    const academicYearStart = dayjs(values.academicYear.split("-")[0]);
                    return current && current < academicYearStart;
                  }}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </AntdCol>
      </AntdRow>
    </AntdFlex>
  );
};

export default TermDurationSection;
