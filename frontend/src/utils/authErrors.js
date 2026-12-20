
export function getAuthErrorMessage(error) {
  const status = error?.response?.status;

  switch (status) {
    case 400:
      return "Invalid request. Please check your details.";

    case 401:
      return "Invalid email or password.";

    case 403:
      return "You are not authorized to perform this action.";

    case 409:
      return "Unable to complete registration with these details. Please check your information or try signing in.";

    case 422:
      return "Some information is invalid. Please review your details.";

    case 429:
      return "Too many attempts. Please try again later.";

    case 500:
    case 502:
    case 503:
    case 504:
      return "Server is temporarily unavailable. Please try again later.";

    default:
      break;
  }

  if (
    error?.code === "ECONNABORTED" ||
    error?.code === "ETIMEDOUT"
  ) {
    return "The request timed out. Please try again.";
  }

  if (error?.code === "ERR_NETWORK") {
    return "Unable to connect to the server. Please check your internet connection.";
  }

  return "Something went wrong. Please try again.";
}
