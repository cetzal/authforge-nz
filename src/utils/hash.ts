import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

export async function hash(password: string): Promise<string> {
  return await bcrypt.hash(password, SALT_ROUNDS);
}

export async function hash_compare(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}