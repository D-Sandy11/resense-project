import {
  AntdCol,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdSelect,
  AntdTypography,
  AntdUpload,
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { ITechnicalSkillModalModalProps } from "../TechnicalSkill";
import { LEVELS } from "../constants";

const { Text } = AntdTypography;
const { Item } = AntdForm;
const { TextArea } = AntdInput;
const { Dragger } = AntdUpload;

const TechnicalSkillModal = ({
  form,
  handleFormSubmit,
  isFreezeAction,
  isVerifyAction,
  isDeleteAction,
  isEditAction,
  initialValues,
  onFileChange,
  beforeUpload,
}: ITechnicalSkillModalModalProps) => {
  return (
    <AntdForm form={form} layout="vertical" name={"technicalSkillForm"} onFinish={handleFormSubmit}>
      {isFreezeAction && (
        <AntdFlex>
          <Text>
            {translator("Are you sure you want to freeze")}
            <Text strong> {initialValues?.name || ""}</Text>?
          </Text>
        </AntdFlex>
      )}
      {isVerifyAction && (
        <AntdFlex>
          <Text>
            {translator("Are you sure you want to verify")}
            <Text strong> {initialValues?.name || ""}</Text>?
          </Text>
        </AntdFlex>
      )}
      {isDeleteAction && (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")}
            <Text strong> {initialValues?.name || ""}</Text>?
          </Text>
        </AntdFlex>
      )}
      {isEditAction && (
        <AntdFlex vertical={true}>
          <AntdFlex vertical={true} gap={2} className="mt-1 mb-0">
            <AntdRow gutter={152} className="px-0.5 mb-0">
              <AntdCol span={12} className="mb-0">
                <Item name="name" label="Skill/Technology" rules={[{ required: true }]}>
                  <AntdInput />
                </Item>
              </AntdCol>
              <AntdCol span={12} className="mb-0">
                <Item name="level" label="Level" rules={[{ required: true }]}>
                  <AntdSelect options={LEVELS} placeholder={translator("Level")} />
                </Item>
              </AntdCol>
              <AntdCol span={12} className="mb-0">
                <Item name="description" label="Description">
                  <TextArea placeholder="Please Enter Description" />
                </Item>
              </AntdCol>
              <AntdFlex vertical={true} gap={5} className="mt-1 mb-0">
                <Item
                  label={translator("erpCoordinator.documents")}
                  className="rs-file-upload-wrapper"
                  name="document" // Updated name to "document"
                  valuePropName="fileList" // Binds file list directly to the form
                  getValueFromEvent={(e) => (Array.isArray(e.fileList) ? e.fileList.slice(-1) : e.fileList)}
                >
                  <Dragger name="document" onChange={onFileChange} beforeUpload={beforeUpload} accept=".jpg,.jpeg,.png">
                    <p>{translator("employee.basicDetails.draggerDescription")}</p>
                  </Dragger>
                </Item>
              </AntdFlex>
            </AntdRow>
          </AntdFlex>
        </AntdFlex>
      )}
    </AntdForm>
  );
};

export default TechnicalSkillModal;
