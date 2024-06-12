import React from "react";
import {
  AntdFlex,
  Typography,
  AntdDivider,
  AntdImage,
  AntdForm,
  AntdInput,
  Select,
  AntdRow,
  AntdCol,
} from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import orgIcon from "@/assets/images/logo.png";
import { IbasicDetailsEditModal } from "../universityOrInstitute";

const { Text, Title } = Typography;

const BasicDetailsEditModal: React.FC<IbasicDetailsEditModal> = ({
  setFieldValue,
  handleChange,
  values,
  errors,
  touched,
}) => {
  return (
    <AntdForm layout="vertical">
      <AntdRow>
        <AntdCol span={20}>
          <AntdFlex vertical gap={12}>
            <AntdFlex>
              <Text className="fw-medium">{translator("settings.uniInstDetails.name")}</Text>
            </AntdFlex>
            <AntdFlex vertical>
              <AntdForm.Item
                wrapperCol={{ span: 15 }}
                labelCol={{ span: 15 }}
                label={translator("settings.uniInstDetails.uniInstName")}
                validateStatus={touched.uniInstName && errors.uniInstName ? "error" : ""}
                help={touched.uniInstName && errors.uniInstName ? translator(errors.uniInstName) : ""}
              >
                <AntdInput
                  name="uniInstName"
                  placeholder={translator("settings.uniInstDetails.uniInstName")}
                  value={values.uniInstName}
                  onChange={handleChange}
                />
              </AntdForm.Item>

              <AntdForm.Item
                wrapperCol={{ span: 15 }}
                labelCol={{ span: 15 }}
                label={translator("settings.uniInstDetails.displayName")}
                validateStatus={touched.displayName && errors.displayName ? "error" : ""}
                help={touched.displayName && errors.displayName ? translator(errors.displayName) : ""}
              >
                <AntdInput
                  name="displayName"
                  placeholder={translator("settings.uniInstDetails.displayName")}
                  value={values.displayName}
                  onChange={handleChange}
                />
              </AntdForm.Item>
            </AntdFlex>
          </AntdFlex>

          <AntdDivider />

          <AntdFlex vertical gap={12} className="pt-1">
            <AntdFlex>
              <Text className="fw-medium">{translator("settings.uniInstDetails.address")}</Text>
            </AntdFlex>
            <AntdRow gutter={160}>
              <AntdCol span={8}>
                <AntdForm.Item label={translator("settings.uniInstDetails.address")} className="mb-0">
                  <AntdForm.Item
                    validateStatus={touched.addressLine1 && errors.addressLine1 ? "error" : ""}
                    help={touched.addressLine1 && errors.addressLine1 ? translator(errors.addressLine1) : ""}
                  >
                    <AntdInput
                      name="addressLine1"
                      placeholder={translator("settings.uniInstDetails.addressLine1")}
                      value={values.addressLine1}
                      onChange={handleChange}
                    />
                  </AntdForm.Item>
                  <AntdForm.Item
                    validateStatus={touched.addressLine2 && errors.addressLine2 ? "error" : ""}
                    help={touched.addressLine2 && errors.addressLine2 ? translator(errors.addressLine2) : ""}
                  >
                    <AntdInput
                      name="addressLine2"
                      placeholder={translator("settings.uniInstDetails.addressLine2")}
                      value={values.addressLine2}
                      onChange={handleChange}
                    />
                  </AntdForm.Item>
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={8}>
                <AntdForm.Item
                  label={translator("settings.uniInstDetails.city")}
                  validateStatus={touched.city && errors.city ? "error" : ""}
                  help={touched.city && errors.city ? translator(errors.city) : ""}
                >
                  <AntdInput
                    name="city"
                    placeholder={translator("settings.uniInstDetails.city")}
                    value={values.city}
                    onChange={handleChange}
                  />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={8}>
                <AntdForm.Item
                  label={translator("settings.uniInstDetails.pincode")}
                  validateStatus={touched.pincode && errors.pincode ? "error" : ""}
                  help={touched.pincode && errors.pincode ? translator(errors.pincode) : ""}
                >
                  <AntdInput
                    name="pincode"
                    placeholder={translator("settings.uniInstDetails.pincode")}
                    value={values.pincode}
                    onChange={handleChange}
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={160}>
              <AntdCol span={8}>
                <AntdForm.Item
                  label={translator("settings.uniInstDetails.country")}
                  validateStatus={touched.country && errors.country ? "error" : ""}
                  help={touched.country && errors.country ? translator(errors.country) : ""}
                >
                  <Select
                    placeholder={translator("settings.selectHere")}
                    onChange={(value) => setFieldValue("country", value)}
                    value={values.country}
                    style={{ width: "100%" }}
                  >
                    <Select.Option value="India" name="country">
                      India
                    </Select.Option>
                    <Select.Option value="USA" name="country">
                      USA
                    </Select.Option>
                  </Select>
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={8}>
                <AntdForm.Item
                  label={translator("settings.uniInstDetails.state")}
                  validateStatus={touched.state && errors.state ? "error" : ""}
                  help={touched.state && errors.state ? translator(errors.state) : ""}
                >
                  <Select
                    placeholder={translator("settings.selectHere")}
                    onChange={(value) => setFieldValue("state", value)}
                    value={values.state}
                    style={{ width: "100%" }}
                  >
                    <Select.Option value="Maharashtra" name="state">
                      Maharashtra
                    </Select.Option>
                    <Select.Option value="Punjab" name="state">
                      Punjab
                    </Select.Option>
                  </Select>
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>

          <AntdDivider />

          <AntdFlex vertical className="pt-1">
            <AntdFlex>
              <Text className="fw-medium">{translator("settings.uniInstDetails.contact")}</Text>
            </AntdFlex>
            <AntdRow gutter={160}>
              <AntdCol span={8}>
                <AntdForm.Item
                  label={translator("settings.uniInstDetails.emailId")}
                  validateStatus={touched.emailId && errors.emailId ? "error" : ""}
                  help={touched.emailId && errors.emailId ? translator(errors.emailId) : ""}
                >
                  <AntdInput
                    name="emailId"
                    placeholder={translator("settings.uniInstDetails.emailId")}
                    value={values.emailId}
                    onChange={handleChange}
                  />
                </AntdForm.Item>
              </AntdCol>
              <AntdCol span={8}>
                <AntdForm.Item
                  label={translator("settings.uniInstDetails.contactNumber")}
                  validateStatus={touched.contactNumber && errors.contactNumber ? "error" : ""}
                  help={touched.contactNumber && errors.contactNumber ? translator(errors.contactNumber) : ""}
                >
                  <AntdInput
                    name="contactNumber"
                    placeholder={translator("settings.uniInstDetails.contactNumber")}
                    value={values.contactNumber}
                    onChange={handleChange}
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
          <AntdDivider />
          <AntdFlex vertical className="py-1">
            <AntdFlex>
              <Text className="fw-medium">{translator("settings.uniInstDetails.establishment")}</Text>
            </AntdFlex>
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.establishmentAndComm")}</Text>
              <div>
                <Text>2019-2020</Text>
              </div>
            </AntdFlex>
          </AntdFlex>

          <AntdDivider />

          <AntdFlex vertical className="py-1">
            <AntdFlex>
              <Title level={5}>{translator("settings.uniInstDetails.orgLogo")}</Title>
            </AntdFlex>
            <AntdFlex>
              <AntdImage width={100} src={orgIcon} />
            </AntdFlex>
          </AntdFlex>
        </AntdCol>
      </AntdRow>
    </AntdForm>
  );
};

export default BasicDetailsEditModal;
