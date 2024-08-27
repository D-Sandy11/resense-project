import React from "react";

import {
  AntdFlex,
  Typography,
  AntdDivider,
  AntdImage,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdCol,
  AntdSelect,
} from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { IbasicDetailsEditModal } from "@/features/Settings/UniversityOrInstitute/universityOrInstitute";

import orgIcon from "@/assets/images/logo.png";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { UNIVERSITY } from "@/features/Settings/constants";

const { Text, Title } = Typography;

const BasicDetailsEditModal: React.FC<IbasicDetailsEditModal> = ({
  setFieldValue,
  handleChange,
  values,
  errors,
  touched,
  countryOptions,
  stateOptions,
  onCountryChange,
  organisation_type,
}) => {
  console.log(values, "itha kay kay yetaat values?");

  return (
    <AntdForm layout="vertical">
      <AntdRow>
        <AntdCol span={24}>
          <AntdFlex vertical gap={22}>
            <AntdFlex>
              <Text className="fw-medium">{translator("settings.uniInstDetails.name")}</Text>
            </AntdFlex>
            <AntdFlex vertical className="px-0.5">
              <CustomAsteriskMark
                value={
                  organisation_type == UNIVERSITY
                    ? translator("settings.uniInstDetails.universityName")
                    : translator("settings.uniInstDetails.instituteName")
                }
              />
              <AntdForm.Item
                wrapperCol={{ span: 15 }}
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
            </AntdFlex>

            <AntdFlex vertical className="px-0.5">
              <CustomAsteriskMark value={translator("settings.uniInstDetails.displayName")} />
              <AntdForm.Item
                wrapperCol={{ span: 15 }}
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

          <AntdDivider className="m-0" />

          <AntdFlex vertical gap={22} className="pt-1">
            <AntdFlex>
              <Text className="fw-medium">{translator("settings.uniInstDetails.address")}</Text>
            </AntdFlex>
            <AntdFlex vertical className="px-0.5">
              <AntdRow gutter={152}>
                <AntdCol span={8}>
                  <AntdForm.Item label={translator("settings.uniInstDetails.address1")} className="mb-0">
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
                  </AntdForm.Item>
                </AntdCol>
                <AntdCol span={8}>
                  <AntdForm.Item label={translator("settings.uniInstDetails.address2")} className="mb-0">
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
                <AntdCol span={8}>
                  {/* To do  : We will implement using useForm()  */}
                  <AntdForm.Item
                    label={translator("settings.uniInstDetails.country")}
                    validateStatus={touched.country && errors.country ? "error" : ""}
                    help={touched.country && errors.country ? translator(errors.country) : ""}
                  >
                    <AntdSelect
                      className="rs-org-select"
                      placeholder={translator("settings.selectHere")}
                      onChange={(value) => {
                        setFieldValue("country", value);
                        onCountryChange(value);
                      }}
                      value={values.country}
                      options={countryOptions}
                    />
                  </AntdForm.Item>
                </AntdCol>
                <AntdCol span={8}>
                  <AntdForm.Item
                    label={translator("settings.uniInstDetails.state")}
                    validateStatus={touched.state && errors.state ? "error" : ""}
                    help={touched.state && errors.state ? translator(errors.state) : ""}
                  >
                    <AntdSelect
                      placeholder={translator("settings.selectHere")}
                      onChange={(value) => setFieldValue("state", value)}
                      value={values.state}
                      options={stateOptions}
                    />
                  </AntdForm.Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
          </AntdFlex>

          <AntdDivider className="m-0" />

          <AntdFlex vertical className="pt-1" gap={22}>
            <AntdFlex>
              <Text className="fw-medium">{translator("settings.uniInstDetails.contact")}</Text>
            </AntdFlex>
            <AntdFlex vertical className="px-0.5">
              <AntdRow gutter={152}>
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
          </AntdFlex>
          <AntdDivider className="mt-0" />
          <AntdFlex vertical gap={22}>
            <AntdFlex>
              <Text className="fw-medium">{translator("settings.uniInstDetails.establishment")}</Text>
            </AntdFlex>
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.establishmentAndComm")}</Text>
              <div>
                <Text>{values.establishment_year}</Text>
              </div>
            </AntdFlex>
          </AntdFlex>

          <AntdDivider />

          <AntdFlex vertical className="pb-1" gap={22}>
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
