import React from "react";

import BankAccountModalBody from "@/features/Settings/BankAccounts/components/BankAccountModalBody";
import { IBankAccountComponent } from "@/features/Settings/BankAccounts/AddBankAccount";
import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";

import { CustomTable } from "@/shared/CustomTable";
import CustomModal from "@/shared/CustomModal";
import translator from "@/i18n/translator";

import { ADD } from "@/features/Settings/constants";
import { commonColumns } from "@/features/Settings/BankAccounts/utils";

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
}) => {
  //TODO -  Ths need to be changed when we gw=et get the user type while logging.
  // const showEduUnitName = dataSource.some((item) => item.attributes.edu_unit_name !== null);
  return (
    <AntdFlex vertical gap="middle">
      <AntdFlex justify="space-between">
        <AntdFlex gap="small">
          <AntdTypography.Title level={4}> {translator("settings.bankaccounts.title")}</AntdTypography.Title>
        </AntdFlex>
        <AntdButton onClick={toggleAddAccount} type="primary">
          {translator("settings.bankaccounts.addBankAccount.addBankButton")}
        </AntdButton>
      </AntdFlex>
      <AntdFlex justify="space-between">
        <CustomTable
          className="wp100"
          isPagination={false}
          dataSource={dataSource}
          // columns={columns(showEduUnitName)}
          columns={commonColumns()}
        />
      </AntdFlex>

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
      >
        <BankAccountModalBody
          formik={formik}
          selectedAction={ADD}
          selectlist={selectlist}
          eduactionalListOptions={educationListOptions}
          bankNameInput={bankNameInput}
          handleRadioChange={handleRadioChange}
        />
      </CustomModal>
    </AntdFlex>
  );
};

export default BankAccountsComponent;
