/* eslint-disable no-useless-escape */

export const emailRegExp =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

export const phoneRegExp =
  /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

// character small and capital both, number and special symbol
export const passwordRegExp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[#@$!%*?&])[A-Za-z\d#@$!%*?&]+$/;

export const otpRegExp = /^\d$/;

//Allow only alphabets and white spaces
export const nameRegx = /^[A-Za-z0-9 ]+$/;

export const roleRegx = /^super_admin$/;

export const mobileRegExp = /^\d{10}$/;

export const pinRegExp = /^\d{6}$/;

export const clientIdExp = /^[a-zA-Z0-9]{0,10}$/;

// This regex allows user to enter 2 alphanumeric code
export const educationalUnitCodeRegex = /^[a-zA-Z0-9]{2}$/;

// This regex is for name which can contain space
export const bankNameRegx = /^[A-Za-z\s,\.]+$/;

// Only number validation
export const numberExp = /^[0-9]+$/;

export const ifscExp = /^[A-Z]{4}0[A-Z0-9]{6}$/;

// alphanumeric 2 char
export const departmentCodeRegex = /^[a-zA-Z0-9]{1,10}$/;

//alphanumeric up-to 4 characters.
export const bosCodeRegex = /^[a-zA-Z0-9]{1,4}$/;

// alphanumeric 2-4 char
export const programCodeRegex = /^[a-zA-Z0-9]{2,8}$/;

// campuses
export const campusCodeRegex = /^[a-zA-Z0-9]{2,4}$/;

export const alphaNumeric = /[^a-zA-Z0-9]/g;
export const TWO_DECIMAL_PLACES = /^\d+(\.\d{1,2})?$/;

export const ALPHANUMERIC_TWO_TO_SIX = /^[a-zA-Z0-9]{2,6}$/;

export const BOS_MINOR_CODE_PATTERN = /^[a-zA-Z0-9]{0,10}$/;

export const PIN_CODE_VALIDATION = /^[1-9]{1}[0-9]{2}\s{0,1}[0-9]{3}$/;
export const programStructureNameRegx = /^[ A-Za-z0-9_@./#&+-]*$/;
