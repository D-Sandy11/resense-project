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

export interface IInstituteCodeErrorResponse {
  status: number;
  data: {
    institute_program_code: string[];
  };
}

export interface IBluNodeCodeErrorResponse {
  status: number;
  data: {
    blunode_program_code: string[];
  };
}

export interface IBosProgramCodeErrorResponse {
  status: number;
  data: {
    bos_program_code: string[];
  };
}
