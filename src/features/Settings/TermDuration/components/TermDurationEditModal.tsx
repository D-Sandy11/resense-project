import React from "react";
import { DatePicker } from "antd";
import { AntdFlex, AntdForm, Typography, AntdCheckbox } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { ITermDurationEditModal } from "@/features/Settings/TermDuration/termDuration";

const { Title, Text } = Typography;

const TermDurationEditForm: React.FC<ITermDurationEditModal> = ({ setFieldValue, values, errors, touched }) => {
  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical gap="large">
        <AntdFlex justify="space-between">
          <AntdFlex vertical>
            <Text type="secondary">{translator("settings.termDuration.academicYear")}</Text>
            <Text>{values.academicYear}</Text>
          </AntdFlex>

          <AntdFlex vertical>
            <Text type="secondary">{translator("settings.termDuration.educationLevels")}</Text>
            <Text>{values.educationLevel}</Text>
          </AntdFlex>
        </AntdFlex>

        <AntdFlex justify="space-between">
          <AntdFlex vertical>
            <Text type="secondary">{translator("settings.termDuration.termType")}</Text>
            <Text>{values.termType}</Text>
          </AntdFlex>

          <AntdFlex vertical>
            <Text type="secondary">{translator("settings.termDuration.academicPattern")}</Text>
            <Text>{values.academicPattern}</Text>
          </AntdFlex>
        </AntdFlex>

        <Title level={5}>{translator("settings.termDuration.term1")}</Title>
        <AntdFlex justify="space-between">
          <AntdForm.Item
            validateStatus={errors.term1StartDate ? "error" : ""}
            help={touched.term1StartDate && errors.term1StartDate ? translator(errors.term1StartDate) : ""}
          >
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.termDuration.startDate")}</Text>
              <DatePicker value={values.term1StartDate} onChange={(value) => setFieldValue("term1StartDate", value)} />
            </AntdFlex>
          </AntdForm.Item>

          <AntdForm.Item
            validateStatus={errors.term1EndDate ? "error" : ""}
            help={touched.term1StartDate && errors.term1EndDate ? translator(errors.term1EndDate) : ""}
          >
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.termDuration.endDate")}</Text>
              <DatePicker value={values.term1EndDate} onChange={(value) => setFieldValue("term1EndDate", value)} />
            </AntdFlex>
          </AntdForm.Item>
        </AntdFlex>

        <Title level={5}>{translator("settings.termDuration.term2")}</Title>
        <AntdFlex justify="space-between">
          <AntdForm.Item
            validateStatus={errors.term2StartDate ? "error" : ""}
            help={touched.term1StartDate && errors.term2StartDate ? translator(errors.term2StartDate) : ""}
          >
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.termDuration.startDate")}</Text>
              <DatePicker value={values.term2StartDate} onChange={(value) => setFieldValue("term2StartDate", value)} />
            </AntdFlex>
          </AntdForm.Item>

          <AntdForm.Item
            validateStatus={errors.term2EndDate ? "error" : ""}
            help={touched.term2EndDate && errors.term2EndDate ? translator(errors.term2EndDate) : ""}
          >
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.termDuration.endDate")}</Text>
              <DatePicker value={values.term2EndDate} onChange={(value) => setFieldValue("term2EndDate", value)} />
            </AntdFlex>
          </AntdForm.Item>
        </AntdFlex>

        <Title level={5}>{translator("settings.termDuration.term3")}</Title>
        <AntdFlex justify="space-between">
          <AntdForm.Item
            validateStatus={errors.term3StartDate ? "error" : ""}
            help={touched.term3StartDate && errors.term3StartDate ? translator(errors.term3StartDate) : ""}
          >
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.termDuration.startDate")}</Text>
              <DatePicker value={values.term3StartDate} onChange={(value) => setFieldValue("Term3startDate", value)} />
            </AntdFlex>
          </AntdForm.Item>

          <AntdForm.Item
            validateStatus={errors.term3EndDate ? "error" : ""}
            help={touched.term3EndDate && errors.term3EndDate ? translator(errors.term3EndDate) : ""}
          >
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.termDuration.endDate")}</Text>
              <DatePicker value={values.term3EndDate} onChange={(value) => setFieldValue("term3EndDate", value)} />
            </AntdFlex>
          </AntdForm.Item>
        </AntdFlex>

        <AntdFlex align="start" wrap="nowrap">
          <AntdCheckbox checked={values.applyToAll} onChange={(e) => setFieldValue("applyToAll", e.target.checked)} />
          <Text>{translator("settings.termDuration.checkboxText")}</Text>
        </AntdFlex>
      </AntdFlex>
    </AntdForm>
  );
};

export default TermDurationEditForm;
