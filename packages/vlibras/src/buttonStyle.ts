import type { ButtonStyle } from './types';

/** The CSS custom property of each key of `ButtonStyle`. */
export const BUTTON_STYLE_PROPERTIES: Readonly<
  Record<keyof ButtonStyle, string>
> = Object.freeze({
  outline: '--vlibras-btn-outline',
  focusVisibleOutline: '--vlibras-btn-focus-visible-outline',
  focusVisibleShadow: '--vlibras-btn-focus-visible-shadow',
  hoverFilter: '--vlibras-btn-hover-filter',
});

/**
 * The CSS custom properties of a button style, for the keys that have a
 * value.
 *
 * @param style The button style of the settings.
 * @returns A map from property name to value.
 */
export function cssVariables(style: ButtonStyle = {}): Record<string, string> {
  const variables: Record<string, string> = {};
  for (const [key, property] of Object.entries(BUTTON_STYLE_PROPERTIES)) {
    const value = style[key as keyof ButtonStyle];
    if (value) {
      variables[property] = value;
    }
  }
  return variables;
}

/**
 * Set the CSS custom properties of a button style on an element. The
 * VLibras documentation asks for them on an element that contains the
 * widget: the default is the `<html>` element.
 *
 * Properties of the style without a value are removed, so a style that
 * changes leaves nothing behind.
 *
 * @param style The button style of the settings.
 * @param element The element to set them on.
 */
export function applyButtonStyle(
  style: ButtonStyle = {},
  element: HTMLElement = document.documentElement,
): void {
  const variables = cssVariables(style);
  for (const property of Object.values(BUTTON_STYLE_PROPERTIES)) {
    if (property in variables) {
      element.style.setProperty(property, variables[property]);
    } else {
      element.style.removeProperty(property);
    }
  }
}
