import { FormGroup } from "@angular/forms";

export class formBuilderValidation{

  public valid(formGroupName:FormGroup,fieldValue:string):boolean | null
  {
    return (!!formGroupName.controls[fieldValue].errors && formGroupName.controls[fieldValue].touched);
  }

}
