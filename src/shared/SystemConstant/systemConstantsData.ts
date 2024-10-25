import { RootState } from "@/redux/store";
import { useAppSelector } from "@/redux/reduxHooks";

// Define the selector for systemConstantsData
export const useSystemConstantsData = () => {
  return useAppSelector((state: RootState) => state.systemConstants.systemConstantsData);
};
