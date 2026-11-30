export type ResponseErrorData = {
  type?: string;
  title: string;
  status: number;
  detail?: string;
  code?: string;
};

/**
 * Default server error response sent to the client.
 * In accordance to schema/problem
 */
export default class extends Error {
  type?: string;
  title: string;
  status: number;
  detail?: string;
  code?: string;

  constructor(options: ResponseErrorData) {
    super();

    this.type = options.type;
    this.title = options.title;
    this.status = options.status;
    this.detail = options.detail;
    this.code = options.code;
  }
}
