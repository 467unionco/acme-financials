import { mayUseFictitiousName, type FictitiousNameFiling } from "./fictitious-name";

/**
 * Acme's "PayEase" fictitious firm name under 10 CCR §1781.
 *
 * A certificate of the county clerk, showing compliance with the fictitious-name
 * provisions of the Business and Professions Code, is on file with the
 * Commissioner — so Acme may conduct business under the name.
 */
export const ACME_DBA: FictitiousNameFiling = {
  name: "PayEase",
  countyClerkCertificateOnFile: true,
};

export const ACME_MAY_USE_DBA = mayUseFictitiousName(ACME_DBA);
