import crypto from 'crypto';

const ALGORITHM = 'aes-256-gcm';

const getSecretKey = () => {
  const key = process.env.ENCRYPTION_KEY || '12345678901234567890123456789012'; // fallback for tests
  if (key.length !== 32) {
    throw new Error('ENCRYPTION_KEY must be exactly 32 characters');
  }
  return Buffer.from(key, 'utf8');
};

export const encrypt = (text: string) => {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, getSecretKey(), iv);
  
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  const authTag = cipher.getAuthTag().toString('hex');
  
  return {
    iv: iv.toString('hex'),
    content: encrypted,
    authTag: authTag,
  };
};

export const decrypt = (hash: { iv: string, content: string, authTag: string }) => {
  const decipher = crypto.createDecipheriv(ALGORITHM, getSecretKey(), Buffer.from(hash.iv, 'hex'));
  decipher.setAuthTag(Buffer.from(hash.authTag, 'hex'));
  
  let decrypted = decipher.update(hash.content, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  
  return decrypted;
};
