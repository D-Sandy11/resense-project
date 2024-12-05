import React from "react";
import { IEmployeeImageUploadModalBody } from "../../EmployeeDetails/EmployeeDetails";
import { AntdFlex, AntdForm, AntdImage, AntdUpload } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { DevTool } from "antd-form-devtools";

const { Dragger } = AntdUpload;
const { Item } = AntdForm;

const EmployeeImageUploadModalBody: React.FC<IEmployeeImageUploadModalBody> = ({
  form,
  formName,
  beforeUpload,
  onFileChange,
  handleFormSubmit,
}) => {
  const isDocumentPresent = AntdForm.useWatch("document", form);

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
      <AntdFlex vertical={true}>
        Upload Image
        <AntdFlex vertical={true} gap={5} className="mt-1 mb-0">
          <Item
            label={translator("erpCoordinator.documents")}
            className="rs-file-upload-wrapper"
            name="document" // Updated name to "document"
            valuePropName="fileList" // Binds file list directly to the form
            getValueFromEvent={(e) => (Array.isArray(e.fileList) ? e.fileList.slice(-1) : e.fileList)}
          >
            <Dragger
              name="document"
              onChange={onFileChange}
              beforeUpload={beforeUpload}
              accept=".jpg,.jpeg,.png"
              // disabled={form.getFieldValue("document") && form.getFieldValue("document").length >= 1} // Disable if one file is already present
            >
              <p>Click or drag file to this area to upload</p>
            </Dragger>
          </Item>
        </AntdFlex>
        {isDocumentPresent && form.getFieldValue("document").length > 0 && (
          <AntdFlex vertical={true} className="mt-3">
            <p>Selected Image Preview:</p>
            <AntdImage
              className="wp100"
              src={URL.createObjectURL(form.getFieldValue("document")[0].originFileObj)}
              alt="Uploaded Image Preview"
              preview={false}
            />
          </AntdFlex>
        )}
      </AntdFlex>
      <DevTool />
    </AntdForm>
  );
};

export default EmployeeImageUploadModalBody;
