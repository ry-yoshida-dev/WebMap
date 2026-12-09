import type { CommercialUse } from "./CommercialUse.js";
import type { OfflineCopy } from "./OfflineCopy.js";

/**
 * Terms under which a basemap or terrain may be shown, summarized from its provider.
 *
 * A summary helps choosing a basemap or terrain; it does not replace the provider's terms.
 */
export interface BasemapUsage {
  /** License of the imagery or data, such as `CC BY 4.0`, for people to read. */
  readonly license: string;
  /**
   * SPDX license expression of the imagery or data, such as `ODbL-1.0`, for tools that assess a use against it.
   * Licenses SPDX does not list take the `LicenseRef-` identifier license-kit gives them, such as
   * `LicenseRef-PDL-1.0`. Null when the terms match no identified license.
   */
  readonly licenseExpression: string | null;
  /** `https` URL of the provider's terms, or null when there are none to link, as for a basemap a user added. */
  readonly termsUrl: string | null;
  readonly commercialUse: CommercialUse;
  readonly offlineCopy: OfflineCopy;
  /** Conditions beyond attribution, such as quotas or approvals, or null when there are none. */
  readonly conditions: string | null;
}
