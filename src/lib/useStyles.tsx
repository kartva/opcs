"use client";

import React, { forwardRef, useLayoutEffect } from "react";
import { create as jssCreate, SheetsRegistry } from 'jss';
import jssGlobal from 'jss-plugin-global';
import jssNested from 'jss-plugin-nested';
import jssCamelCase from 'jss-plugin-camel-case';
import jssDefaultUnit from 'jss-plugin-default-unit';
import jssVendorPrefixer from 'jss-plugin-vendor-prefixer';
import jssPropsSort from 'jss-plugin-props-sort';
import { lwTheme } from './theme';

type StylesFn = (theme: ThemeType) => Record<string, any>;

export interface StyleDefinition<T extends string = string, N extends string = string> {
  name: N;
  styles: StylesFn;
  options?: { stylePriority?: number };
  nameProxy: any;
}

const jss = jssCreate({
  plugins: [
    jssGlobal(),
    jssNested(),
    jssCamelCase(),
    jssDefaultUnit(),
    jssVendorPrefixer(),
    jssPropsSort(),
  ],
});

const mountedStyles = new Set<string>();

function classNameProxy<T extends string>(prefix: string): Record<T, string> {
  return new Proxy({} as any, {
    get(_obj: any, prop: any) {
      if (typeof prop === "string") return prefix + prop;
      return prefix + "invalid";
    },
  });
}

export function defineStyles<T extends string, N extends string>(
  name: N,
  styles: (theme: ThemeType) => Record<T, any>,
  options?: { stylePriority?: number }
): StyleDefinition<T, N> {
  return {
    name,
    styles: styles as StylesFn,
    options,
    nameProxy: null,
  };
}

export function useStyles<T extends string>(styles: StyleDefinition<T>): Record<T, string> {
  useLayoutEffect(() => {
    if (!mountedStyles.has(styles.name)) {
      mountedStyles.add(styles.name);
      const sheets = new SheetsRegistry();
      const sheet = jss.createStyleSheet(styles.styles(lwTheme), {
        generateId: (rule) => {
          if (rule.type === "keyframes") return (rule as any).name;
          return `${styles.name}-${rule.key}`;
        },
      });
      sheets.add(sheet);
      const styleNode = document.createElement("style");
      styleNode.setAttribute("data-name", styles.name);
      styleNode.textContent = sheets.toString();
      document.head.appendChild(styleNode);
    }
  }, [styles]);

  if (!styles.nameProxy) {
    styles.nameProxy = classNameProxy(styles.name + "-");
  }
  return styles.nameProxy;
}

export function getClassName(
  stylesName: string,
  className: string
): string {
  return `${stylesName}-${className}`;
}

export function withStyles<T extends { classes: any }>(
  styles: StyleDefinition,
  Component: React.ComponentType<T>
) {
  return forwardRef(function WithStylesHoc(props: any, ref: any) {
    const classes = useStyles(styles);
    return <Component ref={ref} {...props} classes={classes} />;
  }) as any;
}
