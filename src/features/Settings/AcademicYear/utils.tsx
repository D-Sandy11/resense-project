import * as Yup from "yup";
import { EDIT } from "../constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import ActionPopoverContainer from "./containers/ActionPopoverContainer";
import { IAdminColumn } from "../Admins/admins";
import translator from "@/i18n/translator";
import { ColumnsType } from "antd/es/table";
import { IAcademicYearColumn } from "./academicYear";

export const programActionList = (): IAction[] => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "Edit Appointment Type",
  },
];

export const validationSchemas = Yup.object().shape({
  //academicYear: Yup.date().required("settings.academicYear.startDateRequired"),
  // .min(new Date(), "settings.academicYear.startDateMessage"),
  // endDate: Yup.date()
  //   .required("settings.academicYear.endDate")
  //   .min(Yup.ref("startDate"), "settings.academicYear.endDateMessage"),
});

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

// export const academicDetails: IAcademicYear[] = accademicYearResponse.data.map((item) => ({
//   uid: item.attributes.uid,
//   edu_level: item.attributes.edu_level,
//   start_date: item.attributes.start_date,
//   end_date: item.attributes.end_date,
// }));

export const columns = (): ColumnsType<IAcademicYearColumn> => [
  {
    title: "Education Level",
    dataIndex: "edu_level",
    key: "edu_level",
  },
  {
    title: "Start Date",
    dataIndex: "start_date",
    key: "start_date",
  },
  {
    title: "End Date",
    dataIndex: "end_date",
    key: "end_date",
  },
  {
    title: translator("settings.academicYear.action"),
    key: "action",
    render: (_: string, record: IAdminColumn) => <ActionPopoverContainer item={record} />,
  },
];

export const initialValues = {
  selectStartDate: [],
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

// export const editInitialValues = {
//   startDate: "",
//   endDate: "",
//   applyToAll: false,
// };

// export const editValidationSchema = Yup.object().shape({
//   startDate: Yup.date().nullable().required("settings.academicYear.startDateRequired"),
//   endDate: Yup.date()
//     .nullable()
//     .required("settings.academicYear.endDate")
//     .min(Yup.ref("startDate"), "settings.academicYear.endDateMessage"),
//   applyToAll: Yup.boolean(),
// });

export const validationSchema = Yup.object().shape({
  selectStartDate: Yup.array().nullable().required("settings.academicYear.selectStartDateRequired"),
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

// export default academicDetails;
