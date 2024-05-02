import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdTable, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import adminColumns, { adminData } from "@/features/Settings/Admins/utils";

const AdminsComponent = () => {
  return (
    <AntdFlex vertical gap="middle">
      <AntdRow>
        <AntdCol span={4}>
          <AntdTypography.Title level={4}>{translator("settings.admins.title")}</AntdTypography.Title>
        </AntdCol>
        <AntdCol span={20}>
          <AntdFlex justify="end">
            <AntdButton type="primary">{translator("settings.admins.addAdmin")}</AntdButton>
          </AntdFlex>
        </AntdCol>
      </AntdRow>
      <AntdRow>
        <AntdTable dataSource={adminData} columns={adminColumns} pagination={false} />
      </AntdRow>
    </AntdFlex>
  );
};

export default AdminsComponent;
