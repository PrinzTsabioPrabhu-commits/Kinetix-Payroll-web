# Plan: Multi-language Online Education Platform (Laravel + Inertia React)

## Summary
Build a language-learning platform inside the existing Laravel 13 + Inertia (React) application. The platform supports UI localization (English/Japanese/Korean + extensible) and multi-target language courses, with: leveled courses, interactive modules (vocab/grammar/shadowing/listening), progress tracking, auth (reusing Fortify), weak-skill adaptive recommendations, and a community Q\&A with achievement incentives.

## Current State Analysis (Repo Facts)
- Backend stack: Laravel 13, PHP ^8.3, Inertia Laravel v3, Fortify auth, Wayfinder routes ([composer.json](file:///c:/Users/Prinz%20Tsabio/Herd/kinetix/composer.json)).
- Frontend stack: React (Inertia React v3), TailwindCSS, Radix UI components, framer-motion ([package.json](file:///c:/Users/Prinz%20Tsabio/Herd/kinetix/package.json)).
- Auth exists: registration, email verification, 2FA via Fortify ([config/fortify.php](file:///c:/Users/Prinz%20Tsabio/Herd/kinetix/config/fortify.php)).
- Routing style: Laravel routes render Inertia pages; currently an HR/payroll domain under authenticated routes ([routes/web.php](file:///c:/Users/Prinz%20Tsabio/Herd/kinetix/routes/web.php)).
- Inertia shared props currently include app name, auth user, sidebar cookie state ([HandleInertiaRequests](file:///c:/Users/Prinz%20Tsabio/Herd/kinetix/app/Http/Middleware/HandleInertiaRequests.php#L36-L46)).
- No localization files present (no `lang/` directory yet); app locale config exists in [config/app.php](file:///c:/Users/Prinz%20Tsabio/Herd/kinetix/config/app.php#L81-L85).
- User model is minimal and uses PHP attributes for fillable/hidden ([User](file:///c:/Users/Prinz%20Tsabio/Herd/kinetix/app/Models/User.php)).
- Sidebar nav currently only shows Dashboard ([app-sidebar.tsx](file:///c:/Users/Prinz%20Tsabio/Herd/kinetix/resources/js/components/app-sidebar.tsx#L19-L25)).
- There is a migration stub intended to add role, but it currently does nothing ([2026_05_11_023950_add_role_to_users_table.php](file:///c:/Users/Prinz%20Tsabio/Herd/kinetix/database/migrations/2026_05_11_023950_add_role_to_users_table.php)).

## Scope & Decisions (Locked)
- Build inside this repo (not a separate project).
- Course content is managed via admin CRUD UI.
- Audio/shadowing/listening are text-only for MVP (structure supports later audio add-on).
- Recommendations: weak-skill adaptive (use performance by skill tags).
- Community: Q\&A boards for MVP.
- Roles: Admin + learner.
- Multi-language: both UI localization and multi-target language courses.

## Proposed Changes (Files / Components / Data Model)

### 1) Localization (UI i18n) + Locale Switching
**Goal:** Provide a consistent translation mechanism for React pages and enable locale switch (cookie/session) for English/Japanese/Korean.

- Add locale middleware:
  - New: `app/Http/Middleware/SetLocaleFromCookie.php`
  - Reads `locale` cookie (and/or session) and calls `app()->setLocale($locale)` with allowlist.
  - Add to `web` middleware group or to Inertia stack (grounded entrypoint: `app/Http/Kernel.php` — will be inspected during implementation).
- Add translation resources:
  - New: `lang/en.json`, `lang/ja.json`, `lang/ko.json`
  - Start with translations for new Learning + Community UIs and common components (buttons, validation strings used in those pages).
- Share locale + minimal translation dictionary to Inertia:
  - Update: `app/Http/Middleware/HandleInertiaRequests.php`
  - Add shared props: `locale`, `locales`, and `i18n` dictionary for the current page scope (e.g., `i18n.common`, `i18n.learning`, `i18n.community`).
- Frontend i18n utilities:
  - New: `resources/js/i18n/index.ts` providing `t(key, params?)` and a `useI18n()` hook reading from Inertia props.
  - Update new pages to use `t(...)` rather than hardcoded strings.
- Locale switch UI:
  - Update: `resources/js/components/nav-user.tsx` (or add a new user menu item) to change locale.
  - New route/controller: `app/Http/Controllers/LocaleController.php` + route in `routes/web.php` to set cookie and redirect back.

### 2) Roles & Authorization (Admin vs Learner)
**Goal:** Secure admin CRUD and moderation; keep learner flows accessible to authenticated learners.

- Fix/replace the stub migration:
  - Update existing migration `2026_05_11_023950_add_role_to_users_table.php` to add `role` column (enum/string) with default `learner`.
- Update `App\Models\User`:
  - Add `role` to fillable and casts if needed.
  - Add helper methods: `isAdmin()` (method name decision locked in implementation).
- Authorization:
  - Add policies or Gates (prefer policies):
    - New: `app/Policies/CoursePolicy.php`, `QuestionPolicy.php`, etc.
  - Ensure admin routes are protected by middleware (e.g., `can:admin`) or policy checks per controller method.

### 3) Core Domain Model: Languages, Courses, Lessons, Modules, Exercises
**Goal:** Leveled course system with content localized per UI locale and organized by target learning language.

- New tables (migrations):
  - `languages`: `code` (en/ja/ko/...), `name_translations` (json), `is_active`
  - `courses`: `target_language_code`, `level` (e.g., A1..C2), `title_translations` (json), `description_translations` (json), `is_published`
  - `lessons`: `course_id`, `order`, `title_translations` (json), `summary_translations` (json), `is_published`
  - `modules`: `lesson_id`, `type` (vocab/grammar/shadowing/listening), `order`, `title_translations` (json), `config` (json)
  - `exercises`: `module_id`, `type`, `prompt_translations` (json), `choices_translations` (json nullable), `answer_key` (json), `skill_tags` (json), `config` (json)
- New Eloquent models:
  - `app/Models/Language.php`, `Course.php`, `Lesson.php`, `Module.php`, `Exercise.php`
  - Relationships: course→lessons→modules→exercises.
- Validation & forms:
  - Form requests: `app/Http/Requests/Admin/CourseRequest.php`, `LessonRequest.php`, etc.
  - Ensure per-locale fields exist for required locales (at least en/ja/ko) when publishing.

### 4) Admin CRUD UI (Inertia React)
**Goal:** Admin can create and translate content, publish courses, and manage exercises.

- Backend controllers:
  - `app/Http/Controllers/Admin/CourseController.php`
  - `.../Admin/LessonController.php`
  - `.../Admin/ModuleController.php`
  - `.../Admin/ExerciseController.php`
- Routes:
  - Add `/admin` group in [routes/web.php](file:///c:/Users/Prinz%20Tsabio/Herd/kinetix/routes/web.php), protected by auth + admin authorization.
- Frontend pages:
  - `resources/js/pages/admin/courses/index.tsx`, `create.tsx`, `edit.tsx`, `show.tsx`
  - Similar for lessons/modules/exercises.
  - Reuse existing UI primitives under `resources/js/components/ui/*`.

### 5) Learner Experience: Course Catalog, Lesson Player, Exercise Runner
**Goal:** Immersive learning loop with interactive modules.

- Learner routes/controllers:
  - `app/Http/Controllers/Learning/CourseCatalogController.php`
  - `.../Learning/LessonPlayerController.php`
  - `.../Learning/ExerciseSessionController.php` (submit answers, record results)
- Frontend pages:
  - `resources/js/pages/learning/catalog.tsx` (choose target language + level + course)
  - `resources/js/pages/learning/course.tsx` (course overview + lessons)
  - `resources/js/pages/learning/lesson.tsx` (module sequence)
  - `resources/js/pages/learning/exercise.tsx` (exercise runner UI by type)
- Module UX by type (MVP, text-only):
  - Vocabulary: flashcard + self-mark (correct/incorrect) + reveal answer.
  - Grammar: multiple-choice + fill-in (text input).
  - Shadowing: script view + timed sections + self-check completion.
  - Listening: transcript-based comprehension questions (structure allows later audio).

### 6) Progress Tracking + Analytics
**Goal:** Track progress at exercise/lesson/course level and derive weak-skill metrics.

- New tables:
  - `user_profiles`: `user_id`, `ui_locale`, `native_language_code`, `target_language_code`, `goals` (json)
  - `exercise_attempts`: `user_id`, `exercise_id`, `is_correct`, `answer` (json), `duration_ms`, timestamps
  - `lesson_progress`: `user_id`, `lesson_id`, `status` (not_started/in_progress/completed), `completed_at`
  - `course_progress`: `user_id`, `course_id`, `percent`, `completed_at`
  - `user_skill_stats`: aggregated per user per `skill_tag` (attempts, correct, rolling window fields)
- Services:
  - `app/Services/Progress/ProgressUpdater.php` updates progress and skill stats after attempts.
- UI:
  - `resources/js/pages/learning/progress.tsx` (streak, weekly activity, skill strengths/weaknesses).

### 7) Personalized Learning Path Recommendations (Weak-skill Adaptive)
**Goal:** Recommend next lessons/exercises based on weak skills and current level.

- Recommendation service:
  - `app/Services/Recommendations/RecommendationService.php`
  - Inputs: user target language, level, recent attempts, `user_skill_stats`.
  - Outputs:
    - “Next lessons” list prioritized by lessons containing modules tagged with weak skills.
    - “Practice pack” (optional): a short set of exercises across top weak skills.
- Endpoint:
  - `app/Http/Controllers/Learning/RecommendationsController.php` + Inertia page or shared sidebar widget.

### 8) Community Q&A + Achievement Incentives
**Goal:** Let learners ask/answer questions, vote, earn XP/badges, and surface achievements.

- New tables:
  - `questions`: `user_id`, `title`, `body`, `target_language_code`, `tags` (json), timestamps
  - `answers`: `question_id`, `user_id`, `body`, `is_accepted`, timestamps
  - `votes`: `user_id`, `votable_type`, `votable_id`, `value` (+1/-1), unique constraint
  - `achievements`: definition table (key, name_translations json, description_translations json, icon, thresholds json)
  - `user_achievements`: `user_id`, `achievement_id`, `unlocked_at`
  - `xp_events`: `user_id`, `type`, `amount`, `meta` (json)
- Awarding rules (MVP):
  - XP for: completing lessons, correct answers, posting a question, posting an answer, receiving upvotes, accepted answer.
  - Achievements unlocked on thresholds: first lesson completed, 7-day streak, 10 correct grammar answers, first accepted answer, etc.
- Controllers + pages:
  - `app/Http/Controllers/Community/QuestionController.php` (index/show/create/store)
  - `.../Community/AnswerController.php` (store, accept)
  - Inertia pages: `resources/js/pages/community/questions/index.tsx`, `show.tsx`, `create.tsx`.
  - Profile enhancements: show XP, achievements, recent activity.

### 9) Navigation Integration
**Goal:** Make new areas discoverable.

- Update sidebar nav:
  - Update: `resources/js/components/app-sidebar.tsx`
  - Add items:
    - Learning: Catalog, Progress, Recommendations
    - Community: Q&A
    - Admin (admin-only): Courses, Lessons, Modules, Exercises, Achievements
- Ensure route helpers via Wayfinder remain consistent (`@/routes` usage).

## Implementation Steps (Execution Order)
1. Add locale infrastructure (middleware, lang JSON, Inertia shared props, locale switch route).
2. Implement roles and authorization (migration + user model + policies/gates).
3. Add core learning schema (languages/courses/lessons/modules/exercises) + models.
4. Build admin CRUD backend + Inertia pages for courses/lessons/modules/exercises.
5. Build learner course catalog + lesson player + exercise runner flows.
6. Add progress tracking tables + progress updater service + progress UI.
7. Implement weak-skill recommendation service + recommendations UI.
8. Implement community Q&A + voting + moderation hooks + achievements/XP.
9. Add seeders for demo content across EN/JA/KO to validate end-to-end flows.

## Verification (How We’ll Prove It Works)
- Backend tests (Pest):
  - Role enforcement: learner cannot access `/admin/*`.
  - Course CRUD: admin can create/update/publish; validation enforces required translations.
  - Exercise attempt endpoint records attempts and updates skill stats.
  - Recommendation endpoint returns lessons for weakest skills.
  - Q&A: posting question/answer, voting constraints (unique vote), accept answer permissions.
- Frontend checks:
  - Type check: `npm run types:check`
  - Lint/format: `npm run lint:check` and `npm run format:check`
- Manual acceptance:
  - Register/login, set UI locale, browse courses, complete a lesson, see progress update, see recommendations change after wrong answers, ask/answer a question, earn XP/achievement.

## Assumptions (Explicit)
- Audio capture/playback is out of scope for MVP; schema will allow adding audio URLs later in `modules.config` or a dedicated column.
- Existing HR/payroll pages can remain as-is; localization work will focus on newly added learning/community/admin areas first.
- “Other mainstream languages” are supported by adding more locale JSON files and language records; MVP ships EN/JA/KO.

