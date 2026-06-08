import { createHash, pbkdf2Sync } from 'node:crypto';


function generateHash(inputText) {
  return createHash('sha256')
    .update(inputText)
    .digest('hex');
}


function generatePasswordHash(
  password,
  salt,
  iterations = 10000,
  keyLength = 64,
  digest = 'sha512'
) {
  const hashed = pbkdf2Sync(
    password,
    salt,
    iterations,
    keyLength,
    digest
  );

  return hashed.toString('hex');
}


function verifyPassword(
  inputPassword,
  storedHash,
  salt,
  iterations = 10000,
  keyLength = 64,
  digest = 'sha512'
) {
  const newHash = generatePasswordHash(
    inputPassword,
    salt,
    iterations,
    keyLength,
    digest
  );

  return newHash === storedHash;
}

export {
  generateHash,
  generatePasswordHash,
  verifyPassword
};