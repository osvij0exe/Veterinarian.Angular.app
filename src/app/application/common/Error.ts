export class Error{
  code: string;
  nameError: string;

/**
 *
 */
constructor(code:string, nameError:string) {
  this.code = code;
  this.nameError = nameError;
}

  public static None = new Error("","");
  public static nullValue = new Error("nullValue","null value was provider");

  public static required = ( value?: string) => new Error("required",`the ${value} is required`);
}
