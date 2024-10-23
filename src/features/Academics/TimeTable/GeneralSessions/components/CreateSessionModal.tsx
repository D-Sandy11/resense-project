import React from "react";
import { AntdCol, AntdForm, AntdInput } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import { IMinorQualificationTitleModalBody } from "../GeneralSession";
import { NAME } from "../constants";
// "Creating the modal"
const CreateGeneralSessionModal: React.FC<IMinorQualificationTitleModalBody> = ({
  form,
  formName,
  handleFormSubmit,
}) => {
  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
      <AntdCol span={12}>
        <CustomAsteriskMark value={translator("timetable.modal.createGeneralSession")} />
        <AntdForm.Item
          required
          name={NAME}
          rules={[
            {
              required: true,
              message: translator("timetable.errorMessage.generalSessionRequired"),
            },
          ]}
          normalize={(value) => value.toUpperCase()}
        >
          <AntdInput placeholder={translator("timetable.placeholder.creategeneralSessionplaceholder")} />
        </AntdForm.Item>
      </AntdCol>
    </AntdForm>
  );
};

export default CreateGeneralSessionModal;
