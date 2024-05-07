export interface ItermDuration {
  key: string;
  academicPattern: string;
  term1StartDate: string;
  term1EndDate: string;
  term2StartDate: string;
  term2EndDate: string;
  term3StartDate: string;
  term3EndDate: string;
}

export interface ITermDurationEdit {
  term1StartDate: string;
  term1EndDate: string;
  term2StartDate: string;
  term2EndDate: string;
  term3StartDate: string;
  term3EndDate: string;
  applyToAll: boolean;
  academicYear: string;
  educationLevel: string;
  termType: string;
  academicPattern: string;
}
export interface ITermDurationEditModal {
  values: ITermDuration;
  setFieldValue: (field: string, value: string | string[] | number | undefined | boolean) => void;
  errors: {
    [key: string]: string | undefined; // Error messages for each field
  };
  touched: {
    [key: string]: boolean; // Boolean flags indicating whether each field has been touched
  };
}

export interface ITermDurationProps {
  formik: FormikProps<FormValues>;
  handleYearClick: (value: string) => void;
  handleChange: (value: string) => void;
  selectedTab: string;
  setSelectedTab: React.Dispatch<React.SetStateAction<string>>;
  isEditModalOpen: boolean;
  setEditModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
  toggleEditModal: () => void;
  handleFormSubmit: () => void;
}
