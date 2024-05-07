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

export interface AcademicProps {
  handleButtonClick: () => void;
  handleYearClick: (id: string) => void;
  handleEditClick: () => void;
  isModalVisible: boolean;
  isEditModalVisible: boolean;
  formik: FormikProps<FormValues>; // Adjust FormikProps with your form values type
}

export interface IEditAcademicYear {
  startDate: Date;
  endDate: Date;
}

export interface IAcademicYearEditFormProps {
  formik: FormikProps<FormData>;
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
