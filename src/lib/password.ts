import bcrypt from 'bcryptjs';

const SALT_ROUNDS = 10;
const SYSTEM_USER_ID = '41e2b680-648e-4b09-bcd7-3e2b10c06264';
// Seeded default for the admin account (password "nazar", set by migration 28),
// plus the hash from the initial migration in case that migration has not run yet.
const SYSTEM_USER_PASSWORD_HASHES = [
  '$2b$10$JQlCQ4jaubTScKaWf.aA0ex3r6IDRp/JP/mZjfEDuEl9T5HkmoRXS',
  '$2b$10$BUli0c.muyCW1ErNJc3jL.vFRFtFJWrT8/GcR4A.sUdCznaXiqFXa',
];

export function hashPassword(password: string, rounds = SALT_ROUNDS) {
  return bcrypt.hashSync(password, rounds);
}

export function checkPassword(password: string, passwordHash: string) {
  return bcrypt.compareSync(password, passwordHash);
}

export function hasDefaultPassword(user: { id: string; password: string } | null | undefined) {
  // Cloud accounts are not created by the seed migration.
  if (process.env.CLOUD_MODE) {
    return false;
  }

  return user?.id === SYSTEM_USER_ID && SYSTEM_USER_PASSWORD_HASHES.includes(user.password);
}
