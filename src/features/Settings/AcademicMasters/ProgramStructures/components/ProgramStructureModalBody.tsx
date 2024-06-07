import React from "react";
import { FormikProps } from "formik";

import {
  AntdCol,
  AntdDivider,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdSelect,
  AntdTypography,
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { CustomTable } from "@/shared/CustomTable";
import { classColumns, classData } from "../utils";

interface IProgramStructureModalBody {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  formik: FormikProps<any>;
  selectedAction?: string;
}
// TODO: This component is WIP
const ProgramStructureModalBody: React.FC<IProgramStructureModalBody> = ({ formik }) => {
  const { handleBlur, handleChange } = formik;

  return (
    <AntdForm layout="vertical">
      <AntdFlex vertical={true} gap={"middle"}>
        {/* Primary information */}
        <AntdTypography.Title level={5}>Primary information</AntdTypography.Title>
        <AntdRow gutter={50}>
          <AntdCol span={8}>
            <AntdForm.Item
              required
              label={"Program structure Name"}
              // validateStatus={touched.name && errors.name ? "error" : ""}
              // help={touched.name && errors.name ? translator(errors.name) : ""}
            >
              <AntdInput
                name="name"
                placeholder="Program structure Name"
                // value={values.name}
                onBlur={handleBlur}
                onChange={handleChange}
              />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={8}>
            <AntdForm.Item
              required
              label={"Program Duration(Years)"}
              // validateStatus={touched.name && errors.name ? "error" : ""}
              // help={touched.name && errors.name ? translator(errors.name) : ""}
            >
              <AntdSelect style={{ width: "100%" }} defaultValue="lucy" options={[{ value: "lucy", label: "Lucy" }]} />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={8}>
            <AntdForm.Item
              required
              label={"No. of Classes"}
              // validateStatus={touched.name && errors.name ? "error" : ""}
              // help={touched.name && errors.name ? translator(errors.name) : ""}
            >
              <AntdSelect defaultValue="lucy" style={{ width: "100%" }} options={[{ value: "lucy", label: "Lucy" }]} />
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>
        <AntdRow gutter={50}>
          <AntdCol span={8}>
            <AntdForm.Item
              required
              label={"Academic Pattern"}
              // validateStatus={touched.name && errors.name ? "error" : ""}
              // help={touched.name && errors.name ? translator(errors.name) : ""}
            >
              <AntdSelect defaultValue="lucy" style={{ width: "100%" }} options={[{ value: "lucy", label: "Lucy" }]} />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={8}>
            <AntdForm.Item
              required
              label={"Academic & Exam Pattern"}
              // validateStatus={touched.name && errors.name ? "error" : ""}
              // help={touched.name && errors.name ? translator(errors.name) : ""}
            >
              <AntdSelect defaultValue="lucy" style={{ width: 400 }} options={[{ value: "lucy", label: "Lucy" }]} />
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>
        <AntdDivider />

        {/* Class Details */}
        <AntdTypography.Title level={5}>Class Details</AntdTypography.Title>
        <AntdRow>
          <CustomTable
            // components={components}
            dataSource={classData || []}
            columns={classColumns}
            isPagination={false}
          />
        </AntdRow>
        <AntdDivider />

        {/* Internship Details */}
        <AntdTypography.Title level={5}>Internship Details</AntdTypography.Title>
        <AntdRow gutter={50}>
          <AntdCol span={8}>
            <AntdForm.Item
              required
              label={"Additional Mandatory Internship (apart from regular curriculum)"}
              // validateStatus={touched.name && errors.name ? "error" : ""}
              // help={touched.name && errors.name ? translator(errors.name) : ""}
            >
              <AntdInput
                name="name"
                placeholder={translator("settings.admins.modal.namePlaceholder")}
                // value={values.name}
                onBlur={handleBlur}
                onChange={handleChange}
              />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={8}>
            <AntdForm.Item
              required
              label={"Internship Duration (Years)"}
              // validateStatus={touched.name && errors.name ? "error" : ""}
              // help={touched.name && errors.name ? translator(errors.name) : ""}
            >
              <AntdSelect style={{ width: "100%" }} defaultValue="lucy" options={[{ value: "lucy", label: "Lucy" }]} />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={8}>
            <AntdForm.Item
              required
              label={"No. of Credits(if any)"}
              // validateStatus={touched.name && errors.name ? "error" : ""}
              // help={touched.name && errors.name ? translator(errors.name) : ""}
            >
              <AntdInput
                name="name"
                type="number"
                // value={values.name}
                onBlur={handleBlur}
                onChange={handleChange}
              />
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>
        <AntdDivider />

        {/* Promotion Algorithm and Term Types */}
        <AntdTypography.Title level={5}>Promotion Algorithm and Term Type(s)</AntdTypography.Title>

        <AntdRow gutter={50}>
          <AntdCol span={8}>
            <AntdForm.Item
              required
              label={"Promotion Algorithmn"}
              // validateStatus={touched.name && errors.name ? "error" : ""}
              // help={touched.name && errors.name ? translator(errors.name) : ""}
            >
              <AntdSelect defaultValue="lucy" style={{ width: "100%" }} options={[{ value: "lucy", label: "Lucy" }]} />
            </AntdForm.Item>
          </AntdCol>
          <AntdCol span={8}>
            <AntdForm.Item
              required
              label={"Term Type"}
              // validateStatus={touched.name && errors.name ? "error" : ""}
              // help={touched.name && errors.name ? translator(errors.name) : ""}
            >
              <AntdInput
                name="termType"
                placeholder="Regular"
                // value={values.name}
                onBlur={handleBlur}
                onChange={handleChange}
              />
            </AntdForm.Item>
          </AntdCol>
        </AntdRow>
      </AntdFlex>
    </AntdForm>
  );
};

export default ProgramStructureModalBody;
