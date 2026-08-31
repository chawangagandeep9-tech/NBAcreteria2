-- NBA Criterion 4 - Professional Activities table for sub-criterion 4.6
-- Tracks professional societies, chapters, technical events, magazines,
-- inter-institution competitions, and prizes/awards.

CREATE TABLE IF NOT EXISTS c4_professional_activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_type varchar(50) NOT NULL,
  title text NOT NULL,
  description text,
  organization varchar(255),
  level varchar(50),
  event_date date,
  outcome varchar(50),
  student_count integer DEFAULT 0,
  prize_count integer DEFAULT 0,
  academic_year varchar(20),
  evidence_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE c4_professional_activities ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "c4_prof_activities_select" ON c4_professional_activities;
CREATE POLICY "c4_prof_activities_select" ON c4_professional_activities FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "c4_prof_activities_insert" ON c4_professional_activities;
CREATE POLICY "c4_prof_activities_insert" ON c4_professional_activities FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "c4_prof_activities_update" ON c4_professional_activities;
CREATE POLICY "c4_prof_activities_update" ON c4_professional_activities FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "c4_prof_activities_delete" ON c4_professional_activities;
CREATE POLICY "c4_prof_activities_delete" ON c4_professional_activities FOR DELETE TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_c4_prof_activities_type ON c4_professional_activities(activity_type);
CREATE INDEX IF NOT EXISTS idx_c4_prof_activities_year ON c4_professional_activities(academic_year);

-- Seed data
INSERT INTO c4_professional_activities (activity_type, title, description, organization, level, event_date, outcome, student_count, prize_count, academic_year)
VALUES
  ('society_chapter', 'IEEE Student Branch', 'Active IEEE student chapter with 120 members conducting technical talks and workshops', 'IEEE', 'International', '2024-09-01', 'active', 120, 0, '2024-25'),
  ('society_chapter', 'ACM Student Chapter', 'ACM chapter with coding competitions and guest lectures', 'ACM', 'International', '2024-08-15', 'active', 85, 0, '2024-25'),
  ('society_chapter', 'CSI Student Branch', 'Computer Society of India chapter activities', 'CSI', 'National', '2024-07-20', 'active', 95, 0, '2024-25'),
  ('technical_event', 'TechFest 2024 - National Level Project Competition', 'Annual technical fest with project exhibition and paper presentation', 'RV College of Engineering', 'National', '2024-04-10', 'completed', 350, 12, '2023-24'),
  ('technical_event', 'Hackathon RV 5.0', '36-hour inter-college hackathon', 'RV College of Engineering', 'State', '2024-02-20', 'completed', 200, 5, '2023-24'),
  ('technical_magazine', 'Tech Connect - Technical Magazine', 'Quarterly technical magazine with student articles', 'RV College of Engineering', 'College', '2024-06-01', 'published', 45, 0, '2023-24'),
  ('technical_magazine', 'Department Newsletter', 'Monthly newsletter covering department achievements', 'RV College of Engineering', 'College', '2024-05-15', 'published', 30, 0, '2023-24'),
  ('inter_institution_competition', 'Smart India Hackathon', 'National level hackathon organized by Government of India', 'Government of India', 'National', '2024-03-15', 'completed', 15, 3, '2023-24'),
  ('inter_institution_competition', 'ACM ICPC Regional', 'International collegiate programming contest', 'ACM', 'International', '2023-11-05', 'completed', 8, 2, '2023-24'),
  ('inter_institution_competition', 'Robocon 2024', 'National robotics competition', 'Doordarshan', 'National', '2024-04-05', 'completed', 12, 1, '2023-24'),
  ('award_prize', 'Best Student Project Award', 'Awarded at national level project competition', 'TechFest 2024', 'National', '2024-04-10', 'winner', 1, 1, '2023-24'),
  ('award_prize', 'Innovation in AI Award', 'Recognition for innovative AI solution at state level', 'Karnataka Innovation Council', 'State', '2024-02-28', 'winner', 1, 1, '2023-24')
ON CONFLICT DO NOTHING;
