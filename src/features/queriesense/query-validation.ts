export function validateQuerySubmission(subject: string, description: string) {
  return {
    subject: subject.trim() ? "" : "Subject is required.",
    description: description.trim() ? "" : "A query description is required.",
  };
}
