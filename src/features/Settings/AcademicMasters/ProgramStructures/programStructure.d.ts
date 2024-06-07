export interface IProgramStructure {
  faculty: string;
  program_duration: string;
  no_of_classes: number;
  academic_pattern: string;
  academic_exam_pattern: string;
  additional_mandatory_internship: string;
  promotional_algorithm: string;
  term_types: string;
}

export interface IProgramStructureItem {
  attributes: IProgramStructure;
}
