import React from "react";

import BankAccountModalBody from "@/features/Settings/BankAccounts/components/BankAccountModalBody";
import { IBankAccountComponent } from "@/features/Settings/BankAccounts/AddBankAccount";
import { AntdButton, AntdFlex, Typography } from "@/core/AntdWrappers";

import { CustomTable } from "@/shared/CustomTable";
import CustomModal from "@/shared/CustomModal";
import translator from "@/i18n/translator";

import { ADD } from "@/features/Settings/constants";
import { commonColumns } from "@/features/Settings/BankAccounts/utils";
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
}) => {
  //TODO -  Ths need to be changed when we gw=et get the user type while logging.
  // const showEduUnitName = dataSource.some((item) => item.attributes.edu_unit_name !== null);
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
      <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
        <AntdFlex className="flex-1 ovf-y">
          <AntdFlex className="flex-column p-rel flex-1 ovf-y">
            <CustomTable
              className="table-bordered"
              dataSource={dataSource}
              // columns={columns(showEduUnitName)}
              columns={commonColumns()}
            />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>

      <CustomModal
        title={translator("settings.bankaccounts.addBankAccount.addBankButton")}
        isOpen={isModalOpen}
        closable={false}
        footer={null}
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
        />
      </CustomModal>
    </AntdFlex>
  );
};

export default BankAccountsComponent;
