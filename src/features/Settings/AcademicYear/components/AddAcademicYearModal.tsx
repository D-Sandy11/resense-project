import React from "react";
import { AntdTypography, AntdFlex, AntdDatePicker, AntdForm } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { IAcademicYearEditFormProps } from "@/features/Settings/settings";

const { Title, Text } = AntdTypography;

const AddAcademicYearEditModel: React.FC<IAcademicYearEditFormProps> = ({ formik }) => {
  const { setFieldValue, values } = formik;

  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical gap="small">
        <AntdFlex vertical={true}>
          <Title level={5}>{translator("settings.academicYear.title")}</Title>
          <Text>{translator("settings.academicYear.date")}</Text>
        </AntdFlex>

        <AntdFlex justify="space-between">
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.selectAcademicYear")}</Text>
            <AntdDatePicker value={values.startDate} onChange={(value) => setFieldValue("startDate", value)} />
          </AntdFlex>
        </AntdFlex>

        <Title level={5}>{translator("settings.academicYear.diploma")}</Title>

        <AntdFlex justify="space-between">
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearstartDate")}</Text>
            <AntdDatePicker value={values.startDate} onChange={(value) => setFieldValue("startDate", value)} />
          </AntdFlex>
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearEndDate")}</Text>
            <AntdDatePicker value={values.endDate} onChange={(value) => setFieldValue("endDate", value)} />
          </AntdFlex>
        </AntdFlex>
        <Title level={5}>{translator("settings.academicYear.ug")}</Title>

        <AntdFlex justify="space-between">
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearstartDate")}</Text>
            <AntdDatePicker value={values.startDate} onChange={(value) => setFieldValue("startDate", value)} />
          </AntdFlex>
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearEndDate")}</Text>
            <AntdDatePicker value={values.endDate} onChange={(value) => setFieldValue("endDate", value)} />
          </AntdFlex>
        </AntdFlex>
        <Title level={5}>{translator("settings.academicYear.pg")}</Title>

        <AntdFlex justify="space-between">
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearstartDate")}</Text>
            <AntdDatePicker value={values.startDate} onChange={(value) => setFieldValue("startDate", value)} />
          </AntdFlex>
          <AntdFlex vertical>
            <Text>{translator("settings.academicYear.academicyearEndDate")}</Text>
            <AntdDatePicker value={values.endDate} onChange={(value) => setFieldValue("endDate", value)} />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
    </AntdForm>
  );
};

export default AddAcademicYearEditModel;
