import type { Root, Element, Text } from "hast";
import type { Plugin } from "unified";

/**
 * Rehype plugin to transform GitHub-style blockquote alerts
 * ([!NOTE], [!TIP], [!IMPORTANT], [!WARNING], [!CAUTION])
 * into styled divs.
 */
const rehypeAlerts: Plugin<[], Root> = () => {
  return (tree: Root) => {
    visit(tree);
  };
};

const ALERT_TYPES = ["NOTE", "TIP", "IMPORTANT", "WARNING", "CAUTION"];

function visit(node: Root | Element) {
  if (!("children" in node)) return;

  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (child.type === "element") {
      if (child.tagName === "blockquote") {
        const alertType = getAlertType(child);
        if (alertType) {
          node.children[i] = transformAlert(child, alertType);
        }
      }
      visit(child);
    }
  }
}

function getAlertType(blockquote: Element): string | null {
  // Look for first paragraph containing [!TYPE]
  for (const child of blockquote.children) {
    if (child.type === "element" && child.tagName === "p") {
      const text = getTextContent(child);
      for (const type of ALERT_TYPES) {
        if (text.startsWith(`[!${type}]`)) {
          return type;
        }
      }
    }
    // Skip whitespace text nodes
    if (child.type === "text" && child.value.trim() === "") continue;
    break;
  }
  return null;
}

function getTextContent(node: Element | Text): string {
  if (node.type === "text") return node.value;
  if ("children" in node) {
    return node.children.map((c) => getTextContent(c as Element | Text)).join("");
  }
  return "";
}

function transformAlert(blockquote: Element, alertType: string): Element {
  const typeLower = alertType.toLowerCase();

  // Remove [!TYPE] from the first paragraph
  const children = [...blockquote.children];
  for (let i = 0; i < children.length; i++) {
    const child = children[i];
    if (child.type === "element" && child.tagName === "p") {
      removeAlertPrefix(child, alertType);
      // If first paragraph is now empty, remove it
      if (isEmptyElement(child)) {
        children.splice(i, 1);
      }
      break;
    }
  }

  // Build the title element
  const title: Element = {
    type: "element",
    tagName: "div",
    properties: { className: ["markdown-alert-title"] },
    children: [{ type: "text", value: alertType.charAt(0) + alertType.slice(1).toLowerCase() }],
  };

  return {
    type: "element",
    tagName: "div",
    properties: {
      className: ["markdown-alert", `markdown-alert-${typeLower}`],
    },
    children: [title, ...children],
  };
}

function removeAlertPrefix(p: Element, alertType: string) {
  const prefix = `[!${alertType}]`;
  for (let i = 0; i < p.children.length; i++) {
    const child = p.children[i];
    if (child.type === "text") {
      const idx = child.value.indexOf(prefix);
      if (idx !== -1) {
        child.value = child.value.slice(idx + prefix.length).replace(/^\n?/, "");
        if (child.value === "") {
          p.children.splice(i, 1);
        }
        return;
      }
    }
  }
}

function isEmptyElement(el: Element): boolean {
  return el.children.every(
    (c) => c.type === "text" && c.value.trim() === ""
  );
}

export default rehypeAlerts;
