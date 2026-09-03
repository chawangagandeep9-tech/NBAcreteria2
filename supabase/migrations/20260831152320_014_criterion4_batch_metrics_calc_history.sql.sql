-- NBA Criterion 4 - Batch metrics & calculation history
-- Stores per-batch/per-year inputs for NBA scoring formulas (4.1-4.6)

-- c4_batch_metrics: one row per (academic_year, batch_year) with enrolment/success data
CREATE TABLE IF NOT EXISTS c4_batch_metrics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academic_year varchar(20) NOT NULL,
  batch_year integer NOT NULL,
  sanctioned_seats integer DEFAULT 0,
  admitted_students integer DEFAULT 0,
  lateral_entry integer DEFAULT 0,
  graduated_without_backlog integer DEFAULT 0,
  graduated_within_duration integer DEFAULT 0,
  third_year_gpa_sum numeric(8,2) DEFAULT 0,
  third_year_students_appeared integer DEFAULT 0,
  third_year_students_successful integer DEFAULT 0,
  second_year_gpa_sum numeric(8,2) DEFAULT 0,
  second_year_students_appeared integer DEFAULT 0,
  second_year_students_successful integer DEFAULT 0,
  final_year_total integer DEFAULT 0,
  students_placed integer DEFAULT 0,
  students_higher_studies integer DEFAULT 0,
  students_entrepreneur integer DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(academic_year, batch_year)
);

ALTER TABLE c4_batch_metrics ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "c4_batch_metrics_select" ON c4_batch_metrics;
CREATE POLICY "c4_batch_metrics_select" ON c4_batch_metrics FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "c4_batch_metrics_insert" ON c4_batch_metrics;
CREATE POLICY "c4_batch_metrics_insert" ON c4_batch_metrics FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "c4_batch_metrics_update" ON c4_batch_metrics;
CREATE POLICY "c4_batch_metrics_update" ON c4_batch_metrics FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "c4_batch_metrics_delete" ON c4_batch_metrics;
CREATE POLICY "c4_batch_metrics_delete" ON c4_batch_metrics FOR DELETE TO anon, authenticated USING (true);

-- c4_calculation_history: audit trail of NBA score calculations
CREATE TABLE IF NOT EXISTS c4_calculation_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  criterion_key varchar(20) NOT NULL,
  total_earned numeric(6,2) NOT NULL,
  total_max numeric(6,2) NOT NULL DEFAULT 150,
  sub_scores jsonb NOT NULL,
  calculated_by varchar(255) DEFAULT 'System',
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE c4_calculation_history ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "c4_calc_history_select" ON c4_calculation_history;
CREATE POLICY "c4_calc_history_select" ON c4_calculation_history FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "c4_calc_history_insert" ON c4_calculation_history;
CREATE POLICY "c4_calc_history_insert" ON c4_calculation_history FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "c4_calc_history_delete" ON c4_calculation_history;
CREATE POLICY "c4_calc_history_delete" ON c4_calculation_history FOR DELETE TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_c4_calc_history_key ON c4_calculation_history(criterion_key);
CREATE INDEX IF NOT EXISTS idx_c4_calc_history_created ON c4_calculation_history(created_at);

-- c4_prof_activities: add sub-category columns for 4.6 scoring
ALTER TABLE c4_professional_activities
  ADD COLUMN IF NOT EXISTS sub_category varchar(50),
  ADD COLUMN IF NOT EXISTS scope varchar(50);

-- Update seed data with sub_categories
UPDATE c4_professional_activities SET sub_category = 'society' WHERE activity_type = 'society_chapter';
UPDATE c4_professional_activities SET sub_category = 'engineering_event' WHERE activity_type = 'technical_event';
UPDATE c4_professional_activities SET sub_category = 'magazine' WHERE activity_type = 'technical_magazine';
UPDATE c4_professional_activities SET sub_category = 'within_state' WHERE activity_type = 'inter_institution_competition' AND level IN ('College', 'State');
UPDATE c4_professional_activities SET sub_category = 'outside_state' WHERE activity_type = 'inter_institution_competition' AND level IN ('National', 'International');
UPDATE c4_professional_activities SET sub_category = 'prize' WHERE activity_type = 'award_prize';

-- Seed batch metrics for 3 batches
INSERT INTO c4_batch_metrics (academic_year, batch_year, sanctioned_seats, admitted_students, lateral_entry, graduated_without_backlog, graduated_within_duration, third_year_gpa_sum, third_year_students_appeared, third_year_students_successful, second_year_gpa_sum, second_year_students_appeared, second_year_students_successful, final_year_total, students_placed, students_higher_studies, students_entrepreneur)
VALUES
  ('2022-23', 2020, 120, 118, 2, 116, 114, 820.5, 118, 116, 810.2, 120, 118, 118, 110, 5, 3),
  ('2023-24', 2021, 120, 122, 3, 119, 117, 835.8, 122, 120, 825.0, 122, 120, 122, 112, 6, 2),
  ('2024-25', 2022, 120, 120, 1, 0, 0, 848.3, 120, 118, 830.5, 120, 119, 0, 0, 0, 0)
ON CONFLICT (academic_year, batch_year) DO NOTHING;
