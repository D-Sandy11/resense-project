import React from "react";
import dayjs from "dayjs";

import { AntdFlex, AntdTypography, AntdDatePicker, AntdCheckbox, AntdForm } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { IAcademicYearEditFormProps } from "@/features/Settings/AcademicYear/academicYear";

const { Title, Text } = AntdTypography;

const AcademicYearEditForm: React.FC<IAcademicYearEditFormProps> = ({ values, errors, setFieldValue, touched }) => {
  const handleDateChange = (field: string, value: string) => {
    console.log(`${field}: `, value); // Debugging statement
    setFieldValue(field, value);
  };

  const dateFormat = "YYYY-MM-DD";
  console.log("values==> " + JSON.stringify(values));
  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical gap="small">
        <AntdFlex vertical={true}>
          <Title level={5}>{translator("settings.academicYear.title")}</Title>
          <Text>{values.academicYear}</Text>
        </AntdFlex>

        <Title level={5}>{values.academicType}</Title>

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
                onChange={(date) => setFieldValue("startDate", date ? date.format(dateFormat) : null)}

                // value={values.startDate}
                // onChange={(value) => handleDateChange("startDate", value)}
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
                onChange={(date) => setFieldValue("endDate", date ? date.format(dateFormat) : null)}

                //value={values.endDate} onChange={(value) => handleDateChange("endDate", value)}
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
            onChange={(e) => setFieldValue("applyToAll", e.target.checked ? "true" : "false")}
          >
            {translator("settings.academicYear.checkboxText")}
          </AntdCheckbox>
        </AntdForm.Item>
      </AntdFlex>
    </AntdForm>
  );
};

export default AcademicYearEditForm;
