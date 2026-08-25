/*
# NBA Criterion 4 - Students' Performance Module

## Purpose
Creates a complete, self-contained single-tenant schema for NBA Criterion 4
(Students' Performance). Covers: student management, academic performance,
student progression (placements, higher studies, entrepreneurship), student
achievements, mentoring & support, and evidence management.

All tables use the single-tenant pattern (no user_id, no auth.users FK) matching
the existing `faculty` table from migration 011. RLS policies allow anon +
authenticated full CRUD so the no-auth demo app can read and write.

## New Tables
1. c4_students - Master student/USN database
2. c4_academic_records - Semester-wise academic performance
3. c4_placements - Placement tracking
4. c4_higher_studies - Higher studies tracking
5. c4_entrepreneurship - Entrepreneurship tracking
6. c4_achievements - Student achievements (hackathons, awards, patents, papers)
7. c4_mentor_allocations - Mentor-mentee allocation
8. c4_mentoring_sessions - Mentoring session records
9. c4_remedial_interventions - Remedial/intervention tracking for weak students
10. c4_evidence - Evidence documents for Criterion 4

## Security
- RLS enabled on every table with 4 policies (SELECT/INSERT/UPDATE/DELETE)
  for anon + authenticated, USING(true)/WITH CHECK(true) - single-tenant no-auth.

## Seed Data
- 12 sample students across 3 batches (2020, 2021, 2022) and 3 departments
- Academic records for key students (semesters 1-5)
- Placement records for completed students
- Higher studies, entrepreneurship, achievements, mentoring, remedial, evidence
*/

-- 1. c4_students
CREATE TABLE IF NOT EXISTS c4_students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  usn varchar UNIQUE NOT NULL,
  name text NOT NULL,
  email text,
  phone text,
  gender varchar(10),
  department text NOT NULL,
  batch_year integer NOT NULL,
  current_semester integer NOT NULL,
  section varchar(10),
  category varchar(50),
  admission_number varchar(50),
  status text NOT NULL DEFAULT 'active',
  cgpa numeric(4,2),
  sgpa numeric(4,2),
  backlogs integer NOT NULL DEFAULT 0,
  attendance_percentage numeric(5,2),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE c4_students ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "c4_students_select" ON c4_students;
CREATE POLICY "c4_students_select" ON c4_students FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "c4_students_insert" ON c4_students;
CREATE POLICY "c4_students_insert" ON c4_students FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "c4_students_update" ON c4_students;
CREATE POLICY "c4_students_update" ON c4_students FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "c4_students_delete" ON c4_students;
CREATE POLICY "c4_students_delete" ON c4_students FOR DELETE TO anon, authenticated USING (true);
CREATE INDEX IF NOT EXISTS idx_c4_students_department ON c4_students(department);
CREATE INDEX IF NOT EXISTS idx_c4_students_batch ON c4_students(batch_year);
CREATE INDEX IF NOT EXISTS idx_c4_students_status ON c4_students(status);

-- 2. c4_academic_records
CREATE TABLE IF NOT EXISTS c4_academic_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES c4_students(id) ON DELETE CASCADE,
  semester integer NOT NULL,
  academic_year varchar(20),
  sgpa numeric(4,2),
  cgpa numeric(4,2),
  total_credits integer,
  earned_credits integer,
  backlogs integer DEFAULT 0,
  cleared_backlogs integer DEFAULT 0,
  result varchar(5),
  attendance_percentage numeric(5,2),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE c4_academic_records ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "c4_academic_records_select" ON c4_academic_records;
CREATE POLICY "c4_academic_records_select" ON c4_academic_records FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "c4_academic_records_insert" ON c4_academic_records;
CREATE POLICY "c4_academic_records_insert" ON c4_academic_records FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "c4_academic_records_update" ON c4_academic_records;
CREATE POLICY "c4_academic_records_update" ON c4_academic_records FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "c4_academic_records_delete" ON c4_academic_records;
CREATE POLICY "c4_academic_records_delete" ON c4_academic_records FOR DELETE TO anon, authenticated USING (true);
CREATE INDEX IF NOT EXISTS idx_c4_academic_student ON c4_academic_records(student_id);

-- 3. c4_placements
CREATE TABLE IF NOT EXISTS c4_placements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES c4_students(id) ON DELETE CASCADE,
  company_name text NOT NULL,
  company_type varchar(50),
  designation varchar(100),
  package_lpa numeric(8,2),
  placement_type varchar(50),
  offer_date date,
  status varchar(50) DEFAULT 'placed',
  academic_year varchar(20),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE c4_placements ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "c4_placements_select" ON c4_placements;
CREATE POLICY "c4_placements_select" ON c4_placements FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "c4_placements_insert" ON c4_placements;
CREATE POLICY "c4_placements_insert" ON c4_placements FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "c4_placements_update" ON c4_placements;
CREATE POLICY "c4_placements_update" ON c4_placements FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "c4_placements_delete" ON c4_placements;
CREATE POLICY "c4_placements_delete" ON c4_placements FOR DELETE TO anon, authenticated USING (true);
CREATE INDEX IF NOT EXISTS idx_c4_placements_student ON c4_placements(student_id);
CREATE INDEX IF NOT EXISTS idx_c4_placements_year ON c4_placements(academic_year);

-- 4. c4_higher_studies
CREATE TABLE IF NOT EXISTS c4_higher_studies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES c4_students(id) ON DELETE CASCADE,
  institution_name text NOT NULL,
  country varchar(100),
  program_name varchar(255),
  degree varchar(100),
  entrance_exam varchar(100),
  exam_score numeric(8,2),
  admission_date date,
  academic_year varchar(20),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE c4_higher_studies ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "c4_higher_studies_select" ON c4_higher_studies;
CREATE POLICY "c4_higher_studies_select" ON c4_higher_studies FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "c4_higher_studies_insert" ON c4_higher_studies;
CREATE POLICY "c4_higher_studies_insert" ON c4_higher_studies FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "c4_higher_studies_update" ON c4_higher_studies;
CREATE POLICY "c4_higher_studies_update" ON c4_higher_studies FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "c4_higher_studies_delete" ON c4_higher_studies;
CREATE POLICY "c4_higher_studies_delete" ON c4_higher_studies FOR DELETE TO anon, authenticated USING (true);
CREATE INDEX IF NOT EXISTS idx_c4_higher_studies_student ON c4_higher_studies(student_id);

-- 5. c4_entrepreneurship
CREATE TABLE IF NOT EXISTS c4_entrepreneurship (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES c4_students(id) ON DELETE CASCADE,
  venture_name text NOT NULL,
  description text,
  sector varchar(100),
  funding_amount numeric(12,2),
  funding_source varchar(100),
  start_date date,
  status varchar(50) DEFAULT 'ideation',
  academic_year varchar(20),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE c4_entrepreneurship ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "c4_entrepreneurship_select" ON c4_entrepreneurship;
CREATE POLICY "c4_entrepreneurship_select" ON c4_entrepreneurship FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "c4_entrepreneurship_insert" ON c4_entrepreneurship;
CREATE POLICY "c4_entrepreneurship_insert" ON c4_entrepreneurship FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "c4_entrepreneurship_update" ON c4_entrepreneurship;
CREATE POLICY "c4_entrepreneurship_update" ON c4_entrepreneurship FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "c4_entrepreneurship_delete" ON c4_entrepreneurship;
CREATE POLICY "c4_entrepreneurship_delete" ON c4_entrepreneurship FOR DELETE TO anon, authenticated USING (true);
CREATE INDEX IF NOT EXISTS idx_c4_entrepreneurship_student ON c4_entrepreneurship(student_id);

-- 6. c4_achievements
CREATE TABLE IF NOT EXISTS c4_achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES c4_students(id) ON DELETE CASCADE,
  achievement_type varchar(50) NOT NULL,
  title text NOT NULL,
  description text,
  organization varchar(255),
  level varchar(50),
  achievement_date date,
  outcome varchar(50),
  evidence_url text,
  academic_year varchar(20),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE c4_achievements ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "c4_achievements_select" ON c4_achievements;
CREATE POLICY "c4_achievements_select" ON c4_achievements FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "c4_achievements_insert" ON c4_achievements;
CREATE POLICY "c4_achievements_insert" ON c4_achievements FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "c4_achievements_update" ON c4_achievements;
CREATE POLICY "c4_achievements_update" ON c4_achievements FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "c4_achievements_delete" ON c4_achievements;
CREATE POLICY "c4_achievements_delete" ON c4_achievements FOR DELETE TO anon, authenticated USING (true);
CREATE INDEX IF NOT EXISTS idx_c4_achievements_student ON c4_achievements(student_id);
CREATE INDEX IF NOT EXISTS idx_c4_achievements_type ON c4_achievements(achievement_type);

-- 7. c4_mentor_allocations
CREATE TABLE IF NOT EXISTS c4_mentor_allocations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mentor_name text NOT NULL,
  mentor_email text,
  mentee_id uuid REFERENCES c4_students(id) ON DELETE CASCADE,
  academic_year varchar(20),
  allocated_date date,
  status varchar(20) DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE c4_mentor_allocations ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "c4_mentor_allocations_select" ON c4_mentor_allocations;
CREATE POLICY "c4_mentor_allocations_select" ON c4_mentor_allocations FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "c4_mentor_allocations_insert" ON c4_mentor_allocations;
CREATE POLICY "c4_mentor_allocations_insert" ON c4_mentor_allocations FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "c4_mentor_allocations_update" ON c4_mentor_allocations;
CREATE POLICY "c4_mentor_allocations_update" ON c4_mentor_allocations FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "c4_mentor_allocations_delete" ON c4_mentor_allocations;
CREATE POLICY "c4_mentor_allocations_delete" ON c4_mentor_allocations FOR DELETE TO anon, authenticated USING (true);
CREATE INDEX IF NOT EXISTS idx_c4_mentor_alloc_mentee ON c4_mentor_allocations(mentee_id);

-- 8. c4_mentoring_sessions
CREATE TABLE IF NOT EXISTS c4_mentoring_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  allocation_id uuid REFERENCES c4_mentor_allocations(id) ON DELETE CASCADE,
  session_date date NOT NULL,
  topic varchar(255),
  discussion_summary text,
  action_items text,
  student_feedback text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE c4_mentoring_sessions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "c4_mentoring_sessions_select" ON c4_mentoring_sessions;
CREATE POLICY "c4_mentoring_sessions_select" ON c4_mentoring_sessions FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "c4_mentoring_sessions_insert" ON c4_mentoring_sessions;
CREATE POLICY "c4_mentoring_sessions_insert" ON c4_mentoring_sessions FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "c4_mentoring_sessions_update" ON c4_mentoring_sessions;
CREATE POLICY "c4_mentoring_sessions_update" ON c4_mentoring_sessions FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "c4_mentoring_sessions_delete" ON c4_mentoring_sessions;
CREATE POLICY "c4_mentoring_sessions_delete" ON c4_mentoring_sessions FOR DELETE TO anon, authenticated USING (true);
CREATE INDEX IF NOT EXISTS idx_c4_mentoring_sessions_alloc ON c4_mentoring_sessions(allocation_id);

-- 9. c4_remedial_interventions
CREATE TABLE IF NOT EXISTS c4_remedial_interventions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES c4_students(id) ON DELETE CASCADE,
  intervention_type varchar(50) NOT NULL,
  subject varchar(255),
  reason text,
  start_date date,
  end_date date,
  outcome varchar(50),
  notes text,
  academic_year varchar(20),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE c4_remedial_interventions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "c4_remedial_interventions_select" ON c4_remedial_interventions;
CREATE POLICY "c4_remedial_interventions_select" ON c4_remedial_interventions FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "c4_remedial_interventions_insert" ON c4_remedial_interventions;
CREATE POLICY "c4_remedial_interventions_insert" ON c4_remedial_interventions FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "c4_remedial_interventions_update" ON c4_remedial_interventions;
CREATE POLICY "c4_remedial_interventions_update" ON c4_remedial_interventions FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "c4_remedial_interventions_delete" ON c4_remedial_interventions;
CREATE POLICY "c4_remedial_interventions_delete" ON c4_remedial_interventions FOR DELETE TO anon, authenticated USING (true);
CREATE INDEX IF NOT EXISTS idx_c4_remedial_student ON c4_remedial_interventions(student_id);

-- 10. c4_evidence
CREATE TABLE IF NOT EXISTS c4_evidence (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  evidence_type varchar(20),
  file_name varchar(255),
  file_url text,
  file_size bigint,
  criterion_section varchar(100),
  academic_year varchar(20),
  verification_status varchar(20) DEFAULT 'pending',
  verified_by varchar(255),
  verified_at timestamptz,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE c4_evidence ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "c4_evidence_select" ON c4_evidence;
CREATE POLICY "c4_evidence_select" ON c4_evidence FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "c4_evidence_insert" ON c4_evidence;
CREATE POLICY "c4_evidence_insert" ON c4_evidence FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "c4_evidence_update" ON c4_evidence;
CREATE POLICY "c4_evidence_update" ON c4_evidence FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "c4_evidence_delete" ON c4_evidence;
CREATE POLICY "c4_evidence_delete" ON c4_evidence FOR DELETE TO anon, authenticated USING (true);
CREATE INDEX IF NOT EXISTS idx_c4_evidence_status ON c4_evidence(verification_status);
CREATE INDEX IF NOT EXISTS idx_c4_evidence_section ON c4_evidence(criterion_section);

-- ============ SEED DATA ============
INSERT INTO c4_students (usn, name, email, phone, gender, department, batch_year, current_semester, section, category, admission_number, status, cgpa, sgpa, backlogs, attendance_percentage)
VALUES
  ('1RV22CS001', 'Arjun Sharma', 'arjun.s@rvce.edu.in', '9876543210', 'M', 'Computer Science', 2022, 6, 'A', 'General', 'CS2022001', 'active', 8.72, 8.90, 0, 92.50),
  ('1RV22CS002', 'Priya Nair', 'priya.n@rvce.edu.in', '9876543211', 'F', 'Computer Science', 2022, 6, 'A', 'OBC', 'CS2022002', 'active', 9.15, 9.30, 0, 95.00),
  ('1RV22CS003', 'Rohit Verma', 'rohit.v@rvce.edu.in', '9876543212', 'M', 'Computer Science', 2022, 6, 'B', 'General', 'CS2022003', 'active', 7.45, 7.60, 1, 78.30),
  ('1RV22CS004', 'Sneha Reddy', 'sneha.r@rvce.edu.in', '9876543213', 'F', 'Computer Science', 2022, 6, 'B', 'SC', 'CS2022004', 'active', 8.88, 9.05, 0, 94.20),
  ('1RV22CS005', 'Karthik Rao', 'karthik.r@rvce.edu.in', '9876543214', 'M', 'Computer Science', 2022, 6, 'A', 'General', 'CS2022005', 'active', 6.92, 7.10, 2, 71.00),
  ('1RV22EC001', 'Ananya Gupta', 'ananya.g@rvce.edu.in', '9876543215', 'F', 'Electronics', 2022, 6, 'A', 'General', 'EC2022001', 'active', 8.55, 8.70, 0, 90.00),
  ('1RV22EC002', 'Vikram Singh', 'vikram.s@rvce.edu.in', '9876543216', 'M', 'Electronics', 2022, 6, 'B', 'OBC', 'EC2022002', 'active', 7.80, 7.95, 1, 82.50),
  ('1RV22ME001', 'Deepak Kumar', 'deepak.k@rvce.edu.in', '9876543217', 'M', 'Mechanical', 2022, 6, 'A', 'General', 'ME2022001', 'active', 7.20, 7.40, 1, 76.00),
  ('1RV21CS001', 'Rahul Dravid', 'rahul.d@rvce.edu.in', '9876543218', 'M', 'Computer Science', 2021, 8, 'A', 'General', 'CS2021001', 'completed', 8.90, 9.10, 0, 96.00),
  ('1RV21CS002', 'Sara Khan', 'sara.k@rvce.edu.in', '9876543219', 'F', 'Computer Science', 2021, 8, 'B', 'General', 'CS2021002', 'completed', 9.25, 9.40, 0, 97.50),
  ('1RV20CS001', 'Aditya Joshi', 'aditya.j@rvce.edu.in', '9876543220', 'M', 'Computer Science', 2020, 8, 'A', 'General', 'CS2020001', 'completed', 8.65, 8.80, 0, 93.00),
  ('1RV20CS002', 'Meera Iyer', 'meera.i@rvce.edu.in', '9876543221', 'F', 'Computer Science', 2020, 8, 'B', 'OBC', 'CS2020002', 'completed', 9.05, 9.20, 0, 95.50)
ON CONFLICT (usn) DO NOTHING;

-- Academic records for key students
INSERT INTO c4_academic_records (student_id, semester, academic_year, sgpa, cgpa, total_credits, earned_credits, backlogs, result, attendance_percentage)
SELECT s.id, sem.semester, sem.ay, sem.sgpa, sem.cgpa, sem.tc, sem.ec, sem.bl, sem.res, sem.att
FROM c4_students s
CROSS JOIN LATERAL (
  VALUES
    (1, '2022-23', 8.20, 8.20, 26, 26, 0, 'P', 91.0),
    (2, '2022-23', 8.50, 8.35, 26, 26, 0, 'P', 90.5),
    (3, '2023-24', 8.80, 8.50, 26, 26, 0, 'P', 93.0),
    (4, '2023-24', 8.60, 8.53, 26, 24, 1, 'F', 85.0),
    (5, '2024-25', 8.90, 8.60, 26, 26, 0, 'P', 92.5)
) AS sem(semester, ay, sgpa, cgpa, tc, ec, bl, res, att)
WHERE s.usn = '1RV22CS001'
ON CONFLICT DO NOTHING;

INSERT INTO c4_academic_records (student_id, semester, academic_year, sgpa, cgpa, total_credits, earned_credits, backlogs, result, attendance_percentage)
SELECT s.id, sem.semester, sem.ay, sem.sgpa, sem.cgpa, sem.tc, sem.ec, sem.bl, sem.res, sem.att
FROM c4_students s
CROSS JOIN LATERAL (
  VALUES
    (1, '2022-23', 8.80, 8.80, 26, 26, 0, 'P', 94.0),
    (2, '2022-23', 9.00, 8.90, 26, 26, 0, 'P', 95.0),
    (3, '2023-24', 9.30, 9.03, 26, 26, 0, 'P', 96.0),
    (4, '2023-24', 9.20, 9.08, 26, 26, 0, 'P', 94.5),
    (5, '2024-25', 9.30, 9.12, 26, 26, 0, 'P', 95.5)
) AS sem(semester, ay, sgpa, cgpa, tc, ec, bl, res, att)
WHERE s.usn = '1RV22CS002'
ON CONFLICT DO NOTHING;

INSERT INTO c4_academic_records (student_id, semester, academic_year, sgpa, cgpa, total_credits, earned_credits, backlogs, result, attendance_percentage)
SELECT s.id, sem.semester, sem.ay, sem.sgpa, sem.cgpa, sem.tc, sem.ec, sem.bl, sem.res, sem.att
FROM c4_students s
CROSS JOIN LATERAL (
  VALUES
    (1, '2022-23', 7.20, 7.20, 26, 22, 1, 'F', 75.0),
    (2, '2022-23', 7.50, 7.35, 26, 24, 1, 'F', 78.0),
    (3, '2023-24', 7.80, 7.50, 26, 26, 0, 'P', 80.0),
    (4, '2023-24', 7.60, 7.53, 26, 24, 1, 'F', 76.0),
    (5, '2024-25', 7.60, 7.54, 26, 26, 0, 'P', 78.0)
) AS sem(semester, ay, sgpa, cgpa, tc, ec, bl, res, att)
WHERE s.usn = '1RV22CS003'
ON CONFLICT DO NOTHING;

INSERT INTO c4_academic_records (student_id, semester, academic_year, sgpa, cgpa, total_credits, earned_credits, backlogs, result, attendance_percentage)
SELECT s.id, sem.semester, sem.ay, sem.sgpa, sem.cgpa, sem.tc, sem.ec, sem.bl, sem.res, sem.att
FROM c4_students s
CROSS JOIN LATERAL (
  VALUES
    (1, '2022-23', 8.60, 8.60, 26, 26, 0, 'P', 93.0),
    (2, '2022-23', 8.90, 8.75, 26, 26, 0, 'P', 94.0),
    (3, '2023-24', 9.10, 8.87, 26, 26, 0, 'P', 95.0),
    (4, '2023-24', 9.00, 8.90, 26, 26, 0, 'P', 93.5),
    (5, '2024-25', 9.05, 8.93, 26, 26, 0, 'P', 94.5)
) AS sem(semester, ay, sgpa, cgpa, tc, ec, bl, res, att)
WHERE s.usn = '1RV22CS004'
ON CONFLICT DO NOTHING;

-- Placements for completed students
INSERT INTO c4_placements (student_id, company_name, company_type, designation, package_lpa, placement_type, offer_date, status, academic_year)
SELECT s.id, pl.company, pl.type, pl.desg, pl.pkg, pl.ptype, pl.od, pl.st, pl.ay
FROM c4_students s
CROSS JOIN LATERAL (
  VALUES
    ('Microsoft', 'MNC', 'Software Engineer', 18.0, 'On-Campus', '2023-12-15'::date, 'joined', '2023-24'),
    ('Amazon', 'MNC', 'SDE-1', 22.0, 'On-Campus', '2023-11-20'::date, 'joined', '2023-24')
) AS pl(company, type, desg, pkg, ptype, od, st, ay)
WHERE s.usn = '1RV21CS001'
ON CONFLICT DO NOTHING;

INSERT INTO c4_placements (student_id, company_name, company_type, designation, package_lpa, placement_type, offer_date, status, academic_year)
SELECT s.id, 'Google', 'MNC', 'Software Engineer', 25.0, 'On-Campus', '2023-12-10'::date, 'joined', '2023-24'
FROM c4_students s WHERE s.usn = '1RV21CS002'
ON CONFLICT DO NOTHING;

INSERT INTO c4_placements (student_id, company_name, company_type, designation, package_lpa, placement_type, offer_date, status, academic_year)
SELECT s.id, pl.company, pl.type, pl.desg, pl.pkg, pl.ptype, pl.od, pl.st, pl.ay
FROM c4_students s
CROSS JOIN LATERAL (
  VALUES
    ('Infosys', 'MNC', 'Systems Engineer', 6.5, 'On-Campus', '2022-08-15'::date, 'joined', '2022-23'),
    ('Wipro', 'MNC', 'Project Engineer', 7.2, 'On-Campus', '2022-09-10'::date, 'joined', '2022-23')
) AS pl(company, type, desg, pkg, ptype, od, st, ay)
WHERE s.usn = '1RV20CS001'
ON CONFLICT DO NOTHING;

INSERT INTO c4_placements (student_id, company_name, company_type, designation, package_lpa, placement_type, offer_date, status, academic_year)
SELECT s.id, 'TCS Digital', 'MNC', 'Software Developer', 8.5, 'On-Campus', '2022-08-20'::date, 'joined', '2022-23'
FROM c4_students s WHERE s.usn = '1RV20CS002'
ON CONFLICT DO NOTHING;

-- Higher studies
INSERT INTO c4_higher_studies (student_id, institution_name, country, program_name, degree, entrance_exam, exam_score, admission_date, academic_year)
SELECT s.id, 'Stanford University', 'USA', 'MS in Computer Science', 'MS', 'GRE', 328.0, '2023-08-15'::date, '2023-24'
FROM c4_students s WHERE s.usn = '1RV21CS002'
ON CONFLICT DO NOTHING;

INSERT INTO c4_higher_studies (student_id, institution_name, country, program_name, degree, entrance_exam, exam_score, admission_date, academic_year)
SELECT s.id, 'IIT Bombay', 'India', 'M.Tech in Computer Science', 'M.Tech', 'GATE', 95.8, '2023-07-20'::date, '2023-24'
FROM c4_students s WHERE s.usn = '1RV20CS002'
ON CONFLICT DO NOTHING;

-- Entrepreneurship
INSERT INTO c4_entrepreneurship (student_id, venture_name, description, sector, funding_amount, funding_source, start_date, status, academic_year)
SELECT s.id, 'TechSolutions AI', 'AI-powered campus placement platform', 'Technology', 500000.0, 'Angel Investor', '2023-06-01'::date, 'operational', '2023-24'
FROM c4_students s WHERE s.usn = '1RV20CS001'
ON CONFLICT DO NOTHING;

-- Achievements
INSERT INTO c4_achievements (student_id, achievement_type, title, description, organization, level, achievement_date, outcome, academic_year)
SELECT s.id, ach.atype, ach.title, ach.adesc, ach.aorg, ach.alvl, ach.adt, ach.aout, ach.aay
FROM c4_students s
CROSS JOIN LATERAL (
  VALUES
    ('hackathon', 'Smart India Hackathon Winner', 'Won national-level hackathon with AI waste management solution', 'Government of India', 'national', '2024-03-15'::date, 'winner', '2023-24'),
    ('certification', 'AWS Certified Solutions Architect', 'Cloud architecture certification', 'Amazon Web Services', 'international', '2024-01-10'::date, 'certified', '2023-24'),
    ('competition', 'ACM ICPC Regional Finalist', 'Reached regional finals of competitive programming contest', 'ACM', 'national', '2023-11-05'::date, 'runner-up', '2023-24')
) AS ach(atype, title, adesc, aorg, alvl, adt, aout, aay)
WHERE s.usn = '1RV22CS002'
ON CONFLICT DO NOTHING;

INSERT INTO c4_achievements (student_id, achievement_type, title, description, organization, level, achievement_date, outcome, academic_year)
SELECT s.id, 'research_paper', 'Deep Learning Approach for Crop Disease Detection', 'Published in IEEE International Conference', 'IEEE', 'international', '2024-04-20'::date, 'published', '2023-24'
FROM c4_students s WHERE s.usn = '1RV22CS004'
ON CONFLICT DO NOTHING;

INSERT INTO c4_achievements (student_id, achievement_type, title, description, organization, level, achievement_date, outcome, academic_year)
SELECT s.id, 'patent', 'IoT-Based Smart Parking System', 'Patent filed for innovative parking solution', 'Indian Patent Office', 'national', '2024-02-14'::date, 'published', '2023-24'
FROM c4_students s WHERE s.usn = '1RV21CS001'
ON CONFLICT DO NOTHING;

INSERT INTO c4_achievements (student_id, achievement_type, title, description, organization, level, achievement_date, outcome, academic_year)
SELECT s.id, 'award', 'Best Student Award', 'Awarded for academic excellence and leadership', 'RV College of Engineering', 'college', '2024-05-01'::date, 'winner', '2023-24'
FROM c4_students s WHERE s.usn = '1RV22CS001'
ON CONFLICT DO NOTHING;

-- Mentor allocations
INSERT INTO c4_mentor_allocations (mentor_name, mentor_email, mentee_id, academic_year, allocated_date, status)
SELECT 'Dr. Rajesh Kumar', 'rajesh.k@rvce.edu.in', s.id, '2024-25', '2024-08-01'::date, 'active'
FROM c4_students s WHERE s.usn IN ('1RV22CS001', '1RV22CS002', '1RV22CS005')
ON CONFLICT DO NOTHING;

INSERT INTO c4_mentor_allocations (mentor_name, mentor_email, mentee_id, academic_year, allocated_date, status)
SELECT 'Dr. Anitha Rao', 'anitha.r@rvce.edu.in', s.id, '2024-25', '2024-08-01'::date, 'active'
FROM c4_students s WHERE s.usn IN ('1RV22CS003', '1RV22CS004')
ON CONFLICT DO NOTHING;

-- Remedial interventions
INSERT INTO c4_remedial_interventions (student_id, intervention_type, subject, reason, start_date, outcome, academic_year, notes)
SELECT s.id, 'remedial_class', 'Data Structures', 'Low internal assessment scores', '2024-09-15'::date, 'improved', '2024-25', 'Attended extra remedial classes, improved from 45% to 68%'
FROM c4_students s WHERE s.usn = '1RV22CS003'
ON CONFLICT DO NOTHING;

INSERT INTO c4_remedial_interventions (student_id, intervention_type, subject, reason, start_date, outcome, academic_year, notes)
SELECT s.id, 'counseling', 'Academic Performance', 'Multiple backlogs and low attendance', '2024-09-10'::date, 'ongoing', '2024-25', 'Weekly counseling sessions with mentor'
FROM c4_students s WHERE s.usn = '1RV22CS005'
ON CONFLICT DO NOTHING;

-- Evidence
INSERT INTO c4_evidence (title, description, evidence_type, file_name, criterion_section, academic_year, verification_status)
VALUES
  ('Placement Records 2023-24', 'Consolidated placement data for all departments', 'Excel', 'placement_2023_24.xlsx', '4.3 Placement', '2023-24', 'verified'),
  ('Academic Results Semester 5', 'SGPA/CGPA records for all batches', 'PDF', 'results_sem5_2024.pdf', '4.2 Academic Performance', '2024-25', 'verified'),
  ('Student Achievement Certificates', 'Hackathon and competition certificates', 'PDF', 'achievements_2024.pdf', '4.4 Achievements', '2023-24', 'pending'),
  ('Mentoring Session Reports', 'Quarterly mentoring reports from all mentors', 'Word', 'mentoring_q1_2024.docx', '4.5 Mentoring', '2024-25', 'pending'),
  ('Higher Studies Admission Proof', 'Admission letters from foreign universities', 'PDF', 'higher_studies_2024.pdf', '4.3 Higher Studies', '2023-24', 'verified')
ON CONFLICT DO NOTHING;
