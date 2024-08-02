import React from "react";
import dayjs from "dayjs";

import {
  AntdFlex,
  AntdTypography,
  AntdDatePicker,
  AntdCheckbox,
  AntdForm,
  AntdRow,
  AntdCol,
} from "@/core/AntdWrappers";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import translator from "@/i18n/translator";
import { STANDARD_DATE_FORMAT } from "@/utils/constants/dateConstants";
import { END_DATE, START_DATE } from "@/features/Settings/constants";

import { IAcademicYearEditFormProps } from "@/features/Settings/AcademicYear/academicYear";

const { Text } = AntdTypography;

const AcademicYearEditForm: React.FC<IAcademicYearEditFormProps> = ({ values, errors, setFieldValue, editFormik }) => {
  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical gap="middle">
        <AntdFlex vertical>
          <Text className="fs-3 form-label-text">{translator("settings.academicYear.title")}</Text>
          <Text className="fs-4">{values.academicYear}</Text>
        </AntdFlex>

        <Text className="fs-3 fw-bold">{values.academicType}</Text>

        <AntdRow gutter={[20, 20]} className="mb-1.5">
          <AntdCol span={12}>
            <AntdRow>
              <AntdCol span={12}>
                <AntdForm.Item
                  validateStatus={errors.startDate ? "error" : ""}
                  help={errors.startDate ? translator(errors.startDate ?? "") : ""}
                >
                  <CustomAsteriskMark value={translator("settings.academicYear.academicyearstartDate")} />
                  <AntdDatePicker
                    value={values.startDate ? dayjs(values.startDate) : null}
                    format={STANDARD_DATE_FORMAT}
                    onChange={(date) => {
                      if (date && date.isValid()) {
                        setFieldValue(START_DATE, date.format("YYYY/MM/DD"));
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
              </AntdCol>
            </AntdRow>
          </AntdCol>

          <AntdCol span={12}>
            <AntdRow>
              <AntdCol span={12}>
                <AntdForm.Item
                  validateStatus={errors.endDate ? "error" : ""}
                  help={errors.endDate ? translator(errors.endDate ?? "") : ""}
                >
                  <CustomAsteriskMark value={translator("settings.academicYear.academicyearEndDate")} />
                  <AntdDatePicker
                    value={values.endDate ? dayjs(values.endDate) : null}
                    format={STANDARD_DATE_FORMAT}
                    onChange={(date) => {
                      if (date && date.isValid()) {
                        setFieldValue(END_DATE, date.format("YYYY/MM/DD"));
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
              </AntdCol>
            </AntdRow>
          </AntdCol>
        </AntdRow>

        <AntdCheckbox name="applyToAll" checked={values.applyToAll} onChange={editFormik.handleChange}>
          {translator("settings.academicYear.checkboxText")}
        </AntdCheckbox>
      </AntdFlex>
    </AntdForm>
  );
};

export default AcademicYearEditForm;
