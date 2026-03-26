export type Status = 'Pending' | 'Approved' | 'Rejected';

export interface Application {
  id: string;
  fullName: string;
  email: string;
  status: Status;
  note?: string;
}
