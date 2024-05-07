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

export interface IbasicDetailsEditModal {
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  values: IbasicDetails;
  errors: FormikErrors<IbasicDetails>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
  touched: FormikTouched<IbasicDetails>;
}

export interface IbluNodeDetailsEditModal {
  contentTitle: string;
  values: IbluNodeDetails;
  errors: FormikErrors<IbluNodeDetails>;
  setFieldValue: (field: string, value: string | string[] | number | undefined) => void;
  touched: FormikTouched<IbluNodeDetails>;
  modalIdentifier: string;
}

export interface IbasicDetailsComponentProps {
  formik: FormikProps<FormValues>;
  isBasicDetailsModalOpen: boolean;
  toggleBasicDetailsModalOpen: () => void;
  handleFormSubmit: () => void;
}

export interface IbluNodeDetailsProps {
  isModalVisible: boolean;
  modalIdentifier: string;
  handleModalIdentifier: (value: string) => void;
  toggleModal: () => void;
  formik: FormikProps<FormValues>;
  handleFormSubmit: () => void;
}
