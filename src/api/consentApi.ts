import axios from "./axios";

export const saveCandidateConsent = async (
  secureToken: string,
  verificationType: string,
  consentText: string,
) => {
  const response = await axios.post("/consent/candidate-consent", {
    secure_token: secureToken,
    verification_type: verificationType,
    consent_status: "GIVEN",
    consent_text: consentText,
    consent_version: "1.0",
    consent_source: "PORTAL",
  });

  return response.data;
};
