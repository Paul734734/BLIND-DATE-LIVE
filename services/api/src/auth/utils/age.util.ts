export const MIN_AGE = 18;
export const MAX_AGE = 30;

export type AgeEligibility = 'ELIGIBLE' | 'UNDERAGE' | 'OVERAGE';

/** Âge révolu en UTC, ou null si la date est invalide, mal formée ou dans le futur. */
function computeAge(birthDate: string, now: Date): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) {
    return null;
  }

  const [year, month, day] = birthDate.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day ||
    date.getTime() > now.getTime()
  ) {
    return null;
  }

  let age = now.getUTCFullYear() - year;
  const birthdayHasPassed =
    now.getUTCMonth() + 1 > month || (now.getUTCMonth() + 1 === month && now.getUTCDate() >= day);
  if (!birthdayHasPassed) {
    age -= 1;
  }
  return age;
}

export function isAdult(birthDate: string, now = new Date()): boolean {
  const age = computeAge(birthDate, now);
  return age !== null && age >= MIN_AGE;
}

/**
 * Éligibilité à l'inscription : 18 à 30 ans révolus. Une date invalide ou future est traitée
 * comme UNDERAGE (même comportement que l'ancien contrôle). Le 31e anniversaire donne OVERAGE.
 */
export function checkAgeEligibility(birthDate: string, now = new Date()): AgeEligibility {
  const age = computeAge(birthDate, now);
  if (age === null || age < MIN_AGE) {
    return 'UNDERAGE';
  }
  return age > MAX_AGE ? 'OVERAGE' : 'ELIGIBLE';
}
