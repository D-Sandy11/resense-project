import React from "react";
import dayjs from "dayjs";

import { AntdFlex, AntdTypography, AntdDatePicker, AntdCheckbox, AntdForm } from "@/core/AntdWrappers";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import translator from "@/i18n/translator";

import { IAcademicYearEditFormProps } from "@/features/Settings/AcademicYear/academicYear";

const { Text } = AntdTypography;

const AcademicYearEditForm: React.FC<IAcademicYearEditFormProps> = ({
  values,
  errors,
  setFieldValue,
  touched,
  editFormik,
}) => {
  const dateFormat = "YYYY-MM-DD";

  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical gap={20}>
        <AntdFlex vertical>
          <CustomAsteriskMark value={translator("settings.academicYear.title")} />
          <Text className="fs-4">{values.academicYear}</Text>
        </AntdFlex>

        <Text className="fs-3 fw-bold">{translator("settings.academicYear.diploma")}</Text>

        <AntdFlex justify="space-between">
          <AntdFlex vertical gap="small">
            <Text>{translator("settings.academicYear.academicyearstartDate")}</Text>
            <AntdForm.Item
              validateStatus={errors.startDate && touched.startDate ? "error" : ""}
              help={errors.startDate && touched.startDate ? translator(errors.startDate) : ""}
            >
              <AntdDatePicker
                value={values.startDate ? dayjs(values.startDate, dateFormat) : null}
                format={dateFormat}
                onChange={(date) => setFieldValue("startDate", date ? date.format(dateFormat) : undefined)}
                className="wp100"
              />
            </AntdForm.Item>
          </AntdFlex>
          <AntdFlex vertical gap="small">
            <Text>{translator("settings.academicYear.academicyearEndDate")}</Text>
            <AntdForm.Item
              validateStatus={errors.endDate && touched.endDate ? "error" : ""}
              help={errors.endDate && touched.endDate ? translator(errors.endDate) : ""}
            >
              <AntdDatePicker
                value={values.endDate ? dayjs(values.startDate, dateFormat) : null}
                format={dateFormat}
                onChange={(date) => setFieldValue("endDate", date ? date.format(dateFormat) : undefined)}
                className="wp100"
              />
            </AntdForm.Item>
          </AntdFlex>
        </AntdFlex>

        <AntdForm.Item
          validateStatus={errors.applyToAll && touched.applyToAll ? "error" : ""}
          help={errors.applyToAll && touched.applyToAll ? translator(errors.applyToAll) : ""}
        >
          <AntdCheckbox
            checked={values.checked}
            onChange={editFormik.handleChange}
            //onChange={(e) => setFieldValue("applyToAll", e.target.checked)}
          >
            {translator("settings.academicYear.checkboxText")}
          </AntdCheckbox>
        </AntdForm.Item>
      </AntdFlex>
    </AntdForm>
  );
};

export default AcademicYearEditForm;
