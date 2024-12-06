import React, { useContext } from "react";
import {
  AntdButton,
  AntdCol,
  AntdFlex,
  AntdRow,
  AntdTypography,
  AntdImage,
  AntdTooltip,
  AntdDivider,
} from "@/core/AntdWrappers";
import { EmployeeDetailsContext } from "../../EmployeeDetails/container";
import { CONTACT, DEPARTMENT, DESIGNATION, EMAIL, INSTITUTE } from "@/assets/all-svg";
import NewCustomModal from "@/shared/NewCustomModal";
import translator from "@/i18n/translator";
import EmployeeImageUploadModalBody from "./EmployeeImageUploadModalBody";
import { IEmployeeDisplayInformationComponent } from "../../EmployeeDetails/EmployeeDetails";
import { imageUploadForm } from "../../EmployeeDetails/constants";
import "../styles.scss";

const { Text } = AntdTypography;
const formName = imageUploadForm;

const EmployeeDisplayInformationComponent: React.FC<IEmployeeDisplayInformationComponent> = ({
  form,
  isModalOpen,
  handleOnCancel,
  toggleModalOpen,
  beforeUpload,
  onFileChange,
  handleFormSubmit,
  profilePhotoUrl,
  isUniversity,
}) => {
  const employeeBasicDetails = useContext(EmployeeDetailsContext);

  const getInitials = () => {
    const name = `${employeeBasicDetails?.first_name || "-"} ${employeeBasicDetails?.middle_name || "-"} ${employeeBasicDetails?.last_name || "-"}`;
    return name
      .split(" ")
      .map((word) => word[0]?.toUpperCase())
      .join("");
  };

  const initials = getInitials();

  return (
    <AntdFlex vertical className="wp100 flex-1 ovf-y rs-ord-add-card bg-light p-1 m-1">
      {/* Content Section */}
      <AntdRow gutter={16} align="middle">
        {/* Right Column */}
        <AntdCol xs={24} md={3} className="text-center mr-1">
          {!profilePhotoUrl ? (
            <AntdFlex className="initials-placeholder" onClick={toggleModalOpen}>
              {initials}
            </AntdFlex>
          ) : (
            <AntdImage
              width={130}
              height={130}
              src={profilePhotoUrl}
              alt="Employee"
              className="rounded"
              onClick={toggleModalOpen}
              preview={false}
            />
          )}
        </AntdCol>

        {/* Left Column */}

        <AntdCol xs={24} md={20}>
          <AntdRow gutter={[0, 16]}>
            <AntdCol xs={24} md={24}>
              <AntdFlex align="center" justify="space-between">
                <Text className="fs-5 fw-bold mb-0">
                  {employeeBasicDetails?.display_name ||
                    `${employeeBasicDetails?.first_name || "-"} ${employeeBasicDetails?.middle_name || "-"} ${employeeBasicDetails?.last_name || "-"}`.trim()}
                </Text>
                <AntdFlex gap={12}>
                  <AntdButton type="text" className="status-button">
                    {employeeBasicDetails?.employment_status ? employeeBasicDetails?.employment_status : "-"}
                  </AntdButton>
                  <AntdButton type="text" className="status-button">
                    {employeeBasicDetails?.designation ? employeeBasicDetails?.designation : "-"}
                  </AntdButton>
                </AntdFlex>
              </AntdFlex>
            </AntdCol>

            <AntdCol span={8}>
              <AntdFlex gap={12}>
                <DESIGNATION />
                <AntdFlex className="fs-3">
                  {employeeBasicDetails?.designation ? employeeBasicDetails?.designation : "-"}
                </AntdFlex>
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <AntdFlex className="fs-3" gap={12}>
                <DEPARTMENT /> {employeeBasicDetails?.department ? employeeBasicDetails?.department : "-"}
              </AntdFlex>
            </AntdCol>
            {isUniversity && (
              <AntdCol span={8}>
                <AntdFlex className="fs-3" gap={12}>
                  <INSTITUTE /> {employeeBasicDetails?.educational_name ? employeeBasicDetails?.educational_name : "-"}
                </AntdFlex>
              </AntdCol>
            )}

            <AntdCol span={16}>
              <AntdFlex className="fs-3" align="center" gap={12}>
                <EMAIL />
                <AntdTooltip title="Official email">
                  <a href={`mailto:${employeeBasicDetails?.official_email}`}>
                    {employeeBasicDetails?.official_email ? employeeBasicDetails?.official_email : "-"}
                  </a>
                </AntdTooltip>
                <AntdDivider type="vertical" />
                <AntdTooltip title="Personal email">
                  <a href={`mailto:${employeeBasicDetails?.personal_email}`}>
                    {employeeBasicDetails?.personal_email ? employeeBasicDetails?.personal_email : "-"}
                  </a>
                </AntdTooltip>
              </AntdFlex>
            </AntdCol>

            <AntdCol span={8}>
              <AntdFlex className="fs-3" gap={12}>
                <CONTACT /> {employeeBasicDetails?.mobile ? employeeBasicDetails?.mobile : "-"}
              </AntdFlex>
            </AntdCol>
          </AntdRow>
        </AntdCol>
      </AntdRow>

      {isModalOpen && (
        <NewCustomModal
          form={form}
          formName={formName}
          title={translator("employee.basicDetails.updateProfilePicture")}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          primaryButtonText={translator("courseMaster.update")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <EmployeeImageUploadModalBody
            formName={formName}
            form={form}
            isModalOpen={isModalOpen}
            toggleModalOpen={toggleModalOpen}
            beforeUpload={beforeUpload}
            onFileChange={onFileChange}
            handleFormSubmit={handleFormSubmit}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default EmployeeDisplayInformationComponent;
