import { Error } from "../common/Error";

export class AuthErors{
  public static unauthorized = new Error("auth.unauthorized","an error occurred during user authentication");
}

