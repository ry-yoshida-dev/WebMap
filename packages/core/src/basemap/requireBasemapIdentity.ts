import { BasemapDefinitionError } from "./BasemapDefinitionError.js";
import type { BasemapIdentity } from "./BasemapIdentity.js";
import { OfflineCopy } from "./OfflineCopy.js";
import { requireHttpsUrl } from "./requireHttpsUrl.js";

// An SPDX license id, an exception id or a `LicenseRef-`, optionally after a `DocumentRef-…:` prefix and before `+`.
const LICENSE_ID_PATTERN: RegExp = /^(DocumentRef-[A-Za-z0-9.-]+:)?[A-Za-z0-9][A-Za-z0-9.-]*\+?$/;
const LICENSE_OPERATORS: ReadonlySet<string> = new Set(["AND", "OR", "WITH"]);
const OFFLINE_COPY_VALUES: ReadonlySet<unknown> = new Set(Object.values(OfflineCopy));

/**
 * Whether a string is a well-formed SPDX license expression: ids joined by `AND`, `OR` or `WITH`, grouped by
 * balanced parentheses.
 */
function isLicenseExpression(expression: string): boolean {
  const tokens: string[] = expression.split(/\s+|(?=[()])|(?<=[()])/).filter((token) => token !== "");
  let depth: number = 0;
  // Whether the next token must be an id or `(`, as at the start and after an operator.
  let expectOperand: boolean = true;
  for (const token of tokens) {
    if (token === "(") {
      if (!expectOperand) return false;
      depth += 1;
    } else if (token === ")") {
      if (expectOperand || depth === 0) return false;
      depth -= 1;
    } else if (LICENSE_OPERATORS.has(token)) {
      if (expectOperand) return false;
      expectOperand = true;
    } else if (LICENSE_ID_PATTERN.test(token)) {
      if (!expectOperand) return false;
      expectOperand = false;
    } else {
      return false;
    }
  }
  return tokens.length > 0 && !expectOperand && depth === 0;
}

/**
 * Validate the id, title, attribution and terms every basemap and terrain has.
 *
 * @param identity - Fields to check.
 * @throws BasemapDefinitionError When the id, title or an attribution is blank, a URL given is not `https`, the
 *   license expression is not a well-formed SPDX expression, or the offline copy is not an {@link OfflineCopy} value.
 */
export function requireBasemapIdentity(identity: BasemapIdentity): void {
  if (identity.id.trim() === "") {
    throw new BasemapDefinitionError("A basemap or terrain id must not be blank");
  }
  if (identity.title.trim() === "") {
    throw new BasemapDefinitionError(`${identity.id} has a blank title`);
  }
  const expression: unknown = identity.usage.licenseExpression;
  if (expression !== null && (typeof expression !== "string" || !isLicenseExpression(expression))) {
    throw new BasemapDefinitionError(`${identity.id} has a malformed license expression: ${JSON.stringify(expression)}`);
  }
  if (!OFFLINE_COPY_VALUES.has(identity.usage.offlineCopy)) {
    throw new BasemapDefinitionError(`${identity.id} has an unknown offline copy: ${JSON.stringify(identity.usage.offlineCopy)}`);
  }
  if (identity.usage.termsUrl !== null) {
    requireHttpsUrl(identity.usage.termsUrl, `terms of ${identity.id}`);
  }
  for (const attribution of identity.attributions) {
    if (attribution.text.trim() === "") {
      throw new BasemapDefinitionError(`${identity.id} has a blank attribution`);
    }
    if (attribution.url !== null) {
      requireHttpsUrl(attribution.url, `attribution of ${identity.id}`);
    }
  }
}
