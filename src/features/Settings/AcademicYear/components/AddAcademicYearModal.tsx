import React from "react";
import dayjs from "dayjs";

import { AntdTypography, AntdFlex, AntdDatePicker, AntdForm, AntdSelect } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import { DATE_FORMAT_YYYY_MM_DD } from "@/utils/constants/dateConstants";

import { IAcademicYearAddFormProps } from "@/features/Settings/AcademicYear/academicYear";

const { Title, Text } = AntdTypography;

const AddAcademicYearEditModel: React.FC<IAcademicYearAddFormProps> = ({
  values,
  errors,
  setFieldValue,
  dropDown,
  onAcademicYearChange,
}) => {
  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical gap="small">
        <AntdFlex justify="space-between">
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.selectAcademicYear")}</Text>
            <AntdForm.Item
              validateStatus={errors.selectStartDate ? "error" : ""}
              help={errors.selectStartDate ? translator(errors.selectStartDate) : ""}
              required
            >
              <AntdSelect
                value={values.academicYear}
                onChange={(value) => {
                  onAcademicYearChange(value);
                  setFieldValue("academicYear", value);
                }}
                placeholder={translator("settings.academicYear.selectAcademicYear")}
                options={dropDown}
              />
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
              required
            >
              <AntdDatePicker
                value={values.diplomaStartDate ? dayjs(values.diplomaStartDate, DATE_FORMAT_YYYY_MM_DD) : null}
                format={DATE_FORMAT_YYYY_MM_DD}
                onChange={(date) =>
                  setFieldValue("diplomaStartDate", date ? date.format(DATE_FORMAT_YYYY_MM_DD) : undefined)
                }
                className="wp100"
              />
            </AntdForm.Item>
          </AntdFlex>
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearEndDate")}</Text>
            <AntdForm.Item
              validateStatus={errors.diplomaEndDate ? "error" : ""}
              help={errors.diplomaEndDate ? translator(errors.diplomaEndDate) : ""}
              required
            >
              <AntdDatePicker
                value={values.diplomaEndDate ? dayjs(values.diplomaEndDate, DATE_FORMAT_YYYY_MM_DD) : null}
                format={DATE_FORMAT_YYYY_MM_DD}
                onChange={(date) =>
                  setFieldValue("diplomaEndDate", date ? date.format(DATE_FORMAT_YYYY_MM_DD) : undefined)
                }
                className="wp100"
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
              required
            >
              <AntdDatePicker
                value={values.ugStartDate ? dayjs(values.ugStartDate, DATE_FORMAT_YYYY_MM_DD) : null}
                format={DATE_FORMAT_YYYY_MM_DD}
                onChange={(date) =>
                  setFieldValue("ugStartDate", date ? date.format(DATE_FORMAT_YYYY_MM_DD) : undefined)
                }
                className="wp100"
              />
            </AntdForm.Item>
          </AntdFlex>
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearEndDate")}</Text>
            <AntdForm.Item
              validateStatus={errors.ugEndDate ? "error" : ""}
              help={errors.ugEndDate ? translator(errors.ugEndDate) : ""}
              required
            >
              <AntdDatePicker
                value={values.ugEndDate ? dayjs(values.ugEndDate, DATE_FORMAT_YYYY_MM_DD) : null}
                format={DATE_FORMAT_YYYY_MM_DD}
                onChange={(date) => setFieldValue("ugEndDate", date ? date.format(DATE_FORMAT_YYYY_MM_DD) : undefined)}
                className="wp100"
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
              required
            >
              <AntdDatePicker
                value={values.pgStartDate ? dayjs(values.pgStartDate, DATE_FORMAT_YYYY_MM_DD) : null}
                format={DATE_FORMAT_YYYY_MM_DD}
                onChange={(date) =>
                  setFieldValue("pgStartDate", date ? date.format(DATE_FORMAT_YYYY_MM_DD) : undefined)
                }
                className="wp100"
              />
            </AntdForm.Item>
          </AntdFlex>
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearEndDate")}</Text>
            <AntdForm.Item
              validateStatus={errors.pgEndDate ? "error" : ""}
              help={errors.pgEndDate ? translator(errors.pgEndDate) : ""}
              required
            >
              <AntdDatePicker
                value={values.pgEndDate ? dayjs(values.pgEndDate, DATE_FORMAT_YYYY_MM_DD) : null}
                format={DATE_FORMAT_YYYY_MM_DD}
                onChange={(date) => setFieldValue("pgEndDate", date ? date.format(DATE_FORMAT_YYYY_MM_DD) : undefined)}
                className="wp100"
              />
            </AntdForm.Item>
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
    </AntdForm>
  );
};

export default AddAcademicYearEditModel;
