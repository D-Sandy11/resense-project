import CreateCampusModalContainer from "../containers/CreateCampusModalContainer";

import NewCustomModal from "@/shared/NewCustomModal";
import { CustomTable } from "@/shared/CustomTable";
import { AntdButton, AntdFlex, AntdTypography, Typography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { columns } from "@/features/Settings/Campuses/utils";
import { createCampusForm } from "@/features/Settings/Campuses/constants";
import { ICampusContainerProps } from "@/features/Settings/Campuses/campuses";

const { Title } = Typography;

const CampusesComponent: React.FC<ICampusContainerProps> = ({
  isModalOpen,
  toggleCreateModal,
  handleOnCancel,
  educationalUnitList,
  isLoading,
  form,
}: ICampusContainerProps) => {
  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <Title level={5} className="fw-bold">
          {translator("settings.campuses.title")}
        </Title>
        <AntdFlex>
          <AntdButton type="primary" onClick={toggleCreateModal}>
            {translator("settings.campuses.button.create")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
        <AntdFlex className="rs-card bg-light">
          <AntdFlex className="flex-1 ovf-auto">
            <CustomTable
              isLoading={isLoading}
              isPagination={{
                showQuickJumper: true,
                showSizeChanger: true,
                showTotal: (total, range) => (
                  <AntdFlex className="pagination-total" gap={15}>
                    <AntdTypography.Text>
                      {translator("employee.employeeRecord.showing")}
                      <AntdTypography.Text strong>{range[1]}</AntdTypography.Text>{" "}
                      {translator("employee.employeeRecord.of")} {total}
                    </AntdTypography.Text>
                  </AntdFlex>
                ),
              }}
              dataSource={educationalUnitList}
              columns={columns()}
              className="rs-org-scroll-table custom-pagination p-1"
            />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
      {isModalOpen && (
        <NewCustomModal
          form={form}
          formName={createCampusForm}
          title={translator("settings.campuses.modal.create")}
          isOpen={isModalOpen}
          footer={null}
          width={1000}
          closable={false}
          primaryButtonText={translator("settings.campuses.button.createBtn")}
          cancelText={translator("settings.campuses.button.cancelBtn")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md"
        >
          <CreateCampusModalContainer toggleModal={toggleCreateModal} form={form} formName={createCampusForm} />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default CampusesComponent;
