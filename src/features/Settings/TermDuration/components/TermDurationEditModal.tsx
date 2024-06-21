import React from "react";
import { DatePicker } from "antd";
import { AntdFlex, AntdForm, Typography, AntdCheckbox, AntdCol, AntdRow } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { ITermDurationEditModal } from "@/features/Settings/TermDuration/termDuration";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const { Text } = Typography;

const TermDurationEditForm: React.FC<ITermDurationEditModal> = ({ setFieldValue, values, errors, touched }) => {
  return (
    <AntdForm layout="vertical">
      <AntdRow gutter={[20, 20]} className="mb-1.5">
        <AntdCol span={12}>
          <CustomAsteriskMark value={translator("settings.termDuration.academicYear")} />
          <Text className="form-text fs-4">{values.academicYear}</Text>
        </AntdCol>
        <AntdCol span={12}>
          {" "}
          <AntdFlex vertical>
            <CustomAsteriskMark value={translator("settings.termDuration.educationLevels")} />
            <Text className="form-text fs-4">{values.educationLevel}</Text>
          </AntdFlex>
        </AntdCol>
        <AntdCol span={12}>
          <AntdFlex vertical>
            <CustomAsteriskMark value={translator("settings.termDuration.termType")} />
            <Text className="form-text fs-4">{values.termType}</Text>
          </AntdFlex>
        </AntdCol>
        <AntdCol span={12}>
          <AntdFlex vertical>
            <CustomAsteriskMark value={translator("settings.termDuration.academicPattern")} />
            <Text className="form-text fs-4">{values.academicPattern}</Text>
          </AntdFlex>
        </AntdCol>
      </AntdRow>

      <AntdFlex vertical gap="small">
        <Text className="fs-3 fw-bold">{translator("settings.termDuration.term1")}</Text>
        <AntdRow>
          <AntdCol span={12}>
            <AntdRow>
              <AntdCol span={12}>
                <AntdForm.Item
                  validateStatus={errors.term1StartDate ? "error" : ""}
                  help={touched.term1StartDate && errors.term1StartDate ? translator(errors.term1StartDate) : ""}
                >
                  <CustomAsteriskMark value={translator("settings.termDuration.startDate")} />
                  <DatePicker
                    value={values.term1StartDate}
                    onChange={(value) => setFieldValue("term1StartDate", value)}
                    className="wp100"
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdCol>
          <AntdCol span={12}>
            <AntdRow>
              <AntdCol span={12}>
                <AntdForm.Item
                  validateStatus={errors.term1StartDate ? "error" : ""}
                  help={touched.term1StartDate && errors.term1StartDate ? translator(errors.term1StartDate) : ""}
                >
                  <CustomAsteriskMark value={translator("settings.termDuration.startDate")} />
                  <DatePicker
                    value={values.term1StartDate}
                    onChange={(value) => setFieldValue("term1StartDate", value)}
                    className="wp100"
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdCol>
        </AntdRow>
      </AntdFlex>
      <AntdFlex vertical gap="small">
        <Text className="fs-3 fw-bold">{translator("settings.termDuration.term2")}</Text>
        <AntdRow>
          <AntdCol span={12}>
            <AntdRow>
              <AntdCol span={12}>
                {" "}
                <AntdForm.Item
                  validateStatus={errors.term2StartDate ? "error" : ""}
                  help={touched.term1StartDate && errors.term2StartDate ? translator(errors.term2StartDate) : ""}
                >
                  <CustomAsteriskMark value={translator("settings.termDuration.startDate")} />
                  <DatePicker
                    value={values.term2StartDate}
                    onChange={(value) => setFieldValue("term2StartDate", value)}
                    className="wp100"
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdCol>
          <AntdCol span={12}>
            <AntdRow>
              <AntdCol span={12}>
                {" "}
                <AntdForm.Item
                  validateStatus={errors.term2EndDate ? "error" : ""}
                  help={touched.term2EndDate && errors.term2EndDate ? translator(errors.term2EndDate) : ""}
                >
                  <CustomAsteriskMark value={translator("settings.termDuration.endDate")} />
                  <DatePicker
                    value={values.term2EndDate}
                    onChange={(value) => setFieldValue("term2EndDate", value)}
                    className="wp100"
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdCol>
        </AntdRow>
      </AntdFlex>
      <AntdFlex vertical gap="small">
        <Text className="fs-3 fw-bold">{translator("settings.termDuration.term3")}</Text>
        <AntdRow>
          <AntdCol span={12}>
            <AntdRow>
              <AntdCol span={12}>
                {" "}
                <AntdForm.Item
                  validateStatus={errors.term3StartDate ? "error" : ""}
                  help={touched.term3StartDate && errors.term3StartDate ? translator(errors.term3StartDate) : ""}
                >
                  <CustomAsteriskMark value={translator("settings.termDuration.startDate")} />
                  <DatePicker
                    value={values.term3StartDate}
                    onChange={(value) => setFieldValue("Term3startDate", value)}
                    className="wp100"
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdCol>
          <AntdCol span={12}>
            <AntdRow>
              <AntdCol span={12}>
                <AntdForm.Item
                  validateStatus={errors.term3EndDate ? "error" : ""}
                  help={touched.term3EndDate && errors.term3EndDate ? translator(errors.term3EndDate) : ""}
                >
                  <CustomAsteriskMark value={translator("settings.termDuration.endDate")} />
                  <DatePicker
                    value={values.term3EndDate}
                    onChange={(value) => setFieldValue("term3EndDate", value)}
                    className="wp100"
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdCol>
        </AntdRow>
      </AntdFlex>
      <AntdCheckbox checked={values.applyToAll} onChange={(e) => setFieldValue("applyToAll", e.target.checked)}>
        {translator("settings.termDuration.checkboxText")}
      </AntdCheckbox>
    </AntdForm>
  );
};

export default TermDurationEditForm;
