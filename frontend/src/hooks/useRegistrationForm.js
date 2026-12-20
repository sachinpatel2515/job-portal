
import { useState } from "react";

import {
  createInitialRegistrationForm,
  updateRegistrationField,
  getActiveRegistrationData,
  getActiveRegistrationFields,
  isRegistrationField,
} from "../utils/registrationForm";

import {
  validateRegistrationField,
  validateRegistrationForm,
} from "../utils/registrationValidation";

import {
  hasValidationErrors,
} from "../utils/authValidation";

function useRegistrationForm(role) {
  const [formData, setFormData] = useState(
    createInitialRegistrationForm
  );

  const [touched, setTouched] = useState({});

  const validationErrors =
    validateRegistrationForm(formData, role);

  const errors = Object.fromEntries(
    Object.entries(validationErrors).filter(
      ([field]) => touched[field]
    )
  );


  function handleChange(event) {
    const {
      name,
      value,
      type,
      checked,
    } = event.target;

    if (!isRegistrationField(name)) {
      return;
    }

    let fieldValue =
      type === "checkbox"
        ? checked
        : value;

    if (name === "phone") {
      fieldValue = value
        .replace(/\D/g, "")
        .slice(0, 10);
    }

    setFormData((previousData) =>
      updateRegistrationField(
        previousData,
        name,
        fieldValue
      )
    );

    if (type === "checkbox") {
      setTouched((previousTouched) => ({
        ...previousTouched,
        [name]: true,
      }));
    }
  }


  function handleBlur(event) {
    const { name } = event.target;

    if (!isRegistrationField(name)) {
      return;
    }

    setTouched((previousTouched) => ({
      ...previousTouched,
      [name]: true,
    }));
  }

  function validateField(name) {
    return validateRegistrationField(
      name,
      formData[name],
      formData,
      role
    );
  }

  function validateForm() {
    const activeFields =
      getActiveRegistrationFields(role);

    setTouched((previousTouched) => ({
      ...previousTouched,
      ...Object.fromEntries(
        activeFields.map((field) => [field, true])
      ),
    }));

    return {
      isValid: !hasValidationErrors(
        validationErrors
      ),
      errors: validationErrors,
    };
  }

  function resetForm() {
    setFormData(
      createInitialRegistrationForm()
    );

    setTouched({});
  }

  function getFormData() {
    return getActiveRegistrationData(
      formData,
      role
    );
  }

  return {
    formData,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateField,
    validateForm,
    resetForm,
    getFormData,
  };
}

export default useRegistrationForm;
