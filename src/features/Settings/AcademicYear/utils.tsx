import * as Yup from "yup";
import { EDIT } from "../constants";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import ActionPopoverContainer from "./containers/ActionPopoverContainer";
import { IAdminColumn } from "../Admins/admins";
import translator from "@/i18n/translator";
import { ColumnsType } from "antd/es/table";
import { IAcademicYearColumn } from "./academicYear";

// const academicDetails: IAcademicDetails[] = [
//   {
//     key: "diploma",
//     educationLevel: "Diploma",
//     startDate: "12/05/2021",
//     endDate: "12/05/2022",
//   },
//   {
//     key: "ug",
//     educationLevel: "UG",
//     startDate: "12/05/2021",
//     endDate: "12/05/2022",
//   },
//   {
//     key: "pg",
//     educationLevel: "PG",
//     startDate: "12/05/2021",
//     endDate: "12/05/2021",
//   },
// ];

export const programActionList = (): IAction[] => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "Edit Appointment Type",
  },
];

// export const academicYears: IAcademicYear[] = [
//   {
//     key: "2023-24",
//     academicYear: "2023-24",
//   },
//   {
//     key: "2022-23",
//     academicYear: "2022-23",
//   },
//   {
//     key: "2021-22",
//     academicYear: "2021-22",
//   },
//   {
//     key: "2020-21",
//     academicYear: "2020-21",
//   },
//   {
//     key: "2019-20",
//     academicYear: "2019-20",
//   },
// ];

// type HandleEditClick = (record: IAcademicDetails) => void;

// export const columns = (handleEditClick: HandleEditClick) => [
//   {
//     title: "Education Level",
//     dataIndex: "educationLevel",
//     key: "educationLevel",
//   },
//   {
//     title: "Academic Year Start Date",
//     dataIndex: "startDate",
//     key: "startDate",
//   },
//   {
//     title: "Academic Year End Date",
//     dataIndex: "endDate",
//     key: "endDate",
//   },
//   {
//     title: "Action",
//     key: "action",
//     render: (_: string, record: IAdminColumn) => <ActionPopoverContainer item={record} />,
//   },
// ];

export const validationSchemas = Yup.object().shape({
  startDate: Yup.date()
    .required("settings.academicYear.startDateRequired")
    .min(new Date(), "settings.academicYear.startDateMessage"),
  endDate: Yup.date()
    .required("settings.academicYear.endDate")
    .min(Yup.ref("startDate"), "settings.academicYear.endDateMessage"),
});

export const AcademicYearInitialValues = {
  // Define your initial form values here
  startDate: "",
  endDate: "",
  applyToAll: false,
};

export const subFacultyColumns = [
  {
    title: "Sr no",
    dataIndex: "srNo",
    key: "srNo",
  },
  {
    title: "Sub-Faculty of Study",
    dataIndex: "subFacultyOfStudy",
    key: "subFacultyOfStudy",
  },
];

export const response = {
  success: true,
  data: {
    added_academic_years: [
      {
        value: "2022-23",
        label: "2022-23",
      },
      {
        value: "2020-21",
        label: "2020-21",
      },
    ],
    unadded_academic_years: [
      {
        value: "2010-11",
        label: "2010-11",
      },
      {
        value: "2011-12",
        label: "2011-12",
      },
      {
        value: "2012-13",
        label: "2012-13",
      },
      {
        value: "2013-14",
        label: "2013-14",
      },
      {
        value: "2014-15",
        label: "2014-15",
      },
      {
        value: "2015-16",
        label: "2015-16",
      },
      {
        value: "2016-17",
        label: "2016-17",
      },
      {
        value: "2017-18",
        label: "2017-18",
      },
      {
        value: "2018-19",
        label: "2018-19",
      },
      {
        value: "2019-20",
        label: "2019-20",
      },
      {
        value: "2020-21",
        label: "2020-21",
      },
      {
        value: "2021-22",
        label: "2021-22",
      },
      {
        value: "2023-24",
        label: "2023-24",
      },
      {
        value: "2024-25",
        label: "2024-25",
      },
    ],
  },
  message: "Added and Unadded academic years retrieved successfully.",
};

export interface IAcademicYear {
  uid: string;
  edu_level: string;
  start_date: string;
  end_date: string;
}

export const accademicYearResponse = {
  success: true,
  data: [
    {
      id: "9",
      type: "org_academic_year",
      attributes: {
        uid: "a3b1ca79-26f0-4fd2-a7d2-61d804e2d48a",
        edu_level: "pg",
        start_date: "2022-09-01",
        end_date: "2023-06-30",
      },
    },
    {
      id: "8",
      type: "org_academic_year",
      attributes: {
        uid: "05ce7c96-4397-4265-80b9-4a037460f4dc",
        edu_level: "ug",
        start_date: "2022-11-11",
        end_date: "2023-11-11",
      },
    },
  ],
  message: "Organisation Academic year data retrieved successfully.",
};

export const academicDetails: IAcademicYear[] = accademicYearResponse.data.map((item) => ({
  uid: item.attributes.uid,
  edu_level: item.attributes.edu_level,
  start_date: item.attributes.start_date,
  end_date: item.attributes.end_date,
}));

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

export default academicDetails;
