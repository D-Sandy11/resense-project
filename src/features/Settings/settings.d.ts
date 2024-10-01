export interface IAcademicYear {
  key: string;
  academicYear: string;
}

export interface IsubFacultyData {
  srNo: string;
  subFacultyOfStudy: string;
}

export interface ISelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface IErrorResponse {
  status: number;
  data: {
    base: string[];
  };
}

export interface IProgramNameErrorResponse {
  status: number;
  data: {
    name: string[];
  };
}
