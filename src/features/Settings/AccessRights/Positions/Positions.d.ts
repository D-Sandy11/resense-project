import { UniqueIdentifier } from "@dnd-kit/core";

export interface IPositionReorder {
  [key: string]: UniqueIdentifier;
  position: string;
  positionType: string;
  status: status;
}
