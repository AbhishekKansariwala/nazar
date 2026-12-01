-- Nazar ships with the default login admin / nazar.
-- Only the untouched seeded admin account is updated; a password that was
-- already changed is left alone. The app still forces a change on first login.
UPDATE "user"
SET "password" = '$2b$10$JQlCQ4jaubTScKaWf.aA0ex3r6IDRp/JP/mZjfEDuEl9T5HkmoRXS'
WHERE "user_id" = '41e2b680-648e-4b09-bcd7-3e2b10c06264'
  AND "password" = '$2b$10$BUli0c.muyCW1ErNJc3jL.vFRFtFJWrT8/GcR4A.sUdCznaXiqFXa';
