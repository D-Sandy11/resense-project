import { IAdminColumn } from "@/features/Settings/Admins/admins";

type IListingData = IAdminColumn;
type IItem = {
  attributes: IListingData;
};

//This function creates new array which will be used in table listing
export const modifyDataForListing = (listingData: Array<IItem>) =>
  listingData?.map((element: IItem) => element.attributes);
