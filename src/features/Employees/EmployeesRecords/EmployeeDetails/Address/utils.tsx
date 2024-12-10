// Address utils file

import { IAddressFormPayload } from "./Address";
import { PERMANENT, PRESENT, USER_ORG } from "./constants";

// Payload transformation for address creation
export const transformAddressPayload = (formPayload: IAddressFormPayload, userOrgUid: string) => {
  return {
    addressable_type: USER_ORG,
    addressable_uid: userOrgUid || "",
    addresses: [
      {
        line1: formPayload.presentLine1,
        line2: formPayload.presentLine2,
        state: formPayload.presentState,
        country: formPayload.presentCountry,
        city: formPayload.presentDistrict,
        pincode: formPayload.presentPinCode,
        location_category: formPayload.presentLocationCategory,
        address_type: PRESENT,
      },
      {
        line1: formPayload.permanentLine1,
        line2: formPayload.permanentLine2,
        state: formPayload.permanentState,
        country: formPayload.permanentCountry,
        city: formPayload.permanentDistrict,
        pincode: formPayload.permanentPinCode,
        location_category: formPayload.permanentLocationCategory,
        address_type: PERMANENT,
      },
    ],
  };
};

export const transformEditAddressPayload = (
  formPayload: IAddressFormPayload,
  permanentAddressUid: string,
  presentAddressUid: string,
) => {
  return {
    addresses: [
      {
        uid: presentAddressUid,
        line1: formPayload.presentLine1,
        line2: formPayload.presentLine2,
        state: formPayload.presentState,
        country: formPayload.presentCountry,
        city: formPayload.presentDistrict,
        pincode: formPayload.presentPinCode,
        location_category: formPayload.presentLocationCategory,
        address_type: PRESENT,
      },
      {
        uid: permanentAddressUid,
        line1: formPayload.permanentLine1,
        line2: formPayload.permanentLine2,
        state: formPayload.permanentState,
        country: formPayload.permanentCountry,
        city: formPayload.permanentDistrict,
        pincode: formPayload.permanentPinCode,
        location_category: formPayload.permanentLocationCategory,
        address_type: PERMANENT,
      },
    ],
  };
};
