import { AntdCol, AntdFlex, AntdForm, AntdInput, AntdRow, AntdSelect } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import NewCustomModal from "@/shared/NewCustomModal";
import { useCreateTechnicalSkillMutation } from "../../api";
import { useParams } from "react-router-dom";
import { ITechnicalSkillDetails } from "../../EmployeeDetails";

const { Item } = AntdForm;

const TechnicalSkillCreateEditModal = ({
  isOpenTechnicalSkillModal,
  openTechnicalSkillModal,
}: {
  isOpenTechnicalSkillModal: boolean;
  openTechnicalSkillModal: (flag: boolean) => void;
}) => {
  const [form] = AntdForm.useForm();
  const { uid } = useParams<{ uid: string }>();
  const [createTechnicalSkill] = useCreateTechnicalSkillMutation();

  const handleOnCreateSubmit = async (values: ITechnicalSkillDetails) => {
    const payload = {
      ...values,
      employee_uid: uid,
    };
    const response = await createTechnicalSkill(payload);

    if (response?.data) {
      // toggleModalOpen();
      form.resetFields();
      // dispatch(employeeBasicDetailsApi.util.invalidateTags([EMPLOYEE_BASIC_DETAILS]));
    }
  };

  const onFinish = (values: ITechnicalSkillDetails) => {
    console.log(values);
    handleOnCreateSubmit(values);
  };

  return (
    <div>
      {isOpenTechnicalSkillModal && (
        <NewCustomModal
          form={form}
          formName={"Hello"}
          isOpen={isOpenTechnicalSkillModal}
          closable={false}
          footer={null}
          title={translator("Add Skill/Technology")}
          primaryButtonText={translator("employeeMasters.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={() => openTechnicalSkillModal(false)}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <AntdForm form={form} layout="vertical" name={"Hello"} onFinish={onFinish}>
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
                      <AntdSelect
                        options={[
                          {
                            label: "Beginner",
                            value: "Beginner",
                          },
                          {
                            label: "Associate",
                            value: "Associate",
                          },
                          {
                            label: "Professional",
                            value: "Professional",
                          },
                          {
                            label: "Expert",
                            value: "Expert",
                          },
                        ]}
                        placeholder={translator("Level")}
                      />
                    </Item>
                  </AntdCol>
                  <AntdCol span={12} className="mb-0">
                    <Item name="description" label="Description">
                      <AntdInput className="fs-3 d-block mb-0.25" />
                    </Item>
                  </AntdCol>
                  <div>Upload Button</div>
                </AntdRow>
              </AntdFlex>
            </AntdFlex>
          </AntdForm>
        </NewCustomModal>
      )}
    </div>
  );
};
export default TechnicalSkillCreateEditModal;
