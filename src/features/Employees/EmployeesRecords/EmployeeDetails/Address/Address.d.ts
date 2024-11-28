export interface IEmployeeDetailsAddressComponent {
  toggleModalOpen: () => void;
  form: FormInstance;
  isModalOpen: boolean;
  handleOnCancel: () => void;
  addressDetailsData?: IAddressItemResponse[];
  // handleFormSubmit: (values: any) => void;
  // initialValues?: any;
}

export interface IEmployeeAddressModalBody {
  toggleModalOpen: () => void;
  form: FormInstance;
  formName: string;
  isModalOpen: boolean;
  // handleFormSubmit: (values: any) => void;
  // initialValues?: any;
}

// export interface ICreateAddressesPayload {}

interface IAddress {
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
