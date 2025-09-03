import {FormGroup, ValidationErrors, ValidatorFn} from '@angular/forms';

// custom validator to check that two fields match
export function MustMatch(controlName: string, matchingControlName: string) {
  return (formGroup: FormGroup) => {
    const control = formGroup.controls[controlName];
    const matchingControl = formGroup.controls[matchingControlName];

    if (matchingControl.errors && !matchingControl.errors.mustMatch) {
      // return if another validator has already found an error on the matchingControl
      return;
    }

    // set error on matchingControl if validation fails
    if (control.value !== matchingControl.value) {
      matchingControl.setErrors({ mustMatch: true });
    } else {
      matchingControl.setErrors(null);
    }
  }
}

export const isOneStoreChecked: ValidatorFn = (control: FormGroup): ValidationErrors | null => {
  const isPlayStore = control.get('isPlayStore');
  const isAppStore = control.get('isAppStore');
  const webUrl = control.get('webUrl');

  return isAppStore.value == false && isPlayStore.value == false && webUrl.value == '' ? { oneStoreChecked: true } : null;
};
