export enum Status {
  TODO = 'to do',
  IN_PROGRESS = 'in progress',
  DONE = 'done'
}

export interface Task {
  id: number
  name: string
  status: Status
}