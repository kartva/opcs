/**
 * Shim for LessWrong instance-specific constants.
 * We hardcode the LW (non-friendlyUI, non-bookUI) variant.
 */

// From forumTypeUtils.ts
export const isLW = () => true;
export const isAF = () => false;
export const isLWorAF = () => true;
export const isEAForum = () => false;

// From forumTheme.ts
export const isBookUI = () => false;
export const isFriendlyUI = () => false;

// From petrovConsts.ts
export const isBlackBarTitle = false;

// From seasonal/styles.tsx — this was a seasonal theme wrapper that now returns {}
export const isIfAnyoneBuildsItFrontPage = (_styles: any): any => {
  return {};
};
