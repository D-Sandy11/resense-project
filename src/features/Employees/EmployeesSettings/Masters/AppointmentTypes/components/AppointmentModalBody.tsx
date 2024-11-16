import React, { useEffect } from "react";

import {
  AntdButton,
  AntdCard,
  AntdCol,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdTypography,
} from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import translator from "@/i18n/translator";

import { IAppointmentModalBody } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";
import { DELETE_BUTTON } from "@/assets/all-svg";
import { PlusOutlined } from "@/core/AntdIconsWrappers";

const { Text } = AntdTypography;
const { Item, List } = AntdForm;

const AppointmentModalBody: React.FC<IAppointmentModalBody> = ({
  form,
  formName,
  handleFormSubmit,
  isDeleteAction,
  isEditAction,
  initialValues,
}) => {
  useEffect(() => {
    if (isEditAction || isDeleteAction) {
      // Transform and set initial values using form.setFieldsValue
      const transformedInitialValues = {
        appointment_types: [{ appt_type: initialValues?.appt_type || "" }],
      };
      form.setFieldsValue(transformedInitialValues);
    } else {
      form.setFieldsValue({ appointment_types: [""] });
    }
  }, [form, initialValues, isEditAction, isDeleteAction]);

  return (
    <AntdForm form={form} layout="vertical" onFinish={handleFormSubmit} name={formName}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} <Text strong>{initialValues?.appt_type} </Text>
            {translator("employeeMasters.appointments.title")}?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdCard className="rs-ord-add-card-custom">
            <AntdFlex className="pt-1 px-1">
              <CustomAsteriskMark value={translator("employeeMasters.appointments.title")} />
            </AntdFlex>

            <List name="appointment_types">
              {(fields, { add, remove }) => (
                <>
                  {fields.map((field, index) => (
                    <AntdRow gutter={24} key={field.key} className="px-1 pt-1">
                      <AntdCol span={20}>
                        <Item
                          key={field.key}
                          name={[field.name, "appt_type"]}
                          validateTrigger={["onChange", "onBlur"]}
                          rules={[{ required: true, message: translator("employeeMasters.appointments.validation") }]}
                        >
                          <AntdInput placeholder={translator("employeeMasters.appointments.addPlaceholder")} />
                        </Item>
                      </AntdCol>

                      {!isEditAction && fields.length > 1 && index >= 1 && (
                        <AntdCol span={4}>
                          <AntdButton
                            type="text"
                            className="p-0.5"
                            onClick={() => {
                              remove(field.name);
                            }}
                          >
                            <DELETE_BUTTON />
                          </AntdButton>
                        </AntdCol>
                      )}
                    </AntdRow>
                  ))}

                  {!isEditAction && (
                    <AntdFlex className="rs-ord-add-card-footer px-1 py-0.75">
                      <AntdButton
                        type="primary"
                        className="footer-action-btn mr-0.5 blue-hover-btn"
                        icon={<PlusOutlined />}
                        onClick={() => add()}
                      />
                      <AntdTypography.Text className="fs-3 footer-text mx-0.1">
                        {translator("employeeMasters.appointments.addNewAppointmentType")}
                      </AntdTypography.Text>
                    </AntdFlex>
                  )}
                </>
              )}
            </List>
          </AntdCard>
        </>
      )}
    </AntdForm>
  );
};
export default AppointmentModalBody;
