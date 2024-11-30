import React from "react";
import { IEmployeeAddressModalBody } from "../Address";
import {
  AntdCard,
  AntdCheckbox,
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
  handleFormSubmit,
  countryDataDropdownData,
  permanentStatesDropdownData,
  presentStatesDropdownData,
}) => {
  const syncPresentAddress = () => {
    const isChecked = form.getFieldValue("sameAsPermanent");
    if (isChecked) {
      const permanentAddressFields = [
        "permanentLine1",
        "permanentLine2",
        "permanentDistrict",
        "permanentPinCode",
        "permanentLocationCategory",
        "permanentCountry",
        "permanentState",
      ];
      const permanentValues = form.getFieldsValue(permanentAddressFields);
      const presentAddressFields = permanentAddressFields.map((field) => field.replace("permanent", "present"));
      const presentValues = Object.fromEntries(
        presentAddressFields.map((key, index) => [key, permanentValues[permanentAddressFields[index]]]),
      );
      form.setFieldsValue(presentValues);
    }
  };

  // Get the current value of "sameAsPermanent" checkbox
  const isSameAsPermanent = AntdForm.useWatch("sameAsPermanent", form);

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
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
                  rules={[{ required: true, message: translator("employee.address.addReq") }]}
                  validateTrigger={["onChange", "onBlur"]}
                >
                  <TextArea
                    placeholder={translator("employee.address.entAddress")}
                    onChange={() => {
                      syncPresentAddress();
                    }}
                  />
                </Item>
              </AntdCol>

              {/* Address Line 2 */}
              <AntdCol span={12} className="mb-0">
                <Text className="fs-3 form-label-text d-block mb-0.25">{translator("employee.address.line2")}</Text>
                <Item name="permanentLine2">
                  <TextArea
                    placeholder={translator("employee.address.entAddress")}
                    onChange={() => {
                      syncPresentAddress();
                    }}
                    // onChange={handlePermanentAddressChange}
                  />
                </Item>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/* District */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.district")} />
                <Item
                  name="permanentDistrict"
                  validateTrigger={["onChange", "onBlur"]}
                  rules={[{ required: true, message: translator("employee.address.distReq") }]}
                >
                  <AntdInput
                    placeholder={translator("employee.address.entDistrict")}
                    onChange={() => {
                      syncPresentAddress();
                    }}
                  />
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
                >
                  <AntdInput
                    placeholder={translator("employee.address.entPinCode")}
                    onChange={() => {
                      syncPresentAddress();
                    }}
                  />
                </Item>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/* Location Category */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.locationCategory")} />
                <Item
                  name="permanentLocationCategory"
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
                    onChange={() => {
                      syncPresentAddress();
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
                      syncPresentAddress();
                    }}
                    showSearch
                  />
                </Item>
              </AntdCol>

              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.state")} />
                <Item
                  name="permanentState"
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
                    onChange={() => {
                      syncPresentAddress();
                    }}
                  />
                </Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </AntdCard>

        <Item name="sameAsPermanent" valuePropName="checked">
          <AntdCheckbox
            onChange={() => {
              syncPresentAddress();
            }}
          >
            {translator("employee.address.sameAsPermanent")}
          </AntdCheckbox>
        </Item>

        <AntdCard className="rs-ord-add-card-custom">
          {/* Present Address */}
          <AntdFlex vertical={true} gap={5} className="mt-1 mb-0">
            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/* Address Line 1 */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.line1")} />
                <Item
                  name="presentLine1"
                  rules={[{ required: true, message: translator("employee.address.addReq") }]}
                  validateTrigger={["onChange", "onBlur"]}
                >
                  <TextArea placeholder={translator("employee.address.entAddress")} disabled={isSameAsPermanent} />
                </Item>
              </AntdCol>
              {/* Address Line 2 */}
              <AntdCol span={12} className="mb-0">
                {/* <CustomAsteriskMark value={translator("employee.address.line2")} /> */}
                <Text className="fs-3 form-label-text d-block mb-0.25">{translator("employee.address.line2")}</Text>
                <Item name="presentLine2">
                  <TextArea placeholder={translator("employee.address.entAddress")} disabled={isSameAsPermanent} />
                </Item>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/* District */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.district")} />
                <Item
                  name="presentDistrict"
                  rules={[{ required: true, message: translator("employee.address.distReq") }]}
                  validateTrigger={["onChange", "onBlur"]}
                >
                  <AntdInput placeholder={translator("employee.address.entDistrict")} disabled={isSameAsPermanent} />
                </Item>
              </AntdCol>

              {/* PIN Code */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.pinCode")} />
                <Item
                  name="presentPinCode"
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
                  <AntdInput placeholder={translator("employee.address.entPinCode")} disabled={isSameAsPermanent} />
                </Item>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/* Location Category */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.locationCategory")} />
                <Item
                  name="presentLocationCategory"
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
                    disabled={isSameAsPermanent}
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
                    disabled={isSameAsPermanent}
                  />
                </Item>
              </AntdCol>

              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.address.state")} />
                <Item
                  name="presentState"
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
                    disabled={isSameAsPermanent}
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
