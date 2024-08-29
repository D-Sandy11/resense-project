import React from "react";

import {
  AntdCheckbox,
  AntdCol,
  AntdForm,
  AntdInput,
  AntdInputNumber,
  AntdRadio,
  AntdRow,
  AntdSelect,
  AntdTypography,
} from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";

import { DELETE, MANUAL, SELECT } from "@/features/Settings/constants";
import { UNIVERSITY } from "@/features/Settings/BankAccounts/contants";

import { IBankAccountModalBodyProps } from "@/features/Settings/BankAccounts/AddBankAccount";

const BankAccountModalBody: React.FC<IBankAccountModalBodyProps> = ({
  formik,
  selectedAction,
  bankAccountValues,
  selectlist,
  eduactionalListOptions,
  bankNameInput,
  handleRadioChange,
  selectEducationalUnit,
}) => {
  return (
    <AntdForm layout="vertical" onFinish={formik.handleSubmit}>
      {selectedAction !== DELETE && (
        <>
          <AntdRow>
            <AntdCol span={12}>
              {selectEducationalUnit === UNIVERSITY && (
                <AntdForm.Item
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
                    placeholder={translator("visiosnAndMission.universityOrInstitue.selectEducationaList")}
                    onChange={(value) => formik.setFieldValue("edu_unit_uid", value)}
                    value={formik.values.edu_unit_uid || undefined}
                    options={eduactionalListOptions}
                    onBlur={formik.handleBlur}
                    className="wp100"
                  />
                </AntdForm.Item>
              )}
            </AntdCol>
          </AntdRow>
          <AntdRow>
            <AntdCol span={12}>
              <AntdForm.Item required>
                <CustomAsteriskMark value={translator("settings.bankaccounts.addBankName")} />
                <AntdRadio.Group value={bankNameInput} onChange={handleRadioChange}>
                  <AntdRadio value="manual">{translator("settings.bankaccounts.addBankAccount.addManually")}</AntdRadio>
                  <AntdRadio value="select">{translator("settings.bankaccounts.addBankAccount.select")}</AntdRadio>
                </AntdRadio.Group>
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
          <AntdRow gutter={60}>
            <AntdCol span={12}>
              <CustomAsteriskMark value={translator("settings.bankaccounts.bankName")} />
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
                      placeholder={translator("settings.bankaccounts.bankAccountPlaceholder")}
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
                      showSearch
                      placeholder={translator("settings.bankaccounts.selectbankAccountPlaceholder")}
                      onChange={(value) => formik.setFieldValue("name", value)}
                      onBlur={() => formik.setFieldTouched("name", true)}
                      value={formik.values.name || undefined} /*Todo need to change further*/
                      options={selectlist.map((option) => ({
                        value: option.value,
                        label: option.label,
                      }))}
                      allowClear
                    ></AntdSelect>
                  </AntdForm.Item>
                )}
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={12}>
              <CustomAsteriskMark value={translator("settings.bankaccounts.branch")} />
              <AntdForm.Item
                className="mb-0"
                required
                validateStatus={formik.touched.branch && formik.errors.branch ? "error" : ""}
                help={formik.touched.branch && formik.errors.branch ? translator(formik.errors.branch) : ""}
              >
                <AntdInput
                  name="branch"
                  placeholder={translator("settings.bankaccounts.branchPlaceholder")}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.branch}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={12}>
              <CustomAsteriskMark value={translator("settings.bankaccounts.ifsc")} />
              <AntdForm.Item
                className="mb-0"
                required
                validateStatus={formik.touched.ifsc && formik.errors.ifsc ? "error" : ""}
                help={formik.touched.ifsc && formik.errors.ifsc ? translator(formik.errors.ifsc) : ""}
              >
                <AntdInput
                  name="ifsc"
                  placeholder={translator("settings.bankaccounts.ifscPlaceholder")}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.ifsc}
                />
              </AntdForm.Item>
            </AntdCol>
            <AntdCol span={12}>
              <CustomAsteriskMark value={translator("settings.bankaccounts.accountNumber")} />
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
                <AntdInputNumber
                  name="account_number"
                  controls={false}
                  className="wp100"
                  placeholder={translator("settings.bankaccounts.accountNumberlaceholder")}
                  onChange={(value) => formik.setFieldValue("account_number", value)}
                  onBlur={formik.handleBlur}
                  value={formik.values.account_number}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </>
      )}
      {selectedAction === DELETE && bankAccountValues && (
        <>
          <AntdForm.Item>
            <AntdTypography.Title level={5} className="pb-1.5">
              {translator("settings.bankaccounts.addBankAccount.deleteMsg")}
            </AntdTypography.Title>

            <AntdRow gutter={[60, 24]}>
              <AntdCol span={24}>
                {selectEducationalUnit === UNIVERSITY && (
                  <>
                    <CustomAsteriskMark value={translator("settings.bankaccounts.educationalUnit")} />
                    <AntdTypography.Text>{bankAccountValues.edu_unit_name}</AntdTypography.Text>
                  </>
                )}
              </AntdCol>
              <AntdCol span={12}>
                <CustomAsteriskMark value={translator("settings.bankaccounts.bankName")} />
                <AntdTypography.Text className="fs-3 form-text">{bankAccountValues.name}</AntdTypography.Text>
              </AntdCol>
              <AntdCol span={12}>
                <CustomAsteriskMark value={translator("settings.bankaccounts.branch")} />
                <AntdTypography.Text className="fs-3 form-text">{bankAccountValues.branch}</AntdTypography.Text>
              </AntdCol>
              <AntdCol span={12}>
                <CustomAsteriskMark value={translator("settings.bankaccounts.ifsc")} />
                <AntdTypography.Text className="fs-3 form-text">{bankAccountValues.ifsc}</AntdTypography.Text>
              </AntdCol>
              <AntdCol span={12}>
                <CustomAsteriskMark value={translator("settings.bankaccounts.accountNumber")} />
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
