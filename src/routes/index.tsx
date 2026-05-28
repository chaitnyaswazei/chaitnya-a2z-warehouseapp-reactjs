/**
 * Route registry — see `App.tsx` for the active page switch.
 *
 * This module is the canonical home for `PageType` and `UserRole`. During the
 * Redux migration the actual switch lives in `App.tsx`; once feature
 * containers replace presentational pages the switch will move here.
 */

export type { PageType, UserRole } from "./constants";
