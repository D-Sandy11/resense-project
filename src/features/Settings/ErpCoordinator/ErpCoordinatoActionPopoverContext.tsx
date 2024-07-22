import { createContext } from "react";

// Define the shape of the context state
interface IErpCoordinatoActionPopoverContext {
  confirmDelete: boolean;
  toggleConfirmDelete: () => void;
}

// Create the context with a default value
const defaultContextValue: IErpCoordinatoActionPopoverContext = {
  confirmDelete: false,
  toggleConfirmDelete: () => {},
};

export const ErpCoordinatoActionPopoverContext = createContext<IErpCoordinatoActionPopoverContext>(defaultContextValue);
