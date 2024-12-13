/* eslint-disable @typescript-eslint/no-explicit-any */

import { FormInstance } from "antd";

export interface IProgramStructure {
  uid?: string | undefined;
  name: string;
  duration: string;
  no_of_classes: string;
  academic_pattern: string;
  academic_exam_pattern: string;
  additional_internship_required: string | boolean;
  additional_internship_duration: string;
  apply_promotion_algo: string | boolean;
  internship_no_of_credits: string;
  ay_wise_placement_of_terms?: string;
  term_type?: ITermTypeData[];
  ae_pattern?: IClassDetailData[];
  class_details?: IClassDetailData[] | undefined;
}

export interface IProgramStructureItem {
  attributes: IProgramStructure;
}

export interface IClassDetail {
  class_duration?: string;
  class_name: string;
  final_exam_applicable?: string;
  final_exam_conduction?: string;
  key: number;
  no_of_academic_terms?: number;
  uid: number;
}

interface IEditableCell {
  title: { props: { value: string } };
  editable: boolean;
  dataIndex: string;
  record: Item;
  handleSave: (record: Item, finalExamConductionNA?: boolean) => void;
  selectOptions: any;
  academicAndExamPattern: string;
  academicPattern: string;
}

interface IEditableRow {
  index: number;
}

type IComponents = {
  body: {
    row: FunctionComponent<IEditableRow>;
    cell: FunctionComponent<IEditableCell>;
  };
};

type ICreateContext = FormInstance<any> | null;

//class detail table's data
interface IClassDetailData {
  key?: string | number | undefined;
  uid: string | number;
  class_name: string;
  class_name_label: string;
  class_duration?: string | number;
  no_of_academic_terms?: string | number;
  final_exam_applicable?: string;
  final_exam_conduction?: string;
}

interface ITermTypeData {
  term_item: string;
}

interface IClassColumns {
  title: string | ReactElement;
  dataIndex: string;
  key: string;
  editable?: boolean;
  width?: string;
}

interface IProgramColumns {
  title: string;
  dataIndex?: string | Array<string>;
  key: string;
  render?: any;
  fixed?: FixedType | undefined;
}

//-----------------------------------------------API Request and responses-----------------------------------

//create program structure
interface ICreateProgramStructureRequest {
  program_structure: IProgramStructure;
  academic_exam_pattern: IClassDetailData[] | undefined;
}
interface ICreateProgramStructureResponse {
  success: boolean;
  data: IProgramStructure;
  message: string;
}

//update program structure

interface IUpdateProgramStructureRequest {
  uid: string | undefined;
  params: {
    program_structure: IProgramStructure;
    academic_exam_pattern: IClassDetailData[] | undefined;
  };
}
interface IUpdatesProgramStructureResponse {
  success: boolean;
  data: IProgramStructure;
  message: string;
}

//delete program structure
interface IDeleteProgramStructureResponse {
  success: boolean;
  data: IProgramStructure;
  message: string;
}

//validate program name

interface IValidateProgramNameRequest {
  program_structure: {
    name: string;
  };
}
interface IValidateProgramNameResponse {
  success: boolean;
  data: string;
  message: string;
}

//Fetch program structure
interface IFetchProgramStructurRequest {
  uid: string | undefined;
}

interface IFetchProgramStructurResponse {
  success: boolean;
  data: { attributes: IProgramStructure };
  message: string;
}

//fetch program structure constant

interface IFetchProgramStructurConstantRequest {
  value: string[];
}

// AY wise placement Interface

interface ITermDetail {
  term_name: string;
  term_ay: number;
  terms?: string[][];
  uid: string;
}

interface IAyWisePlacement {
  ae_pattern_uid?: string | number;
  term_details: TermDetail[];
}

interface IAYProgramStructure {
  program_structure_uid?: string;
  ay_wise_placements?: IAyWisePlacement[];
}

interface IPlacementProps {
  handleOnSubmit: any;
  form: any;
  formName: string;
  placementData: IPlacementData[];
  onTermDataChange: any;
  name?: string;
  aePattern: number;
  selctedAction: string | null;
}

interface IPlacementData {
  ay_wise_placement?: ITermDetail[];
  key?: number;
  uid?: string;
  class_name: string;
  class_duration: number | string;
  no_of_academic_terms: number | string;
  count?: number;
}

interface AYWisePlacement {
  uid: string;
  term_name: string;
  term_ay: number;
}

interface ClassPattern {
  class_name: string;
  class_duration: number;
  no_of_academic_terms: number;
  ay_wise_placement: AYWisePlacement[];
}

interface ProgramAttributes {
  uid: string;
  name: string;
  ae_pattern: ClassPattern[];
}

interface ProgramData {
  id: string;
  type: string;
  attributes: ProgramAttributes;
}

interface IAYProgramStructureResponse {
  success: boolean;
  data: ProgramData;
}

interface IAcademicAttrivutes {
  uid: string;
  name: string;
  ae_pattern: [
    {
      class_name: string;
      class_duration: number;
      no_of_academic_terms: number;
      ay_wise_placement: [
        {
          uid: string;
          term_name: string;
          term_ay: number;
        },
        {
          uid: string;
          term_name: string;
          term_ay: number;
        },
      ];
    },
  ];
}

interface IFetchAcademicYearRequest {
  program_structure_uid: string | undefined;
}

interface IFetchAcademicYearResponse {
  success: boolean;
  data: { attributes: IAcademicAttrivutes };
  message: string;
}

//update program structure

interface IUpdateProgramStructureRequest {
  uid: string | undefined;
  params: {
    program_structure: IProgramStructure;
    academic_exam_pattern: IClassDetailData[];
  };
}
interface IUpdatesProgramStructureResponse {
  success: boolean;
  data: IProgramStructure;
  message: string;
}

//delete program structure
interface IDeleteProgramStructureResponse {
  success: boolean;
  data: IProgramStructure;
  message: string;
}

//validate program name

interface IValidateProgramNameRequest {
  program_structure: {
    name: string;
  };
}
interface IValidateProgramNameResponse {
  success: boolean;
  data: string;
  message: string;
}

//Fetch program structure
interface IFetchProgramStructurRequest {
  uid: string | undefined;
}

interface IFetchProgramStructurResponse {
  success: boolean;
  data: { attributes: IProgramStructure };
  message: string;
}

//fetch program structure constant

interface IFetchProgramStructurConstantRequest {
  value: string[];
}
