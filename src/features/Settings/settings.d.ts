export interface IAcademicDetails {
  key: string;
  educationLevel: string;
  startDate: string;
  endDate: string;
}

export interface IAcademicYear {
  key: string;
  academicYear: string;
}

export interface IsubFacultyData {
  srNo: string;
  subFacultyOfStudy: string;
}
export interface IbluNodeDetails {
  orgId: string;
  startingYear: string;
  eduLevelOffer1: string;
  activeFrom: string;
  eduLevelOffer2: string;
  activeFrom2: string;
  appAffiliationType1: string;
  appAffiliationType2: string;
  appAffiliationType3: string;
  subFacultyData: IsubFacultyData[];
}

export interface IuniAndInstDetailsProps {
  handleOnEditBasicDetails: () => void;
}

export interface AcademicProps {
  handleButtonClick: () => void;
  handleYearClick: (id: string) => void;
  handleEditClick: () => void;
  isModalVisible: boolean;
  isEditModalVisible: boolean;
  formik: FormikProps<FormValues>; // Adjust FormikProps with your form values type
}

export interface IbasicDetails {
  uniInstName: string;
  displayName: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  pincode: string;
  state: string;
  country: string;
  emailId: string;
  contactNumber: string;
}

export interface IEditAcademicYear {
  startDate: Date;
  endDate: Date;
}

export interface IAcademicYearEditFormProps {
  formik: FormikProps<FormData>;
}

export interface IbasicDetailsEditModal {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  values: IbasicDetails;
  errors: FormikErrors<IbasicDetails>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
  touched: FormikTouched<IbasicDetails>;
}

// Update the interface for the props expected by AddAcademicYearEditModel
export interface IAddAcademicYearEditModelProps {
  setFieldValue: (
    field: string,
    value: string | string[] | number | boolean | Date | undefined,
    shouldValidate?: boolean | undefined,
  ) => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  values: typeof AcademicYearInitialValues; // Assuming AcademicYearInitialValues is a constant
  errors: FormikErrors<typeof AcademicYearInitialValues>;
  touched: FormikTouched<typeof AcademicYearInitialValues>;
}

// export interface IEditAcademicYearForm {
//   handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
//   values: IEditAcademicYear;
//   errors: FormikErrors<IEditAcademicYear>;
//   setFieldValue: (field: Date, value: Date) => void;
//   touched: FormikTouched<IEditAcademicYear>;
// }
export interface IbluNodeDetailsEditModal {
  contentTitle: string;
  values: IbluNodeDetails;
  errors: FormikErrors<IbluNodeDetails>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
  touched: FormikTouched<IbluNodeDetails>;
  modalIdentifier: string;
}
// Update the interface for the props expected by AddAcademicYearEditModel
export interface IAddAcademicYearEditModelProps {
  setFieldValue: (
    field: string,
    value: string | string[] | number | boolean | Date | undefined,
    shouldValidate?: boolean | undefined,
  ) => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  values: typeof AcademicYearInitialValues; // Assuming AcademicYearInitialValues is a constant
  errors: FormikErrors<typeof AcademicYearInitialValues>;
  touched: FormikTouched<typeof AcademicYearInitialValues>;
}

// export interface IEditAcademicYearForm {
//   handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
//   values: IEditAcademicYear;
//   errors: FormikErrors<IEditAcademicYear>;
//   setFieldValue: (field: Date, value: Date) => void;
//   touched: FormikTouched<IEditAcademicYear>;
// }
