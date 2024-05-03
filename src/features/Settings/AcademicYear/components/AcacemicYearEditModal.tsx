import React from "react";
import { AntdFlex, AntdTypography, AntdDatePicker, AntdCheckbox, AntdForm } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { IAcademicYearEditFormProps } from "@/features/Settings/settings";

const { Title, Text } = AntdTypography;

const AcademicYearEditForm: React.FC<IAcademicYearEditFormProps> = ({ formik }) => {
  const { setFieldValue, values } = formik;

  return (
    <AntdForm>
      <AntdFlex vertical gap="middle">
        <AntdFlex vertical>
          <Title level={5}>{translator("settings.academicYear.title")}</Title>
          <Text>{translator("settings.academicYear.date")}</Text>
        </AntdFlex>

        <AntdTypography.Title level={5}>{translator("settings.academicYear.diploma")}</AntdTypography.Title>

        <AntdFlex justify="space-between">
          <AntdFlex vertical gap="small">
            <Text>{translator("settings.academicYear.academicyearstartDate")}</Text>
            <AntdDatePicker value={values.startDate} onChange={(value) => setFieldValue("startDate", value)} />
          </AntdFlex>
          <AntdFlex vertical gap="small">
            <Text>{translator("settings.academicYear.academicyearEndDate")}</Text>
            <AntdDatePicker value={values.endDate} onChange={(value) => setFieldValue("endDate", value)} />
          </AntdFlex>
        </AntdFlex>

        <AntdCheckbox checked={values.applyToAll} onChange={(e) => setFieldValue("applyToAll", e.target.checked)}>
          {translator("settings.academicYear.checkboxText")}
        </AntdCheckbox>
      </AntdFlex>
    </AntdForm>
  );
};

export default AcademicYearEditForm;
