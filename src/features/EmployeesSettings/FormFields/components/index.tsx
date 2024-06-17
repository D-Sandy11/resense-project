import { AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import { columns, dataSource } from "../utils";
import Search from "antd/es/transfer/search";

const FormFieldsComponent = () => {
  return (
    <AntdFlex vertical gap="middle">
      <AntdFlex justify="space-between">
        <AntdFlex gap="small">
          <AntdTypography.Title level={4}> New Employee Form Fields</AntdTypography.Title>
        </AntdFlex>
        {/* <AntdButton onClick={toggleAddAccount} type="primary">
          {translator("settings.bankaccounts.addBankAccount.addBankButton")}
        </AntdButton> */}
        <AntdFlex>
          <Search placeholder="input search text" />
        </AntdFlex>
      </AntdFlex>
      <AntdFlex justify="space-between">
        <CustomTable className="wp100" isPagination={false} dataSource={dataSource} columns={columns} />
      </AntdFlex>
    </AntdFlex>
  );
};
export default FormFieldsComponent;
