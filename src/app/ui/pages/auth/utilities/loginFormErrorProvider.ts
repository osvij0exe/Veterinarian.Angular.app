import { FormGroup, ValidationErrors } from "@angular/forms";
import { Error } from "../../../../application/common/Error";


export class loginFormErrorProvider{

  public static getErrorMessages(errors : ValidationErrors,fieldvalue: string){

    const requiredError = Error.required(fieldvalue);

    for(const validationErrorKey in Object.keys(errors))
    {
      switch(validationErrorKey){
        case requiredError.code:
          return requiredError.nameError;
      }
    }
    return null;
  }


  public loginErrors(form:FormGroup, fieldValue:string):string | null
  {
    if(!form.controls[fieldValue]) return null;
    const loginErrors = form.controls[fieldValue].errors ?? {};
    return loginFormErrorProvider.getErrorMessages(loginErrors,fieldValue);
  }

}


