
export type Status = 'PASS' | 'WARN' | 'FAIL';

export interface ExtractedFields {
  standard: string | null;
  voltage: string | null;
  conductor_material: string | null;
  conductor_class: string | null;
  cable_size_mm2: number | null;
  insulation_material: string | null;
  insulation_thickness_mm: number | null;
}

export interface ValidationResult {
  field: string;
  provided: string | null;
  expected: string | null;
  status: Status;
  explanation: string;
}

export interface ValidationResponse {
  extracted_fields: ExtractedFields;
  validation_results: ValidationResult[];
  summary: string;
  confidence_score: number;
}

export interface ValidationState {
  loading: boolean;
  error: string | null;
  result: ValidationResponse | null;
}
