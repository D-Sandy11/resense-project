import React from "react";
import { IEmployeeAddressModalBody } from "../Address";
import {
  AntdCard,
  AntdCol,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdSelect,
  AntdTypography,
} from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";
import { PIN_CODE_VALIDATION } from "@/utils/constants/validateConstant";
import { locationCategoryDropdownData } from "../../PersonalDetails/utils";

const { Text } = AntdTypography;
const { Item } = AntdForm;
const { TextArea } = AntdInput;

const EmployeeAddressModalBody: React.FC<IEmployeeAddressModalBody> = ({
  form,
  formName,
  // handleFormSubmit,
  initialValues,
  countryDataDropdownData,
  permanentStatesDropdownData,
  presentStatesDropdownData,
}) => {
  return (
    <AntdForm
      form={form}
      layout="vertical"
      name={formName}
      /*onFinish={handleFormSubmit}*/ initialValues={initialValues}
    >
      <AntdFlex vertical={true}>
        <AntdCard className="rs-ord-add-card-custom">
          <AntdFlex vertical={true} gap={5} className="mt-1 mb-0">
            {/* Permanent Address */}
            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/* Address Line 1 registration no */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.line1")} />
                <Item
                  name="permanentLine1"
                  initialValue={initialValues?.permanentLine1}
                  rules={[{ required: true, message: translator("employee.address.addReq") }]}
                  validateTrigger={["onChange", "onBlur"]}
                >
                  <TextArea placeholder={translator("employee.address.entAddress")} />
                </Item>
              </AntdCol>

              {/* Address Line 2 */}
              <AntdCol span={12} className="mb-0">
                <Text className="fs-3 form-label-text d-block mb-0.25">{translator("employee.address.line2")}</Text>
                <Item name="permanentLine2" initialValue={initialValues?.permanentLine2}>
                  <TextArea placeholder={translator("employee.address.entAddress")} />
                </Item>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/* District */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.district")} />
                <Item
                  name="permanentDistrict"
                  initialValue={initialValues?.permanentDistrict}
                  validateTrigger={["onChange", "onBlur"]}
                  rules={[{ required: true, message: translator("employee.address.distReq") }]}
                >
                  <AntdInput placeholder={translator("employee.address.entDistrict")} />
                </Item>
              </AntdCol>

              {/* PIN Code */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.pinCode")} />
                <Item
                  name="permanentPinCode"
                  validateTrigger={["onChange", "onBlur"]}
                  rules={[
                    {
                      required: true,
                      message: translator("employee.address.pinCodeRequired"),
                    },
                    {
                      pattern: PIN_CODE_VALIDATION,
                      message: translator("employee.address.pinCodeInvalid"),
                    },
                  ]}
                  initialValue={initialValues?.permanentLine2}
                >
                  <AntdInput placeholder={translator("employee.address.entPinCode")} />
                </Item>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/* Location Category */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.locationCategory")} />
                <Item
                  name="permanentLocationCategory"
                  initialValue={initialValues?.permanentLocationCategory}
                  rules={[{ required: true, message: translator("employee.address.locationCategoryReq") }]}
                  validateTrigger={["onChange", "onBlur"]}
                >
                  <AntdSelect
                    options={locationCategoryDropdownData()}
                    placeholder={translator("employee.address.selLocationCategory")}
                    filterOption={(input, option) => {
                      const label = String(option?.label);
                      return label.toLowerCase().includes(input.toLowerCase());
                    }}
                    showSearch
                  />
                </Item>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/*Permanent Country, State */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.country")} />
                <Item
                  name="permanentCountry"
                  initialValue={initialValues?.permanentCountry}
                  rules={[{ required: true, message: translator("employee.address.countryReq") }]}
                  validateTrigger={["onChange", "onBlur"]}
                >
                  <AntdSelect
                    options={countryDataDropdownData}
                    placeholder={translator("employee.address.selCountry")}
                    filterOption={(input, option) => {
                      const label = String(option?.label);
                      return label.toLowerCase().includes(input.toLowerCase());
                    }}
                    onChange={() => {
                      form.setFieldsValue({ permanentState: undefined });
                    }}
                    showSearch
                  />
                </Item>
              </AntdCol>

              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.state")} />
                <Item
                  name="permanentState"
                  initialValue={initialValues?.permanentState}
                  rules={[{ required: true, message: translator("employee.address.stateReq") }]}
                  validateTrigger={["onChange", "onBlur"]}
                >
                  <AntdSelect
                    options={permanentStatesDropdownData}
                    placeholder={translator("employee.address.selState")}
                    filterOption={(input, option) => {
                      const label = String(option?.label);
                      return label.toLowerCase().includes(input.toLowerCase());
                    }}
                    showSearch
                  />
                </Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </AntdCard>

        <AntdCard className="rs-ord-add-card-custom">
          {/* Present Address */}
          <AntdFlex vertical={true} gap={5} className="mt-1 mb-0">
            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/* Address Line 1 */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.line1")} />
                <Item
                  name="presentLine1"
                  initialValue={initialValues?.presentLine1}
                  rules={[{ required: true, message: translator("employee.address.addReq") }]}
                  validateTrigger={["onChange", "onBlur"]}
                >
                  <TextArea placeholder={translator("employee.address.entAddress")} />
                </Item>
              </AntdCol>
              {/* Address Line 2 */}
              <AntdCol span={12} className="mb-0">
                {/* <CustomAsteriskMark value={translator("employee.address.line2")} /> */}
                <Text className="fs-3 form-label-text d-block mb-0.25">{translator("employee.address.line2")}</Text>
                <Item name="presentLine2" initialValue={initialValues?.permanentLine2}>
                  <TextArea placeholder={translator("employee.address.entAddress")} />
                </Item>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/* District */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.district")} />
                <Item
                  name="presentDistrict"
                  initialValue={initialValues?.permanentDistrict}
                  rules={[{ required: true, message: translator("employee.address.distReq") }]}
                  validateTrigger={["onChange", "onBlur"]}
                >
                  <AntdInput placeholder={translator("employee.address.entDistrict")} />
                </Item>
              </AntdCol>

              {/* PIN Code */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.pinCode")} />
                <Item
                  name="presentPinCode"
                  initialValue={initialValues?.permanentLine2}
                  validateTrigger={["onChange", "onBlur"]}
                  rules={[
                    {
                      required: true,
                      message: translator("employee.address.pinCodeRequired"),
                    },
                    {
                      pattern: PIN_CODE_VALIDATION,
                      message: translator("employee.address.pinCodeInvalid"),
                    },
                  ]}
                >
                  <AntdInput placeholder={translator("employee.address.entPinCode")} />
                </Item>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/* Location Category */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.locationCategory")} />
                <Item
                  name="presentLocationCategory"
                  initialValue={initialValues?.permanentLocationCategory}
                  rules={[{ required: true, message: translator("employee.address.locationCategoryReq") }]}
                  validateTrigger={["onChange", "onBlur"]}
                >
                  <AntdSelect
                    options={locationCategoryDropdownData()}
                    placeholder={translator("employee.address.selLocationCategory")}
                    filterOption={(input, option) => {
                      const label = String(option?.label);
                      return label.toLowerCase().includes(input.toLowerCase());
                    }}
                    showSearch
                  />
                </Item>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/*Present Country, State */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.country")} />
                <Item
                  name="presentCountry"
                  initialValue={initialValues?.presentCountry}
                  rules={[{ required: true, message: translator("employee.address.countryReq") }]}
                  validateTrigger={["onChange", "onBlur"]}
                >
                  <AntdSelect
                    options={countryDataDropdownData}
                    placeholder={translator("employee.address.selCountry")}
                    filterOption={(input, option) => {
                      const label = String(option?.label);
                      return label.toLowerCase().includes(input.toLowerCase());
                    }}
                    onChange={() => {
                      form.setFieldsValue({ presentState: undefined });
                    }}
                    showSearch
                  />
                </Item>
              </AntdCol>

              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.state")} />
                <Item
                  name="presentState"
                  initialValue={initialValues?.presentCountry}
                  rules={[{ required: true, message: translator("employee.address.stateReq") }]}
                  validateTrigger={["onChange", "onBlur"]}
                >
                  <AntdSelect
                    options={presentStatesDropdownData}
                    placeholder={translator("employee.address.selState")}
                    filterOption={(input, option) => {
                      const label = String(option?.label);
                      return label.toLowerCase().includes(input.toLowerCase());
                    }}
                    showSearch
                  />
                </Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </AntdCard>
      </AntdFlex>
    </AntdForm>
  );
};

export default EmployeeAddressModalBody;
