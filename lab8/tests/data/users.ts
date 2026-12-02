export const PASSWORD = 'secret_sauce';

export const USERS = {
  standard: 'standard_user',
  locked: 'locked_out_user',
  problem: 'problem_user',
} as const;

// Файли збереженого стану – по одному на користувача
export const AUTH_FILES = {
  standard: '.auth/standard.json',
  problem: '.auth/problem.json',
} as const;
