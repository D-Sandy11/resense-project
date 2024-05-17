import React from "react";
import { FormikProps } from "formik";

import { AntdCheckbox, AntdFlex, AntdForm, AntdInput, Typography } from "@/core/AntdWrappers";
import { IFormValues } from "@/features/Settings/Admins/admins";
import translator from "@/i18n/translator";

import {
  ACTIVATE as ACTIVATE_USER,
  ADD as ADD_USER,
  CANCEL_INVITATION,
  DEACTIVATE as DEACTIVATE_USER,
  EDIT as EDIT_USER,
  RESEND_INVITATION,
} from "@/features/Settings/constants";

interface IAdminModalBody {
  formik: FormikProps<IFormValues>;
  selectedAction?: string;
}

const AdminModalBody: React.FC<IAdminModalBody> = ({ formik, selectedAction = ADD_USER }) => {
  const { touched, errors, values, handleBlur, handleChange } = formik;

  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical={selectedAction === CANCEL_INVITATION ? false : true} gap="small">
        <AntdForm.Item
          required
          label={translator("settings.admins.modal.nameLabel")}
          validateStatus={touched.name && errors.name ? "error" : ""}
          help={touched.name && errors.name ? translator(errors.name) : ""}
        >
          <AntdInput
            disabled={
              selectedAction === ACTIVATE_USER ||
              selectedAction === DEACTIVATE_USER ||
              selectedAction === CANCEL_INVITATION
            }
            name="name"
            placeholder={translator("settings.admins.modal.namePlaceholder")}
            value={values.name}
            onBlur={handleBlur}
            onChange={handleChange}
          />
        </AntdForm.Item>

        <AntdForm.Item
          required
          label={translator("settings.admins.modal.emailLabel")}
          validateStatus={touched.email && errors.email ? "error" : ""}
          help={touched.email && errors.email ? translator(errors.email) : ""}
        >
          <AntdInput
            disabled={
              selectedAction === ACTIVATE_USER ||
              selectedAction === DEACTIVATE_USER ||
              selectedAction === CANCEL_INVITATION ||
              selectedAction === EDIT_USER ||
              selectedAction === RESEND_INVITATION
            }
            name="email"
            placeholder={translator("settings.admins.modal.emailPlaceholder")}
            value={values.email}
            onBlur={handleBlur}
            onChange={handleChange}
          />
        </AntdForm.Item>
        <AntdForm.Item
          required
          label={translator("settings.admins.modal.contactLabel")}
          validateStatus={touched.contact && errors.contact ? "error" : ""}
          help={touched.contact && errors.contact ? translator(errors.contact) : ""}
        >
          <AntdInput
            disabled={
              selectedAction === ACTIVATE_USER ||
              selectedAction === DEACTIVATE_USER ||
              selectedAction === CANCEL_INVITATION
            }
            name="contact"
            placeholder={translator("settings.admins.modal.contactPlaceholder")}
            value={values.contact}
            onBlur={handleBlur}
            onChange={handleChange}
          />
        </AntdForm.Item>
      </AntdFlex>

      {selectedAction === CANCEL_INVITATION && (
        <AntdFlex vertical gap="middle">
          <Typography.Text>{translator("settings.admins.modal.cancelInvitationWarning")}</Typography.Text>
          <AntdForm.Item
            validateStatus={touched.invitationCheckbox && errors.invitationCheckbox ? "error" : ""}
            help={touched.invitationCheckbox && errors.invitationCheckbox ? translator(errors.invitationCheckbox) : ""}
          >
            <AntdCheckbox name="invitationCheckbox" value={values.email} onChange={formik.handleChange}>
              {translator("settings.admins.modal.cancelInvitationCheckboxText")}
            </AntdCheckbox>
          </AntdForm.Item>
        </AntdFlex>
      )}
    </AntdForm>
  );
};

export default AdminModalBody;
