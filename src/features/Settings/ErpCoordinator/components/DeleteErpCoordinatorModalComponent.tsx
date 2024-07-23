import React, { useContext } from "react";

import { ErpCoordinatoActionPopoverContext } from "@/features/Settings/ErpCoordinator/ErpCoordinatoActionPopoverContext";

import { AntdCheckbox, AntdCol, AntdFlex, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { EyeOutlined, PaperClipOutlined } from "@/core/AntdIconsWrappers";
import { IFileElement } from "@/shared/DigitalOceanDocsUtils/Components/FilesList";
import translator from "@/i18n/translator";

import { ACADEMIC } from "@/features/Settings/ErpCoordinator/constants";
import { IEditDeleteErpCoordinatorFormValues } from "@/features/Settings/ErpCoordinator/ErpCoordinator";

import "./style.scss";

const { Text } = AntdTypography;

interface IDeleteErpCoordinatorModalComponent {
  values: IEditDeleteErpCoordinatorFormValues;
  erpCoordinatorType: string;
  handleViewFileClick: (doc: IFileElement) => void;
}

const DeleteErpCoordinatorModalComponent: React.FC<IDeleteErpCoordinatorModalComponent> = ({
  values,
  erpCoordinatorType,
  handleViewFileClick,
}) => {
  const { confirmDelete, toggleConfirmDelete } = useContext(ErpCoordinatoActionPopoverContext);

  return (
    <AntdFlex vertical gap={24}>
      <AntdRow gutter={[16, 16]}>
        <AntdCol span={12}>
          <AntdFlex vertical>
            <Text strong>{translator("erpCoordinator.name")}</Text>
            <Text>{values.name}</Text>
          </AntdFlex>
        </AntdCol>
        {erpCoordinatorType === ACADEMIC && (
          <AntdCol span={12}>
            <AntdFlex vertical>
              <Text strong>{translator("erpCoordinator.academicCoordinatorType")}</Text>
              <Text>{values.coordinatorType}</Text>
            </AntdFlex>
          </AntdCol>
        )}
      </AntdRow>

      <AntdRow gutter={[16, 16]}>
        <AntdCol span={12}>
          <AntdFlex vertical>
            <Text strong>{translator("erpCoordinator.from")}</Text>
            <Text>{values.from}</Text>
          </AntdFlex>
        </AntdCol>
        <AntdCol span={12}>
          <AntdFlex vertical>
            <Text strong>{translator("erpCoordinator.to")}</Text>
            <Text>{values.to}</Text>
          </AntdFlex>
        </AntdCol>
      </AntdRow>

      <AntdRow gutter={[16, 16]}>
        <AntdCol span={24}>
          <Text strong>{translator("erpCoordinator.documents")}</Text>
        </AntdCol>
        <AntdCol span={24}>
          <AntdFlex vertical>
            {values.documents?.map((doc: IFileElement) => (
              // TODO: this is for showing documents list in box format
              // <AntdCol key={index} style={{ width: "2cm", height: "2cm" }}>
              //   <AntdFlex
              //     style={{
              //       width: "100%",
              //       height: "100%",
              //       border: "1px solid #d9d9d9",
              //       display: "flex",
              //       alignItems: "center",
              //       justifyContent: "center",
              //       position: "relative",
              //       overflow: "hidden",
              //     }}
              //   >
              //     <EyeOutlined style={{ fontSize: "24px" }} onClick={() => handleViewFileClick(doc)} />
              //     <Text
              //       style={{
              //         position: "absolute",
              //         bottom: "0",
              //         background: "rgba(0, 0, 0, 0.5)",
              //         color: "#fff",
              //         width: "100%",
              //         textAlign: "center",
              //       }}
              //     >
              //       {doc.attributes.file_name}
              //     </Text>
              //   </AntdFlex>
              // </AntdCol>
              <>
                <AntdFlex className="ant-upload-list-item ant-upload-list-item-done p-0.25" align="middle" gap="small">
                  <AntdFlex align="middle">
                    <PaperClipOutlined className="mr-0.5" />
                    <Text>{doc.attributes.file_name}</Text>
                  </AntdFlex>
                  <EyeOutlined onClick={() => handleViewFileClick(doc)} />
                </AntdFlex>
              </>
            ))}
          </AntdFlex>
        </AntdCol>
      </AntdRow>

      <AntdRow gutter={[16, 16]}>
        <AntdCol span={24}>
          <Text>{translator("erpCoordinator.confirmDeleteDocumentsMessage")}</Text>
        </AntdCol>

        <AntdCol span={24} style={{ display: "flex", alignItems: "center" }}>
          <AntdCheckbox onChange={toggleConfirmDelete} value={confirmDelete} />
          <Text style={{ marginLeft: 8 }}>{translator("erpCoordinator.confirmDeleteMessage")}</Text>
        </AntdCol>
      </AntdRow>
    </AntdFlex>
  );
};

export default DeleteErpCoordinatorModalComponent;
