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
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const { Text } = AntdTypography;
const { Item } = AntdForm;
const { TextArea } = AntdInput;
const { Dragger } = AntdUpload;

const TechnicalSkillModal = ({
  form,
  title,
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
    <AntdForm form={form} layout="vertical" name={title} onFinish={handleFormSubmit}>
      {isFreezeAction && (
        <AntdFlex>
          <Text>
            {translator("freezeConfirmationModalMsg")}
            <Text strong> {initialValues?.name || ""}</Text>?
          </Text>
        </AntdFlex>
      )}
      {isVerifyAction && (
        <AntdFlex>
          <Text>
            {translator("verifyConfirmationModalMsg")}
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
          <AntdFlex vertical={true} gap={1} className="mt-1 mb-0">
            <AntdRow gutter={100} className="px-0.5 mb-0">
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.technicalSkill.skillOrTechnology")} />
                <Item
                  name="name"
                  rules={[
                    {
                      required: true,
                      message: translator("employee.technicalSkill.skillOrTechnologyReq"),
                    },
                  ]}
                >
                  <AntdInput placeholder={translator("employee.technicalSkill.entSkillsOrTechnology")} />
                </Item>
              </AntdCol>
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.technicalSkill.level")} />
                <Item
                  name="level"
                  rules={[
                    {
                      required: true,
                      message: translator("employee.technicalSkill.levelReq"),
                    },
                  ]}
                >
                  <AntdSelect options={LEVELS} placeholder={translator("employee.technicalSkill.selLevel")} />
                </Item>
              </AntdCol>
              <AntdCol span={12} className="mb-0">
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.technicalSkill.description")}
                </Text>
                <Item name="description">
                  <TextArea rows={6} placeholder={translator("employee.technicalSkill.entDescription")} />
                </Item>
              </AntdCol>
              <AntdCol span={12} className="mb-0">
                <Item
                  label={translator("employee.technicalSkill.document")}
                  className="rs-file-upload-wrapper"
                  name="document"
                  valuePropName="fileList"
                  getValueFromEvent={(e) => (Array.isArray(e.fileList) ? e.fileList.slice(-1) : e.fileList)}
                >
                  <Dragger name="document" onChange={onFileChange} beforeUpload={beforeUpload} accept=".jpg,.jpeg,.png">
                    <p>{translator("employee.technicalSkill.draggerDescription")}</p>
                  </Dragger>
                </Item>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </AntdFlex>
      )}
    </AntdForm>
  );
};

export default TechnicalSkillModal;
