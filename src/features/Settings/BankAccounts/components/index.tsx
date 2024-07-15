import React from "react";

import BankAccountModalBody from "@/features/Settings/BankAccounts/components/BankAccountModalBody";
import { IBankAccountComponent } from "@/features/Settings/BankAccounts/AddBankAccount";
import { AntdButton, AntdFlex, Typography } from "@/core/AntdWrappers";

import { CustomTable } from "@/shared/CustomTable";
import CustomModal from "@/shared/CustomModal";
import translator from "@/i18n/translator";

import { columns } from "@/features/Settings/BankAccounts/utils";

import { ADD } from "@/features/Settings/constants";
import { UNIVERSITY } from "@/features/Settings/BankAccounts/contants";

const { Title } = Typography;

const BankAccountsComponent: React.FC<IBankAccountComponent> = ({
  selectlist,
  isModalOpen,
  handleOnCancel,
  handleFormSubmit,
  formik,
  dataSource,
  toggleAddAccount,
  educationListOptions,
  bankNameInput,
  handleRadioChange,
  selectEducationalUnit,
}) => {
  const showEduUnitName = selectEducationalUnit === UNIVERSITY;

  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <Title level={5} className="fw-bold">
          {translator("settings.bankaccounts.title")}
        </Title>
        <AntdFlex>
          <AntdButton onClick={toggleAddAccount} type="primary">
            {translator("settings.bankaccounts.addBankAccount.addBankButton")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex justify="space-between">
        <CustomTable
          className="wp100"
          isPagination={false}
          dataSource={dataSource}
          columns={columns(showEduUnitName)}
        />
      </AntdFlex>

      {isModalOpen && (
        <CustomModal
          title={translator("settings.bankaccounts.addBankAccount.addBankButton")}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          width={700}
          primaryButtonText={translator("settings.bankaccounts.addBankAccount.addButton")}
          cancelText={translator("settings.bankaccounts.cancel")}
          handlePrimaryButtonClick={handleFormSubmit}
          handleOnCancel={handleOnCancel}
          isPrimaryButtonDisabled={!(formik.isValid && formik.dirty)}
          className="rs-org-modal rs-org-modal-md"
        >
          <BankAccountModalBody
            formik={formik}
            selectedAction={ADD}
            selectlist={selectlist}
            eduactionalListOptions={educationListOptions}
            bankNameInput={bankNameInput}
            handleRadioChange={handleRadioChange}
            selectEducationalUnit={selectEducationalUnit}
          />
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default BankAccountsComponent;
