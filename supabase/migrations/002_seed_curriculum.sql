-- ─────────────────────────────────────────────────────────────────────────────
-- Schlora V2 — Curriculum Seed Data
-- Run AFTER 001_initial_schema.sql
-- ─────────────────────────────────────────────────────────────────────────────

-- ── Boards ────────────────────────────────────────────────────

insert into public.boards (id, name) values
  ('b1000000-0000-0000-0000-000000000001', 'CBSE'),
  ('b1000000-0000-0000-0000-000000000002', 'ICSE'),
  ('b1000000-0000-0000-0000-000000000003', 'IB'),
  ('b1000000-0000-0000-0000-000000000004', 'IGCSE'),
  ('b1000000-0000-0000-0000-000000000005', 'State Board')
on conflict do nothing;

-- ── CBSE Subjects (Grade 6–10) ────────────────────────────────

insert into public.subjects (id, board_id, grade, name) values
  -- Grade 6
  ('s601', 'b1000000-0000-0000-0000-000000000001', 6, 'Mathematics'),
  ('s602', 'b1000000-0000-0000-0000-000000000001', 6, 'Science'),
  ('s603', 'b1000000-0000-0000-0000-000000000001', 6, 'Social Science'),
  ('s604', 'b1000000-0000-0000-0000-000000000001', 6, 'English'),
  ('s605', 'b1000000-0000-0000-0000-000000000001', 6, 'Hindi'),
  -- Grade 7
  ('s701', 'b1000000-0000-0000-0000-000000000001', 7, 'Mathematics'),
  ('s702', 'b1000000-0000-0000-0000-000000000001', 7, 'Science'),
  ('s703', 'b1000000-0000-0000-0000-000000000001', 7, 'Social Science'),
  ('s704', 'b1000000-0000-0000-0000-000000000001', 7, 'English'),
  ('s705', 'b1000000-0000-0000-0000-000000000001', 7, 'Hindi'),
  -- Grade 8
  ('s801', 'b1000000-0000-0000-0000-000000000001', 8, 'Mathematics'),
  ('s802', 'b1000000-0000-0000-0000-000000000001', 8, 'Science'),
  ('s803', 'b1000000-0000-0000-0000-000000000001', 8, 'Social Science'),
  ('s804', 'b1000000-0000-0000-0000-000000000001', 8, 'English'),
  ('s805', 'b1000000-0000-0000-0000-000000000001', 8, 'Hindi'),
  -- Grade 9
  ('s901', 'b1000000-0000-0000-0000-000000000001', 9, 'Mathematics'),
  ('s902', 'b1000000-0000-0000-0000-000000000001', 9, 'Science'),
  ('s903', 'b1000000-0000-0000-0000-000000000001', 9, 'Social Science'),
  ('s904', 'b1000000-0000-0000-0000-000000000001', 9, 'English'),
  ('s905', 'b1000000-0000-0000-0000-000000000001', 9, 'Hindi'),
  -- Grade 10
  ('s1001', 'b1000000-0000-0000-0000-000000000001', 10, 'Mathematics'),
  ('s1002', 'b1000000-0000-0000-0000-000000000001', 10, 'Science'),
  ('s1003', 'b1000000-0000-0000-0000-000000000001', 10, 'Social Science'),
  ('s1004', 'b1000000-0000-0000-0000-000000000001', 10, 'English'),
  ('s1005', 'b1000000-0000-0000-0000-000000000001', 10, 'Hindi')
on conflict do nothing;

-- ── CBSE Grade 9 Chapters ─────────────────────────────────────

-- Mathematics Grade 9
insert into public.chapters (id, subject_id, name, "order") values
  ('c9m01', 's901', 'Number Systems',              1),
  ('c9m02', 's901', 'Polynomials',                 2),
  ('c9m03', 's901', 'Coordinate Geometry',         3),
  ('c9m04', 's901', 'Linear Equations in Two Variables', 4),
  ('c9m05', 's901', 'Introduction to Euclid''s Geometry', 5),
  ('c9m06', 's901', 'Lines and Angles',            6),
  ('c9m07', 's901', 'Triangles',                   7),
  ('c9m08', 's901', 'Quadrilaterals',              8),
  ('c9m09', 's901', 'Circles',                     9),
  ('c9m10', 's901', 'Heron''s Formula',            10),
  ('c9m11', 's901', 'Surface Areas and Volumes',   11),
  ('c9m12', 's901', 'Statistics',                  12),
  ('c9m13', 's901', 'Probability',                 13)
on conflict do nothing;

-- Science Grade 9
insert into public.chapters (id, subject_id, name, "order") values
  ('c9s01', 's902', 'Matter in Our Surroundings',             1),
  ('c9s02', 's902', 'Is Matter Around Us Pure?',              2),
  ('c9s03', 's902', 'Atoms and Molecules',                    3),
  ('c9s04', 's902', 'Structure of the Atom',                  4),
  ('c9s05', 's902', 'The Fundamental Unit of Life',           5),
  ('c9s06', 's902', 'Tissues',                                6),
  ('c9s07', 's902', 'Motion',                                 7),
  ('c9s08', 's902', 'Force and Laws of Motion',               8),
  ('c9s09', 's902', 'Gravitation',                            9),
  ('c9s10', 's902', 'Work and Energy',                        10),
  ('c9s11', 's902', 'Sound',                                  11),
  ('c9s12', 's902', 'Natural Resources',                      12)
on conflict do nothing;

-- ── CBSE Grade 9 Topics (Mathematics) ────────────────────────

insert into public.topics (chapter_id, name, "order") values
  -- Number Systems
  ('c9m01', 'Rational Numbers and their decimal expansions', 1),
  ('c9m01', 'Irrational Numbers',                           2),
  ('c9m01', 'Real Numbers on the Number Line',              3),
  ('c9m01', 'Operations on Real Numbers',                   4),
  ('c9m01', 'Laws of Exponents',                            5),
  -- Polynomials
  ('c9m02', 'Polynomials in One Variable',                  1),
  ('c9m02', 'Zeroes of a Polynomial',                       2),
  ('c9m02', 'Remainder Theorem',                            3),
  ('c9m02', 'Factor Theorem',                               4),
  ('c9m02', 'Algebraic Identities',                         5),
  -- Coordinate Geometry
  ('c9m03', 'Cartesian System',                             1),
  ('c9m03', 'Plotting Points',                              2),
  ('c9m03', 'Linear Equations and Graphs',                  3),
  -- Linear Equations
  ('c9m04', 'Linear Equations in Two Variables',            1),
  ('c9m04', 'Solutions of Linear Equations',                2),
  ('c9m04', 'Graph of a Linear Equation',                   3),
  -- Triangles
  ('c9m07', 'Congruence of Triangles',                      1),
  ('c9m07', 'Criteria for Congruence',                      2),
  ('c9m07', 'Properties of Triangles',                      3),
  ('c9m07', 'Inequalities in Triangles',                    4),
  -- Statistics
  ('c9m12', 'Collection and Presentation of Data',          1),
  ('c9m12', 'Measures of Central Tendency',                 2),
  ('c9m12', 'Mean, Median, Mode',                           3)
on conflict do nothing;

-- ── CBSE Grade 9 Topics (Science) ─────────────────────────────

insert into public.topics (chapter_id, name, "order") values
  -- Matter in Our Surroundings
  ('c9s01', 'States of Matter',                             1),
  ('c9s01', 'Evaporation and Boiling',                      2),
  ('c9s01', 'Sublimation and Fusion',                       3),
  -- Atoms and Molecules
  ('c9s03', 'Laws of Chemical Combination',                 1),
  ('c9s03', 'Dalton''s Atomic Theory',                      2),
  ('c9s03', 'Atomic Mass and Molar Mass',                   3),
  ('c9s03', 'Molecules and Compounds',                      4),
  -- Structure of the Atom
  ('c9s04', 'Charged Particles in Matter',                  1),
  ('c9s04', 'Thomson''s Model of Atom',                     2),
  ('c9s04', 'Rutherford''s Experiment',                     3),
  ('c9s04', 'Bohr''s Model',                                4),
  ('c9s04', 'Valency and Atomic Number',                    5),
  -- Motion
  ('c9s07', 'Distance and Displacement',                    1),
  ('c9s07', 'Speed, Velocity and Acceleration',             2),
  ('c9s07', 'Equations of Motion',                          3),
  ('c9s07', 'Circular Motion',                              4),
  -- Force and Laws of Motion
  ('c9s08', 'Newton''s First Law (Inertia)',                 1),
  ('c9s08', 'Newton''s Second Law (F = ma)',                 2),
  ('c9s08', 'Newton''s Third Law',                          3),
  ('c9s08', 'Conservation of Momentum',                     4),
  -- Gravitation
  ('c9s09', 'Universal Law of Gravitation',                 1),
  ('c9s09', 'Free Fall and Acceleration due to Gravity',    2),
  ('c9s09', 'Weight vs Mass',                               3),
  ('c9s09', 'Thrust and Pressure',                          4),
  -- Work and Energy
  ('c9s10', 'Work and its Measurement',                     1),
  ('c9s10', 'Energy and its Forms',                         2),
  ('c9s10', 'Law of Conservation of Energy',                3),
  ('c9s10', 'Power',                                        4)
on conflict do nothing;

-- ── CBSE Grade 10 Chapters ────────────────────────────────────

insert into public.chapters (id, subject_id, name, "order") values
  -- Mathematics Grade 10
  ('c10m01', 's1001', 'Real Numbers',                       1),
  ('c10m02', 's1001', 'Polynomials',                        2),
  ('c10m03', 's1001', 'Pair of Linear Equations',           3),
  ('c10m04', 's1001', 'Quadratic Equations',                4),
  ('c10m05', 's1001', 'Arithmetic Progressions',            5),
  ('c10m06', 's1001', 'Triangles',                          6),
  ('c10m07', 's1001', 'Coordinate Geometry',               7),
  ('c10m08', 's1001', 'Introduction to Trigonometry',      8),
  ('c10m09', 's1001', 'Some Applications of Trigonometry', 9),
  ('c10m10', 's1001', 'Circles',                           10),
  ('c10m11', 's1001', 'Areas Related to Circles',         11),
  ('c10m12', 's1001', 'Surface Areas and Volumes',        12),
  ('c10m13', 's1001', 'Statistics',                        13),
  ('c10m14', 's1001', 'Probability',                       14),
  -- Science Grade 10
  ('c10s01', 's1002', 'Chemical Reactions and Equations',  1),
  ('c10s02', 's1002', 'Acids, Bases and Salts',            2),
  ('c10s03', 's1002', 'Metals and Non-metals',             3),
  ('c10s04', 's1002', 'Carbon and its Compounds',          4),
  ('c10s05', 's1002', 'Life Processes',                    5),
  ('c10s06', 's1002', 'Control and Coordination',          6),
  ('c10s07', 's1002', 'How do Organisms Reproduce?',       7),
  ('c10s08', 's1002', 'Heredity',                          8),
  ('c10s09', 's1002', 'Light - Reflection and Refraction', 9),
  ('c10s10', 's1002', 'The Human Eye',                     10),
  ('c10s11', 's1002', 'Electricity',                       11),
  ('c10s12', 's1002', 'Magnetic Effects of Electric Current', 12),
  ('c10s13', 's1002', 'Our Environment',                   13)
on conflict do nothing;

-- ── Trigger: auto-create user row after signup ─────────────────

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, role)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'role', 'student'));
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── Trigger: auto-create gamification row for new student ──────

create or replace function public.handle_new_student_profile()
returns trigger as $$
begin
  insert into public.gamification (student_id)
  values (new.id);
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_student_profile_created on public.student_profiles;
create trigger on_student_profile_created
  after insert on public.student_profiles
  for each row execute procedure public.handle_new_student_profile();
