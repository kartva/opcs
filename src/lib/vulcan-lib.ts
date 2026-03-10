import { withStyles } from './useStyles';

export function registerComponent(
  name: string,
  Component: any,
  options?: { styles?: any; hocs?: any[]; areEqual?: any }
) {
  if (options?.styles) {
    return withStyles(options.styles, Component);
  }
  return Component;
}

export function withErrorBoundary(Component: any) {
  return Component;
}
