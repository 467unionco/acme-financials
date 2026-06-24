/**
 * Fictitious firm name control — 10 CCR §1781.
 *
 * A licensee may conduct business under a fictitious firm name only if a
 * certificate of the county clerk, showing compliance with the fictitious-name
 * provisions of the Business and Professions Code, is on file with the
 * Commissioner.
 */

export interface FictitiousNameFiling {
  name: string;
  countyClerkCertificateOnFile: boolean;
}

export function mayUseFictitiousName(filing: FictitiousNameFiling): boolean {
  return filing.countyClerkCertificateOnFile;
}
