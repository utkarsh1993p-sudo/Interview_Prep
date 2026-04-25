-- ============================================================
-- Initial Schema — Interview Prep Platform
-- ============================================================

-- ────────────────────────────────────────────────────────────
-- 1. USERS (extends auth.users)
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.users (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name     TEXT,
  role          TEXT NOT NULL DEFAULT 'candidate'
                  CHECK (role IN ('candidate', 'coach', 'admin')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-create a public.users row when someone signs up via Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.users (id, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ────────────────────────────────────────────────────────────
-- 2. SESSIONS (AI interview sessions)
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.sessions (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  job_description  TEXT,
  questions        JSONB NOT NULL DEFAULT '[]'::jsonb,
  answers          JSONB NOT NULL DEFAULT '[]'::jsonb,
  feedback         JSONB NOT NULL DEFAULT '{}'::jsonb,
  scores           JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_sessions_user_id ON public.sessions(user_id);
CREATE INDEX idx_sessions_created_at ON public.sessions(created_at DESC);

-- ────────────────────────────────────────────────────────────
-- 3. COACHES
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.coaches (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID NOT NULL UNIQUE REFERENCES public.users(id) ON DELETE CASCADE,
  bio              TEXT,
  specialities     TEXT[] NOT NULL DEFAULT '{}',
  hourly_rate      NUMERIC(10, 2),
  company_history  TEXT[] NOT NULL DEFAULT '{}',
  is_verified      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_coaches_user_id ON public.coaches(user_id);
CREATE INDEX idx_coaches_is_verified ON public.coaches(is_verified);

-- ────────────────────────────────────────────────────────────
-- 4. BOOKINGS
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.bookings (
  id                        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id              UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  coach_id                  UUID NOT NULL REFERENCES public.coaches(id) ON DELETE CASCADE,
  session_datetime          TIMESTAMPTZ NOT NULL,
  duration_minutes          INTEGER NOT NULL DEFAULT 60,
  stripe_payment_intent_id  TEXT,
  status                    TEXT NOT NULL DEFAULT 'pending'
                              CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  video_room_url            TEXT,
  created_at                TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_bookings_candidate_id ON public.bookings(candidate_id);
CREATE INDEX idx_bookings_coach_id ON public.bookings(coach_id);
CREATE INDEX idx_bookings_session_datetime ON public.bookings(session_datetime);
CREATE INDEX idx_bookings_status ON public.bookings(status);

-- ────────────────────────────────────────────────────────────
-- 5. REVIEWS
-- ────────────────────────────────────────────────────────────
CREATE TABLE public.reviews (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id   UUID NOT NULL UNIQUE REFERENCES public.bookings(id) ON DELETE CASCADE,
  reviewer_id  UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  rating       INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment      TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_reviews_booking_id ON public.reviews(booking_id);
CREATE INDEX idx_reviews_reviewer_id ON public.reviews(reviewer_id);

-- ────────────────────────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ────────────────────────────────────────────────────────────
ALTER TABLE public.users     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sessions  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coaches   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews   ENABLE ROW LEVEL SECURITY;

-- users: each user can read/update their own row; insert is handled by trigger
CREATE POLICY "users_select_own"  ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "users_update_own"  ON public.users FOR UPDATE USING (auth.uid() = id);

-- sessions: users own their sessions entirely
CREATE POLICY "sessions_select_own" ON public.sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "sessions_insert_own" ON public.sessions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "sessions_update_own" ON public.sessions FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "sessions_delete_own" ON public.sessions FOR DELETE USING (auth.uid() = user_id);

-- coaches: verified profiles are public; coaches manage their own row
CREATE POLICY "coaches_select_verified" ON public.coaches FOR SELECT USING (is_verified = TRUE OR auth.uid() = user_id);
CREATE POLICY "coaches_insert_own"      ON public.coaches FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "coaches_update_own"      ON public.coaches FOR UPDATE USING (auth.uid() = user_id);

-- bookings: visible to the candidate or the coach involved
CREATE POLICY "bookings_select_participant" ON public.bookings FOR SELECT
  USING (
    auth.uid() = candidate_id OR
    auth.uid() = (SELECT user_id FROM public.coaches WHERE id = coach_id)
  );
CREATE POLICY "bookings_insert_candidate" ON public.bookings FOR INSERT WITH CHECK (auth.uid() = candidate_id);
CREATE POLICY "bookings_update_participant" ON public.bookings FOR UPDATE
  USING (
    auth.uid() = candidate_id OR
    auth.uid() = (SELECT user_id FROM public.coaches WHERE id = coach_id)
  );

-- reviews: anyone can read; only the reviewer can write their own
CREATE POLICY "reviews_select_all"    ON public.reviews FOR SELECT USING (TRUE);
CREATE POLICY "reviews_insert_own"    ON public.reviews FOR INSERT WITH CHECK (auth.uid() = reviewer_id);
CREATE POLICY "reviews_update_own"    ON public.reviews FOR UPDATE USING (auth.uid() = reviewer_id);
