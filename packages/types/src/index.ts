export interface UserDto {
  id: string;
  email: string;
  status: 'ACTIVE' | 'SUSPENDED' | 'PENDING';
}

export interface BuildStatusResponse {
  buildId: string;
  status: 'QUEUED' | 'RUNNING' | 'SUCCESS' | 'FAILED' | 'CANCELED';
  artifactUrl?: string;
}
