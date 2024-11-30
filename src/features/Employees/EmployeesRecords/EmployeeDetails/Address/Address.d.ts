export interface IEmployeeDetailsAddressComponent {
  toggleModalOpen: () => void;
  form: FormInstance;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  addressDetailsData?: IAddressItemResponse[];
  countryDataDropdownData?: IValueLabel[];
  permanentStatesDropdownData?: IValueLabel[];
  presentStatesDropdownData?: IValueLabel[];
  handleOnCreateSubmit: (values: IAddressFormPayload) => Promise<void>;
  handleOnEditSubmit: (values: IAddressFormPayload) => Promise<void>;
  handleOnCancelEdit: () => void;
  permanentAddressData?: IAddressItemResponse;
  presentAddressData?: IAddressItemResponse;
}

export interface IEmployeeAddressModalBody {
  toggleModalOpen: () => void;
  form: FormInstance;
  formName: string;
  isModalOpen: boolean;
  handleFormSubmit: (values: IAddressFormPayload) => void;
  countryDataDropdownData?: IValueLabel[];
  permanentStatesDropdownData?: IValueLabel[];
  presentStatesDropdownData?: IValueLabel[];
}

interface IAddress {
  uid?: string;
  line1: string;
  line2: string;
  state: string;
  country: string;
  city: string;
  pincode: string;
  location_category: string;
  address_type: string;
}

interface IAddressCreatePayload {
  addressable_type: string;
  addressable_uid: string;
  addresses: IAddress[];
}

interface IAddressAttributes {
  uid: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  address_type: string;
  location_category: string;
  addressable_type: string;
  addressable_id: string;
  created_at: string;
  updated_at: string;
}

// Interface for Individual Address Item
interface IAddressItemResponse {
  id: string;
  type: string;
  attributes: IAddressAttributes;
}

// Interface for Address API Response
interface IFetchAddressApiResponse {
  success: boolean;
  data: IAddressItemResponse[];
  message: string;
}

interface IValueLabel {
  value: string;
  label: string;
}

export interface ICreateAddressResponse {
  success: boolean;
  data: IAddressItemResponse;
  message: string;
}

export interface IAddressFormPayload {
  permanentLine1: string;
  permanentLine2: string;
  permanentDistrict: string;
  permanentPinCode: string;
  permanentLocationCategory: string;
  permanentCountry: string;
  permanentState: string;
  sameAsPermanent: boolean;
  presentLine1: string;
  presentLine2: string;
  presentDistrict: string;
  presentPinCode: string;
  presentLocationCategory: string;
  presentCountry: string;
  presentState: string;
}

export interface IAddressUpdatePayload {
  addresses: IAddress[];
}
