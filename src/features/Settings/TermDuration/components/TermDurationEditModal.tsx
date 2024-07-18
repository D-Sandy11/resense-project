import React from "react";
import dayjs from "dayjs";

import { AntdFlex, AntdForm, Typography, AntdCheckbox, AntdCol, AntdRow, AntdDatePicker } from "@/core/AntdWrappers";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import { DATE_FORMAT_YYYY_MM_DD } from "@/utils/constants/dateConstants";

import translator from "@/i18n/translator";

import { ITermDurationEditModal } from "@/features/Settings/TermDuration/termDuration";

const { Text } = Typography;

const TermDurationEditForm: React.FC<ITermDurationEditModal> = ({ setFieldValue, values, errors, touched }) => {
  console.log("values-->" + JSON.stringify(values));

  return (
    <AntdForm layout="vertical">
      <AntdRow gutter={[20, 20]} className="mb-1.5">
        <AntdCol span={12}>
          <CustomAsteriskMark value={translator("settings.termDuration.academicYear")} />
          <Text className="form-text fs-4">{values.academicYear}</Text>
        </AntdCol>
        <AntdCol span={12}>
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

      {values.term1Uid && (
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
                    <AntdDatePicker
                      value={values.term1StartDate ? dayjs(values.term1StartDate, DATE_FORMAT_YYYY_MM_DD) : null}
                      format={DATE_FORMAT_YYYY_MM_DD}
                      onChange={(date) =>
                        setFieldValue("term1StartDate", date ? date.format(DATE_FORMAT_YYYY_MM_DD) : undefined)
                      }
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
                    validateStatus={errors.term1EndDate ? "error" : ""}
                    help={touched.term1EndDate && errors.term1EndDate ? translator(errors.term1EndDate) : ""}
                  >
                    <CustomAsteriskMark value={translator("settings.termDuration.endDate")} />
                    <AntdDatePicker
                      value={values.term1EndDate ? dayjs(values.term1EndDate, DATE_FORMAT_YYYY_MM_DD) : null}
                      format={DATE_FORMAT_YYYY_MM_DD}
                      onChange={(date) =>
                        setFieldValue("term1EndDate", date ? date.format(DATE_FORMAT_YYYY_MM_DD) : undefined)
                      }
                      className="wp100"
                    />
                  </AntdForm.Item>
                </AntdCol>
              </AntdRow>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
      )}

      {values.term2Uid && (
        <AntdFlex vertical gap="small">
          <Text className="fs-3 fw-bold">{translator("settings.termDuration.term2")}</Text>
          <AntdRow>
            <AntdCol span={12}>
              <AntdRow>
                <AntdCol span={12}>
                  <AntdForm.Item
                    validateStatus={errors.term2StartDate ? "error" : ""}
                    help={touched.term1StartDate && errors.term2StartDate ? translator(errors.term2StartDate) : ""}
                  >
                    <CustomAsteriskMark value={translator("settings.termDuration.startDate")} />
                    <AntdDatePicker
                      value={values.term2StartDate ? dayjs(values.term2StartDate, DATE_FORMAT_YYYY_MM_DD) : null}
                      format={DATE_FORMAT_YYYY_MM_DD}
                      onChange={(date) =>
                        setFieldValue("term2StartDate", date ? date.format(DATE_FORMAT_YYYY_MM_DD) : undefined)
                      }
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
                    validateStatus={errors.term2EndDate ? "error" : ""}
                    help={touched.term2EndDate && errors.term2EndDate ? translator(errors.term2EndDate) : ""}
                  >
                    <CustomAsteriskMark value={translator("settings.termDuration.endDate")} />
                    <AntdDatePicker
                      value={values.term2EndDate ? dayjs(values.term2EndDate, DATE_FORMAT_YYYY_MM_DD) : null}
                      format={DATE_FORMAT_YYYY_MM_DD}
                      onChange={(date) =>
                        setFieldValue("term2EndDate", date ? date.format(DATE_FORMAT_YYYY_MM_DD) : undefined)
                      }
                      className="wp100"
                    />
                  </AntdForm.Item>
                </AntdCol>
              </AntdRow>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
      )}

      {values.term3Uid && (
        <AntdFlex vertical gap="small">
          <Text className="fs-3 fw-bold">{translator("settings.termDuration.term3")}</Text>
          <AntdRow>
            <AntdCol span={12}>
              <AntdRow>
                <AntdCol span={12}>
                  <AntdForm.Item
                    validateStatus={errors.term3StartDate ? "error" : ""}
                    help={touched.term3StartDate && errors.term3StartDate ? translator(errors.term3StartDate) : ""}
                  >
                    <CustomAsteriskMark value={translator("settings.termDuration.startDate")} />
                    <AntdDatePicker
                      value={values.term3StartDate ? dayjs(values.term3StartDate, DATE_FORMAT_YYYY_MM_DD) : null}
                      format={DATE_FORMAT_YYYY_MM_DD}
                      onChange={(date) =>
                        setFieldValue("term3StartDate", date ? date.format(DATE_FORMAT_YYYY_MM_DD) : undefined)
                      }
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
                    <AntdDatePicker
                      value={values.term3EndDate ? dayjs(values.term3EndDate, DATE_FORMAT_YYYY_MM_DD) : null}
                      format={DATE_FORMAT_YYYY_MM_DD}
                      onChange={(date) =>
                        setFieldValue("term3EndDate", date ? date.format(DATE_FORMAT_YYYY_MM_DD) : undefined)
                      }
                      className="wp100"
                    />
                  </AntdForm.Item>
                </AntdCol>
              </AntdRow>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
      )}
      <AntdCheckbox checked={values.applyToAll} onChange={(e) => setFieldValue("applyToAll", e.target.checked)}>
        {translator("settings.termDuration.checkboxText")}
      </AntdCheckbox>
    </AntdForm>
  );
};

export default TermDurationEditForm;
