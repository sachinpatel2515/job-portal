import {
    PASSWORD_POLICY,
    getPasswordRequirements,
    doPasswordsMatch,
} from "./passwordStrength.js";

import {
    validateTermsAcceptance,
    validatePrivacyAcknowledgement,
} from "./registrationConsent.js";


import { validateEmail } from "./authValidation.js";

import {
    REGISTRATION_ROLES,
    normalizeRegistrationRole,
} from "./registrationRole.js";

import {
    getActiveRegistrationFields,
} from "./registrationForm.js";

const NAME_PATTERN = /^[\p{L}\p{M} .'-]+$/u;

const PHONE_PATTERN = /^[6-9]\d{9}$/;

export function validateFullName(value) {
    if (typeof value !== "string" || !value.trim()) {
        return "Full name is required.";
    }

    const name = value.trim();

    if (name.length < 2) {
        return "Full name must contain at least 2 characters.";
    }

    if (name.length > 100) {
        return "Full name must not exceed 100 characters.";
    }

    if (
        !NAME_PATTERN.test(name) ||
        !/\p{L}/u.test(name)
    ) {
        return "Please enter a valid full name.";
    }

    return "";
}

export function validatePhone(value) {
    if (typeof value !== "string" || !value.trim()) {
        return "Phone number is required.";
    }

    if (!PHONE_PATTERN.test(value)) {
        return "Please enter a valid 10-digit Indian mobile number.";
    }

    return "";
}

export function validateCompanyName(value) {
    if (typeof value !== "string" || !value.trim()) {
        return "Company name is required.";
    }

    const companyName = value.trim();

    if (companyName.length < 2) {
        return "Company name must contain at least 2 characters.";
    }

    if (companyName.length > 150) {
        return "Company name must not exceed 150 characters.";
    }

    return "";
}


export function validateRegistrationPassword(value) {
    if (
        typeof value !== "string" ||
        !value.trim()
    ) {
        return "Password is required.";
    }

    const requirements =
        getPasswordRequirements(value);

    if (!requirements.minLength) {
        return `Password must contain at least ${PASSWORD_POLICY.MIN_LENGTH} characters.`;
    }

    if (!requirements.maxLength) {
        return `Password must not exceed ${PASSWORD_POLICY.MAX_LENGTH} characters.`;
    }

    return "";
}



export function validateConfirmPassword(
    value,
    password
) {
    if (
        typeof value !== "string" ||
        value.length === 0
    ) {
        return "Please confirm your password.";
    }

    if (!doPasswordsMatch(password, value)) {
        return "Passwords do not match.";
    }

    return "";
}


export function validateRegistrationField(
    name,
    value,
    formData = {},
    role
) {
    const normalizedRole =
        normalizeRegistrationRole(role);

    switch (name) {
        case "fullName":
            return validateFullName(value);

        case "email":
            return validateEmail(value);

        case "phone":
            return validatePhone(value);

        case "companyName":
            return normalizedRole === REGISTRATION_ROLES.EMPLOYER
                ? validateCompanyName(value)
                : "";

        case "password":
            return validateRegistrationPassword(value);

        case "confirmPassword":
            return validateConfirmPassword(
                value,
                formData?.password
            );

        case "acceptTerms":
            return validateTermsAcceptance(value);

        case "acknowledgePrivacy":
            return validatePrivacyAcknowledgement(value);

        default:
            return "";
    }
}

export function validateRegistrationForm(
    formData = {},
    role
) {
    const errors = {};

    const activeFields =
        getActiveRegistrationFields(role);

    activeFields.forEach((field) => {
        const error = validateRegistrationField(
            field,
            formData?.[field],
            formData,
            role
        );

        if (error) {
            errors[field] = error;
        }
    });

    return errors;
}
