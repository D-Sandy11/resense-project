import React from "react";
import {
  AntdFlex,
  AntdTypography,
  AntdDatePicker,
  AntdCheckbox,
  AntdForm,
  AntdCol,
  AntdRow,
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { IAcademicYearEditFormProps } from "@/features/Settings/settings";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const { Text } = AntdTypography;

const AcademicYearEditForm: React.FC<IAcademicYearEditFormProps> = ({ formik }) => {
  const { setFieldValue, values } = formik;

  return (
    <AntdForm>
      <AntdFlex vertical gap={20}>
        <AntdFlex vertical>
          <CustomAsteriskMark value={translator("settings.academicYear.title")} />
          <Text className="fs-4">{translator("settings.academicYear.date")}</Text>
        </AntdFlex>

        <AntdFlex className="flex-column" gap="small">
          <Text className="fs-3 fw-bold">{translator("settings.academicYear.diploma")}</Text>
          <AntdRow className="mb-1">
            <AntdCol span={12}>
              <AntdRow>
                <AntdCol span={12}>
                  <CustomAsteriskMark value={translator("settings.academicYear.academicyearstartDate")} />
                  <AntdDatePicker
                    value={values.startDate}
                    onChange={(value) => setFieldValue("startDate", value)}
                    className="wp100"
                  />
                </AntdCol>
              </AntdRow>
            </AntdCol>
            <AntdCol span={12}>
              <AntdRow>
                <AntdCol span={12}>
                  <CustomAsteriskMark value={translator("settings.academicYear.academicyearEndDate")} />
                  <AntdDatePicker
                    value={values.endDate}
                    onChange={(value) => setFieldValue("endDate", value)}
                    className="wp100"
                  />
                </AntdCol>
              </AntdRow>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
        <AntdCheckbox checked={values.applyToAll} onChange={(e) => setFieldValue("applyToAll", e.target.checked)}>
          {translator("settings.academicYear.checkboxText")}
        </AntdCheckbox>
      </AntdFlex>
    </AntdForm>
  );
};

export default AcademicYearEditForm;
