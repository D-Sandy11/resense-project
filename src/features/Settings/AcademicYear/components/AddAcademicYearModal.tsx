import React from "react";
import dayjs from "dayjs";

import { AntdTypography, AntdFlex, AntdDatePicker, AntdForm, AntdSelect } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { IAcademicYearAddFormProps } from "@/features/Settings/AcademicYear/academicYear";

const { Title, Text } = AntdTypography;
const { Option } = AntdSelect;

const AddAcademicYearEditModel: React.FC<IAcademicYearAddFormProps> = ({
  values,
  errors,
  setFieldValue,
  dropDown,
  onAcademicYearChange,
}) => {
  const dateFormat = "YYYY-MM-DD";
  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical gap="small">
        <AntdFlex justify="space-between">
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.selectAcademicYear")}</Text>
            <AntdForm.Item
              validateStatus={errors.selectStartDate ? "error" : ""}
              help={errors.selectStartDate ? translator(errors.selectStartDate) : ""}
            >
              <AntdSelect
                value={values.academicYear}
                onChange={(value) => {
                  onAcademicYearChange(value);
                  setFieldValue("academicYear", value);
                }}
                placeholder="Select academic year"
              >
                {dropDown.map((year) => (
                  <Option key={year.value} value={year.value}>
                    {year.label}
                  </Option>
                ))}
              </AntdSelect>
            </AntdForm.Item>
          </AntdFlex>
        </AntdFlex>

        <Title level={5}>{translator("settings.academicYear.diploma")}</Title>

        <AntdFlex justify="space-between">
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearstartDate")}</Text>
            <AntdForm.Item
              validateStatus={errors.diplomaStartDate ? "error" : ""}
              help={errors.diplomaStartDate ? translator(errors.diplomaStartDate) : ""}
            >
              <AntdDatePicker
                value={values.diplomaStartDate ? dayjs(values.diplomaStartDate, dateFormat) : null}
                format={dateFormat}
                onChange={(date) => setFieldValue("diplomaStartDate", date ? date.format(dateFormat) : undefined)}
              />
            </AntdForm.Item>
          </AntdFlex>
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearEndDate")}</Text>
            <AntdForm.Item
              validateStatus={errors.diplomaEndDate ? "error" : ""}
              help={errors.diplomaEndDate ? translator(errors.diplomaEndDate) : ""}
            >
              <AntdDatePicker
                value={values.diplomaEndDate ? dayjs(values.diplomaEndDate, dateFormat) : null}
                format={dateFormat}
                onChange={(date) => setFieldValue("diplomaEndDate", date ? date.format(dateFormat) : undefined)}
              />
            </AntdForm.Item>
          </AntdFlex>
        </AntdFlex>

        <Title level={5}>{translator("settings.academicYear.ug")}</Title>

        <AntdFlex justify="space-between">
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearstartDate")}</Text>
            <AntdForm.Item
              validateStatus={errors.ugStartDate ? "error" : ""}
              help={errors.ugStartDate ? translator(errors.ugStartDate) : ""}
            >
              <AntdDatePicker
                value={values.ugStartDate ? dayjs(values.ugStartDate, dateFormat) : null}
                format={dateFormat}
                onChange={(date) => setFieldValue("ugStartDate", date ? date.format(dateFormat) : undefined)}
              />
            </AntdForm.Item>
          </AntdFlex>
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearEndDate")}</Text>
            <AntdForm.Item
              validateStatus={errors.ugEndDate ? "error" : ""}
              help={errors.ugEndDate ? translator(errors.ugEndDate) : ""}
            >
              <AntdDatePicker
                value={values.ugEndDate ? dayjs(values.ugEndDate, dateFormat) : null}
                format={dateFormat}
                onChange={(date) => setFieldValue("ugEndDate", date ? date.format(dateFormat) : undefined)}
              />
            </AntdForm.Item>
          </AntdFlex>
        </AntdFlex>

        <Title level={5}>{translator("settings.academicYear.pg")}</Title>

        <AntdFlex justify="space-between">
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearstartDate")}</Text>
            <AntdForm.Item
              validateStatus={errors.pgStartDate ? "error" : ""}
              help={errors.pgStartDate ? translator(errors.pgStartDate) : ""}
            >
              <AntdDatePicker
                value={values.pgStartDate ? dayjs(values.pgStartDate, dateFormat) : null}
                format={dateFormat}
                onChange={(date) => setFieldValue("pgStartDate", date ? date.format(dateFormat) : undefined)}
              />
            </AntdForm.Item>
          </AntdFlex>
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearEndDate")}</Text>
            <AntdForm.Item
              validateStatus={errors.pgEndDate ? "error" : ""}
              help={errors.pgEndDate ? translator(errors.pgEndDate) : ""}
            >
              <AntdDatePicker
                value={values.pgEndDate ? dayjs(values.pgEndDate, dateFormat) : null}
                format={dateFormat}
                onChange={(date) => setFieldValue("pgEndDate", date ? date.format(dateFormat) : undefined)}
              />
            </AntdForm.Item>
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
    </AntdForm>
  );
};

export default AddAcademicYearEditModel;
