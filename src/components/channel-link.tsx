"use client";

import { useSyncExternalStore, type AnchorHTMLAttributes, type SyntheticEvent } from "react";
import type { ContactChannel } from "@/data/profile";
import { reveal } from "@/lib/obfuscate";

/** Placeholder href for protected channels until a visitor interacts. */
const PLACEHOLDER_HREF = "/#contact";

/** Whether the channel opens in a new tab. */
export function isExternal(c: ContactChannel): boolean {
  if (c.protected) return c.id === "whatsapp" || c.id === "signal";
  return c.href.startsWith("http");
}

/** Decoded clipboard value, or undefined when the channel has none. */
export function channelCopy(c: ContactChannel): string | undefined {
  if (!c.copy) return undefined;
  return c.protected ? reveal(c.copy) : c.copy;
}

const noopSubscribe = () => () => {};

/**
 * Text to show for a channel. Protected channels with a fallbackDisplay render
 * the fallback on the server and the decoded value in the browser.
 */
export function useChannelDisplay(c: ContactChannel): string {
  const hidden = Boolean(c.protected && c.fallbackDisplay);
  return useSyncExternalStore(
    noopSubscribe,
    () => (hidden ? reveal(c.display) : c.display),
    () => (hidden ? c.fallbackDisplay! : c.display),
  );
}

type ChannelLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  channel: ContactChannel;
};

/**
 * <a> for a contact channel. Protected channels start with a harmless href and
 * swap in the decoded one on the first hover, focus, touch or click.
 */
export function ChannelLink({ channel: c, onClick, onPointerEnter, onFocus, onTouchStart, ...props }: ChannelLinkProps) {
  const external = isExternal(c);

  function arm(e: SyntheticEvent<HTMLAnchorElement>) {
    if (c.protected) e.currentTarget.href = reveal(c.href);
  }

  return (
    <a
      {...props}
      href={c.protected ? PLACEHOLDER_HREF : c.href}
      target={external ? "_blank" : props.target}
      rel={external ? "noreferrer" : props.rel}
      onPointerEnter={(e) => {
        arm(e);
        onPointerEnter?.(e);
      }}
      onFocus={(e) => {
        arm(e);
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        arm(e);
        onTouchStart?.(e);
      }}
      onClick={(e) => {
        arm(e);
        onClick?.(e);
      }}
    />
  );
}
