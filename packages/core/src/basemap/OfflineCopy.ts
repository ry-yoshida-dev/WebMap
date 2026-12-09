/**
 * Whether a basemap's or terrain's tiles may be downloaded and shipped with an application, such as inside a file
 * that works offline, rather than loaded from the provider while the map is viewed.
 */
export enum OfflineCopy {
  /** Allowed with attribution, without approval or a download limit. */
  ALLOWED = "allowed",
  /** Allowed only under conditions such as an approval or a download limit; see `BasemapUsage.conditions`. */
  CONDITIONAL = "conditional",
  /** Not allowed: the provider forbids bulk downloads or keeping its tiles. */
  PROHIBITED = "prohibited",
  /** Not yet checked against the provider's terms; confirm with the provider before copying tiles. */
  UNCONFIRMED = "unconfirmed",
}
