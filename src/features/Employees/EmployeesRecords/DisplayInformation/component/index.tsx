import React, { useContext } from "react";
import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdTypography, AntdImage } from "@/core/AntdWrappers";
import { EmployeeDetailsContext } from "../../EmployeeDetails/container";
import { CONTACT, DEPARTMENT, DESIGNATION, EMAIL, INSTITUTE } from "@/assets/all-svg";
import NewCustomModal from "@/shared/NewCustomModal";
import translator from "@/i18n/translator";
import EmployeeImageUploadModalBody from "./EmployeeImageUploadModalBody";
import { IEmployeeDisplayInformationComponent } from "../../EmployeeDetails/EmployeeDetails";
import { imageUploadForm } from "../../EmployeeDetails/constants";

const { Title } = AntdTypography;
const formName = imageUploadForm;

const EmployeeDisplayInformationComponent: React.FC<IEmployeeDisplayInformationComponent> = ({
  form,
  isModalOpen,
  handleOnCancel,
  toggleModalOpen,
  beforeUpload,
  onFileChange,
  handleFormSubmit,
}) => {
  const employeeBasicDetails = useContext(EmployeeDetailsContext);

  return (
    <AntdFlex vertical className="wp100 flex-1 ovf-y rs-ord-add-card bg-light p-1 m-1">
      {/* Content Section */}
      <AntdRow gutter={16} align="middle">
        {/* Right Column */}
        <AntdCol xs={24} md={3} className="text-center mr-1">
          <AntdImage
            width={130}
            height={130}
            src="https://upload.wikimedia.org/wikipedia/commons/1/1e/Prime_Minister_Of_Bharat_Shri_Narendra_Damodardas_Modi_with_Shri_Rohit_Gurunath_Sharma_%28Cropped%29.jpg"
            alt="Employee"
            className="rounded"
            onClick={toggleModalOpen}
            preview={false}
          />
        </AntdCol>

        {/* Left Column */}

        <AntdCol xs={24} md={20}>
          <AntdRow gutter={[0, 16]}>
            <AntdCol xs={24} md={24}>
              <AntdFlex align="center" justify="space-between">
                <Title level={5} className="">
                  {employeeBasicDetails?.display_name ||
                    `${employeeBasicDetails?.first_name} ${employeeBasicDetails?.middle_name || ""} ${employeeBasicDetails?.last_name}`.trim()}
                </Title>
                <AntdFlex gap={8}>
                  <AntdButton type="text" className="status-button">
                    {employeeBasicDetails?.employment_status}
                  </AntdButton>
                  <AntdButton type="text" className="status-button">
                    {employeeBasicDetails?.designation}
                  </AntdButton>
                </AntdFlex>
              </AntdFlex>
            </AntdCol>

            <AntdCol span={8}>
              <AntdFlex>
                <DESIGNATION /> {employeeBasicDetails?.designation}
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <AntdFlex>
                <DEPARTMENT /> {employeeBasicDetails?.department}
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <AntdFlex>
                <INSTITUTE /> {employeeBasicDetails?.educational_name}
              </AntdFlex>
            </AntdCol>
            <AntdCol span={16}>
              <AntdFlex className="">
                <EMAIL /> <a href="">{employeeBasicDetails?.official_email}</a> |
                <a href="">{employeeBasicDetails?.personal_email}</a>
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <AntdFlex>
                <CONTACT /> {employeeBasicDetails?.mobile}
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
          primaryButtonText={
            "Create"
            // isEditAction ? translator("employee.personalDetails.update") : translator("employee.personalDetails.create")
          }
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
