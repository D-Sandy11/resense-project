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

interface IPositionData {
  id: string;
  type: string;
  attributes: PositionAttributes;
}

export interface IPositionResponse {
  success: boolean;
  data: PositionData[];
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
    uids: string[];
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
