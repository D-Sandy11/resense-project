import * as Yup from "yup";

import { ColumnsType } from "antd/es/table";

import ActionPopoverContainer from "@/features/Settings/AcademicYear/containers/ActionPopoverContainer";

import { EDIT } from "@/features/Settings/constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";

import translator from "@/i18n/translator";

import { IAcademicYearColumn } from "@/features/Settings/AcademicYear/academicYear";
import { AntdTag } from "@/core/AntdWrappers";
import { convertToStandardFormat } from "@/utils/helpers/dateConverterHelper";

export const programActionList = (): IAction[] => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: translator("settings.academicYear.editAcademicYear"),
  },
];

export const AcademicYearInitialValues = {
  startDate: "",
  endDate: "",
  applyToAll: false,
};

export interface IAcademicYear {
  uid: string;
  edu_level: string;
  start_date: string;
  end_date: string;
}

export const columns = (): ColumnsType<IAcademicYearColumn> => [
  {
    title: translator("settings.academicYear.educationLevel"),
    dataIndex: "edu_level",
    key: "edu_level",
    render: (item: string[]) => <AntdTag>{item}</AntdTag>,
  },
  {
    title: translator("settings.academicYear.startDateCol"),
    dataIndex: "start_date",
    key: "start_date",
    render: (item: string) => convertToStandardFormat(item),
  },
  {
    title: translator("settings.academicYear.endDateCol"),
    dataIndex: "end_date",
    key: "end_date",
    render: (item: string) => convertToStandardFormat(item),
  },
  {
    title: translator("settings.academicYear.action"),
    key: "action",
    render: (_: string, record: IAcademicYearColumn) => <ActionPopoverContainer item={record} />,
  },
];

export const initialValues = {
  academicYear: "",
  diplomaStartDate: "",
  diplomaEndDate: "",
  ugStartDate: "",
  ugEndDate: "",
  pgStartDate: "",
  pgEndDate: "",
};

// Initial Values
export const editInitialValues = {
  startDate: null,
  endDate: null,
  applyToAll: false,
};

// Validation Schema
export const editValidationSchema = Yup.object().shape({
  startDate: Yup.date().nullable().required("settings.academicYear.startDateRequired"),
  endDate: Yup.date()
    .nullable()
    .required("settings.academicYear.endDateRequired")
    .min(Yup.ref("startDate"), "settings.academicYear.endDateMessage"),
  applyToAll: Yup.boolean(),
});

export const validationSchema = Yup.object().shape({
  academicYear: Yup.date().nullable().required("settings.academicYear.selectStartDateRequired"),
  diplomaStartDate: Yup.date().nullable().required("settings.academicYear.diplomaStartDateRequired"),
  diplomaEndDate: Yup.date()
    .nullable()
    .required("settings.academicYear.diplomaEndDateRequired")
    .min(Yup.ref("diplomaStartDate"), "settings.academicYear.diplomaEndDateValidation"),
  ugStartDate: Yup.date().nullable().required("settings.academicYear.ugStartDateRequired"),
  ugEndDate: Yup.date()
    .nullable()
    .required("settings.academicYear.ugEndDateRequired")
    .min(Yup.ref("ugStartDate"), "settings.academicYear.ugEndDateValidation"),
  pgStartDate: Yup.date().nullable().required("settings.academicYear.pgStartDateRequired"),
  pgEndDate: Yup.date()
    .nullable()
    .required("settings.academicYear.pgEndDateRequired")
    .min(Yup.ref("pgStartDate"), "settings.academicYear.pgEndDateValidation"),
});

export const generateValidationSchema = (fields: string[]) => {
  const shape: { [key: string]: Yup.DateSchema<Date | null> } = {
    academicYear: Yup.date().nullable().required("settings.academicYear.selectStartDateRequired"),
  };

  fields.forEach((field: string) => {
    const startField = `${field}StartDate`;
    const endField = `${field}EndDate`;

    shape[startField] = Yup.date().nullable().required(`settings.academicYear.${field.toLowerCase()}StartDateRequired`);
    shape[endField] = Yup.date()
      .nullable()
      .required(`settings.academicYear.${field.toLowerCase()}EndDateRequired`)
      .min(Yup.ref(startField), `settings.academicYear.${field.toLowerCase()}EndDateValidation`);
  });

  return Yup.object().shape(shape);
};

export const editAcademicYearInitialVal = {
  academicType: "",
  academicYear: "",
  startDate: null,
  endDate: null,
  applyToAll: false,
};
