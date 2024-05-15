/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { AntdCheckbox, AntdFlex, AntdForm, AntdInput, Typography } from "@/core/AntdWrappers";
import {
  ACTIVATE_USER,
  CANCEL_INVITATION,
  DEACTIVATE_USER,
  DELETE_USER,
  RESEND_INVITATION,
} from "@/features/Settings/constants";
import translator from "@/i18n/translator";

const DepartmentModalBody: React.FC<any> = ({ handleChange, values, errors, touched, selectedAction }) => {
  console.log("Seelcted action" + selectedAction);
  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical={selectedAction === CANCEL_INVITATION ? false : true} gap="small">
        <AntdForm.Item
          required
          label={translator("settings.admins.modal.nameLabel")}
          validateStatus={touched.name && errors.name ? "error" : ""}
          help={touched.name && errors.name ? "Name is Required Field" : ""}
        >
          <AntdInput
            disabled={
              selectedAction === ACTIVATE_USER ||
              selectedAction === DEACTIVATE_USER ||
              selectedAction === CANCEL_INVITATION ||
              selectedAction === DELETE_USER
            }
            name="name"
            placeholder={translator("settings.admins.modal.namePlaceholder")}
            value={values.name}
            onChange={handleChange}
          />
        </AntdForm.Item>

        <AntdForm.Item
          required
          label={translator("settings.admins.modal.emailLabel")}
          validateStatus={touched.email && errors.email ? "error" : ""}
          help={touched.email && errors.email ? "Email is required field" : ""}
        >
          <AntdInput
            disabled={
              selectedAction === ACTIVATE_USER ||
              selectedAction === DEACTIVATE_USER ||
              selectedAction === CANCEL_INVITATION ||
              selectedAction === RESEND_INVITATION ||
              selectedAction === DELETE_USER
            }
            name="email"
            placeholder={translator("settings.admins.modal.emailPlaceholder")}
            value={values.email}
            onChange={handleChange}
          />
        </AntdForm.Item>
      </AntdFlex>
      {selectedAction === CANCEL_INVITATION && (
        <AntdFlex vertical gap="middle">
          <Typography.Text>{translator("settings.admins.modal.cancelInvitationWarning")}</Typography.Text>
          <AntdCheckbox>{translator("settings.admins.modal.cancelInvitationCheckboxText")} </AntdCheckbox>
        </AntdFlex>
      )}
    </AntdForm>
  );
};

export default DepartmentModalBody;
