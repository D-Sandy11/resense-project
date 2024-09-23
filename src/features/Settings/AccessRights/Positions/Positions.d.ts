/* eslint-disable @typescript-eslint/no-explicit-any */
import { UniqueIdentifier } from "@dnd-kit/core";

export interface IPositionReorder {
  [key: string]: UniqueIdentifier;
  position: string;
  positionType: string;
  status: status;
}

// -------------Position Create/Put Request-----------------

export interface IPositionRequest {
  name: string;
  position_type: string;
}

export interface IPositionTypeRequest {
  position: IPositionRequest;
}

// -------------Position Create/Get/Put Response-----------------

interface IPositionAttributes {
  uid: string;
  name: string;
  position_type: string;
  status: string;
  is_academic_coordinator: boolean;
  is_seeded: boolean;
  org_uid: string;
  created_at: string;
  updated_at: string;
}

export interface IPositionData {
  id: string;
  type: string;
  attributes: PositionAttributes;
}

export interface IPositionResponse {
  success: boolean;
  data: PositionData;
  message: string;
}

// -------------Position List Response-----------------

interface ISelectListProps {
  value: string;
  label: string;
}

export interface IPositionListResponse {
  success: boolean;
  data: {
    position_list: ISelectListProps[];
  };
  message: string;
}

// -------------Position reorder Request-----------------

export interface IPosition {
  position: {
    uids: UniqueIdentifier[];
  };
}

// -------------Position Type Request-----------------

export interface IPositionTypesListResponse {
  success: boolean;
  data: {
    position_type: ISelectListProps[];
  };
  message: string;
}

// --------------------------------------------------------

export interface IPositionsModal {
  getAccessRightsData?: (value: any) => void;
  formik?: FormikProps<FormData>;
  selectedAction?: string | undefined;
  positionData?: PositionAttributes;
  accessRightsData: any;
}
export interface IPositionsModalComponent {
  getAccessRightsData: ((value) => void) | undefined;
  formik: FormikProps<FormData>;
  selectedAction: string | undefined;
  positionTypes: IPositionType[] | undefined;
  accessRightsData: any;
  positionData?: PositionAttributes;
}

interface IPositionType {
  value: string;
  label: string;
}

interface IPositionTypeData {
  position_type: IPositionType[];
}

interface IPositionTypeResponse {
  success: boolean;
  data: IPositionTypeData;
  message: string;
}

export interface IPositionsActionPopOverContainer {
  rowData: IPositionData;
}

// --------------------------------------------------------

type StatusType = "active" | "inactive";
type PositionType = "institute_level" | "department_level";

interface IPositionAttributes {
  name: string;
  position_type: PositionType;
  status: StatusType;
}

interface IPositionData {
  id: string;
  attributes: IPositionAttributes;
}

export interface IPositionColumnData {
  title: string;
  dataIndex: string[] | string;
  filters?: { text: string; value: string }[];
  onFilter?: (value: string, record: IPositionData) => boolean;
  key?: string;
  render?: (_: string, item: IPositionData) => JSX.Element;
}
