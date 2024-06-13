import React from "react";

import {
  AntdCheckbox,
  AntdCol,
  AntdForm,
  AntdInput,
  AntdRadio,
  AntdRow,
  AntdSelect,
  AntdTypography,
  Typography,
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { DELETE, MANUAL, SELECT } from "@/features/Settings/constants";
import { IBankAccountModalBodyProps } from "@/features/Settings/BankAccounts/AddBankAccount";

const { Text } = Typography;

const BankAccountModalBody: React.FC<IBankAccountModalBodyProps> = ({
  formik,
  selectedAction,
  // selectedEducationalUnit,
  bankAccountValues,
  selectlist,
  // eduactionalListOptions,
  bankNameInput,
  handleRadioChange,
}) => {
  // TDOD = need to handle the condition for ad edit and delete based on org type given during login

  return (
    <AntdForm layout="vertical" onFinish={formik.handleSubmit}>
      {selectedAction !== DELETE && (
        <>
          <AntdRow>
            <AntdCol span={12}>
              {/* <AntdForm.Item
                required
                label={translator("settings.bankaccounts.educationalUnit")}
                validateStatus={formik.touched.edu_unit_uid && formik.errors.edu_unit_uid ? "error" : ""}
                help={
                  formik.touched.edu_unit_uid && formik.errors.edu_unit_uid
                    ? translator(formik.errors.edu_unit_uid)
                    : ""
                }
              >
                <AntdSelect
                  onChange={(value) => formik.setFieldValue("edu_unit_uid", value)}
                  defaultValue={[selectedEducationalUnit]}
                  onBlur={formik.handleBlur}
                  value={formik.values.edu_unit_uid}
                  options={eduactionalListOptions}
                ></AntdSelect>
              </AntdForm.Item> */}
            </AntdCol>
          </AntdRow>
          <AntdRow>
            <AntdCol span={12}>
              <AntdForm.Item required>
                <Text className="fs-3 form-label-text d-block mb-0.5">
                  {translator("settings.bankaccounts.addBankName")}
                  <Text className="error-message fs-2">*</Text>
                </Text>
                <AntdRadio.Group value={bankNameInput} onChange={handleRadioChange}>
                  <AntdRadio value="manual">{translator("settings.bankaccounts.addBankAccount.addManually")}</AntdRadio>
                  <AntdRadio value="select">{translator("settings.bankaccounts.addBankAccount.select")}</AntdRadio>
                </AntdRadio.Group>
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
          <AntdRow gutter={60}>
            <AntdCol span={12}>
              <Text className="fs-3 form-label-text d-block mb-0.5">
                {translator("settings.bankaccounts.bankName")}
                <Text className="error-message fs-2">*</Text>
              </Text>
              <AntdForm.Item>
                {bankNameInput === MANUAL && (
                  <AntdForm.Item
                    className="mb-0"
                    required
                    validateStatus={formik.touched.name && formik.errors.name ? "error" : ""}
                    help={formik.touched.name && formik.errors.name ? translator(formik.errors.name) : ""}
                  >
                    <AntdInput
                      name="name"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.name}
                    />
                  </AntdForm.Item>
                )}
                {bankNameInput === SELECT && (
                  <AntdForm.Item
                    className="mb-0"
                    required
                    validateStatus={formik.touched.name && formik.errors.name ? "error" : ""}
                    help={formik.touched.name && formik.errors.name ? translator(formik.errors.name) : ""}
                  >
                    <AntdSelect
                      onChange={(value) => formik.setFieldValue("name", value)}
                      onBlur={() => formik.setFieldTouched("name", true)}
                      value={formik.values.name}
                      options={selectlist}
                    ></AntdSelect>
                  </AntdForm.Item>
                )}
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={12}>
              <Text className="fs-3 form-label-text d-block mb-0.5">
                {translator("settings.bankaccounts.branch")}
                <Text className="error-message fs-2">*</Text>
              </Text>
              <AntdForm.Item
                className="mb-0"
                required
                validateStatus={formik.touched.branch && formik.errors.branch ? "error" : ""}
                help={formik.touched.branch && formik.errors.branch ? translator(formik.errors.branch) : ""}
              >
                <AntdInput
                  name="branch"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.branch}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
          <AntdRow gutter={60}>
            <AntdCol span={12}>
              <Text className="fs-3 form-label-text d-block mb-0.5">
                {translator("settings.bankaccounts.ifsc")}
                <Text className="error-message fs-2">*</Text>
              </Text>
              <AntdForm.Item
                className="mb-0"
                required
                validateStatus={formik.touched.ifsc && formik.errors.ifsc ? "error" : ""}
                help={formik.touched.ifsc && formik.errors.ifsc ? translator(formik.errors.ifsc) : ""}
              >
                <AntdInput
                  name="ifsc"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.ifsc}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={12}>
              <Text className="fs-3 form-label-text d-block mb-0.5">
                {translator("settings.bankaccounts.accountNumber")}
                <Text className="error-message fs-2">*</Text>
              </Text>
              <AntdForm.Item
                className="mb-0"
                required
                validateStatus={formik.touched.account_number && formik.errors.account_number ? "error" : ""}
                help={
                  formik.touched.account_number && formik.errors.account_number
                    ? translator(formik.errors.account_number)
                    : ""
                }
              >
                <AntdInput
                  name="account_number"
                  type="number"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.account_number}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>{" "}
        </>
      )}
      {selectedAction === DELETE && bankAccountValues && (
        <>
          <AntdForm.Item>
            <AntdTypography.Title level={5} className="pb-1.5">
              {translator("settings.bankaccounts.addBankAccount.deleteMsg")}
            </AntdTypography.Title>

            {/* <AntdTypography.Text strong>{translator("settings.bankaccounts.educationalUnit")}:</AntdTypography.Text>
            <AntdTypography.Text>{bankAccountValues.edu_unit_uid}</AntdTypography.Text>
            <br /> */}
            <AntdRow gutter={60}>
              <AntdCol span={12}>
                <Text className="fs-3 form-label-text d-block mb-0.5">
                  {translator("settings.bankaccounts.bankName")}
                  <Text className="error-message fs-2">*</Text>
                </Text>
                <AntdTypography.Text className="fs-3 form-text">{bankAccountValues.name}</AntdTypography.Text>
              </AntdCol>
              <AntdCol span={12}>
                <Text className="fs-3 form-label-text d-block mb-0.5">
                  {translator("settings.bankaccounts.branch")}
                  <Text className="error-message fs-2">*</Text>
                </Text>
                <AntdTypography.Text className="fs-3 form-text">{bankAccountValues.branch}</AntdTypography.Text>
              </AntdCol>
            </AntdRow>
            <AntdRow gutter={60}>
              <AntdCol span={12}>
                <Text className="fs-3 form-label-text d-block mb-0.5">
                  {translator("settings.bankaccounts.ifsc")}
                  <Text className="error-message fs-2">*</Text>
                </Text>
                <AntdTypography.Text className="fs-3 form-text">{bankAccountValues.ifsc}</AntdTypography.Text>
              </AntdCol>
              <AntdCol span={12}>
                <Text className="fs-3 form-label-text d-block mb-0.5">
                  {translator("settings.bankaccounts.accountNumber")}
                  <Text className="error-message fs-2">*</Text>
                </Text>
                <AntdTypography.Text className="fs-3 form-text">{bankAccountValues.account_number}</AntdTypography.Text>
              </AntdCol>
            </AntdRow>
          </AntdForm.Item>

          <AntdForm.Item
            className="mb-0"
            validateStatus={formik.touched.confirmDelete && formik.errors.confirmDelete ? "error" : ""}
            help={
              formik.touched.confirmDelete && formik.errors.confirmDelete ? translator(formik.errors.confirmDelete) : ""
            }
          >
            <AntdCheckbox
              name="confirmDelete"
              onChange={formik.handleChange}
              checked={formik.values.confirmDelete}
              required
            >
              {translator("settings.bankaccounts.addBankAccount.deleteCheckBoxMsg")}
            </AntdCheckbox>
          </AntdForm.Item>
        </>
      )}
    </AntdForm>
  );
};
export default BankAccountModalBody;
