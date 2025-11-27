export class RecordNotUniqueError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'RecordNotUniqueError'
  }
}
