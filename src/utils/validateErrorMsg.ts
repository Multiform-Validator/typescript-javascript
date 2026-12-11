/**
 * Checks that the custom error messages are an array of strings or null/undefined.
 * Does nothing when errorMsg is null, undefined or empty.
 * @param errorMsg The custom error messages passed by the user.
 * @param notArrayMessage The message thrown when errorMsg is not an array.
 * @param NotArrayError The error class thrown when errorMsg is not an array.
 */
export default function validateErrorMsg(
  errorMsg: (string | null)[] | null | undefined,
  notArrayMessage: string = "errorMsg must be an Array or null",
  NotArrayError: new (message: string) => Error = Error,
): void {
  if (!errorMsg) {
    return;
  }

  if (!Array.isArray(errorMsg)) {
    throw new NotArrayError(notArrayMessage);
  }

  for (const element of errorMsg) {
    if (element != null && typeof element !== "string") {
      throw new TypeError(
        "All values within the array must be strings or null/undefined.",
      );
    }
  }
}
