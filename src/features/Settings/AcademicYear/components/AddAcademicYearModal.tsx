import React from "react";
import { AntdTypography, AntdFlex, AntdDatePicker, AntdForm, AntdCol, AntdRow } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { IAcademicYearEditFormProps } from "@/features/Settings/settings";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const { Text } = AntdTypography;

const AddAcademicYearEditModel: React.FC<IAcademicYearEditFormProps> = ({ formik }) => {
  const { setFieldValue, values } = formik;

  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical gap="small">
        <AntdFlex vertical={true}>
          <Text className="fs-3 fw-bold">{translator("settings.academicYear.title")}</Text>
          <Text>{translator("settings.academicYear.date")}</Text>
        </AntdFlex>
        <AntdRow className="mb-1">
          <AntdCol span={12}>
            <AntdRow>
              <AntdCol span={12}>
                <CustomAsteriskMark value={translator("settings.academicYear.selectAcademicYear")} />
                <AntdDatePicker
                  value={values.startDate}
                  onChange={(value) => setFieldValue("startDate", value)}
                  className="wp100"
                />
              </AntdCol>
            </AntdRow>
          </AntdCol>
        </AntdRow>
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
                {" "}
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
        <Text className="fs-3 fw-bold">{translator("settings.academicYear.ug")}</Text>
        <AntdRow className="mb-1">
          <AntdCol span={12}>
            <AntdRow>
              <AntdCol span={12}>
                {" "}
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
                {" "}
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
        <Text className="fs-3 fw-bold">{translator("settings.academicYear.pg")}</Text>
        <AntdRow>
          <AntdCol span={12}>
            <AntdRow>
              <AntdCol span={12}>
                {" "}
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
                {" "}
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
    </AntdForm>
  );
};

export default AddAcademicYearEditModel;
