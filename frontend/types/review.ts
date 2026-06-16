// frontend/src/types/review.ts

export interface BugIssue {
  message: string;
  line: number;
  suggestion: string;
}

export interface SecurityIssue {
  title: string;
  severity: "critical" | "high" | "medium";
  description: string;
  cve?: string;
}

export interface PerfIssue {
  impact: string;
  metric: string;
  suggestion: string;
}

export interface PracticeIssue {
  rule: string;
  pattern: string;
  remediation: string;
}

export interface StyleIssue {
  errorType: string;
  line: number;
  details: string;
}

export interface Citation {
  title: string;
  source: string;
  excerpt: string;
  relevance_score: number;  // ← ye change karo relevanceScore se
}

export interface ReviewIssue {
  line_number: number | null;
  severity: "critical" | "high" | "medium" | "low";
  category: "bug" | "security" | "performance" | "style";
  message: string;
  suggestion: string;
  fixed_code?: string;
  citation?: Citation;
}

export interface ReviewReport {
  id?: string;
  quality_score: number;
  letter_grade: string;
  summary?: string;
  issues?: ReviewIssue[];
  bugs: BugIssue[];
  vulnerabilities: SecurityIssue[];
  metrics: PerfIssue[];
  practices: PracticeIssue[];
  styles: StyleIssue[];
  citations: Citation[];
  original_code: string;
  refactored_code: string;
  formatted_code?: string;
  token_usage?: number;
  cache_hit?: boolean;        
  timestamp?: string;
}
