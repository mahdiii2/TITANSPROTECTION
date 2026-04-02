import type { ReactNode } from "react";

type IconProps = {
  className?: string;
  title?: string;
};

function Svg({
  children,
  className,
  title,
  viewBox = "0 0 24 24",
}: {
  children: ReactNode;
  className?: string;
  title?: string;
  viewBox?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      className={className ?? "h-5 w-5"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export function IconShield({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M12 2.5c3.5 2.1 6.6 2.7 8.5 3.1v7.2c0 4.9-3.3 8.5-8.5 9.7-5.2-1.2-8.5-4.8-8.5-9.7V5.6C5.4 5.2 8.5 4.6 12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M8.2 12.1 10.9 15l5-6.3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconBolt({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M13.3 2 5 13.2h6.2L10.7 22 19 10.8h-6.2L13.3 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconBadge({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M12 2.6 20 6v7.1c0 4.5-3 7.9-8 8.9-5-1-8-4.4-8-8.9V6l8-3.4Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M9.3 12.2 11 14l3.7-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconUsers({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M16.6 20.4c0-2.5-2-4.4-4.6-4.4s-4.6 1.9-4.6 4.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12 12.9c2 0 3.6-1.6 3.6-3.6S14 5.7 12 5.7 8.4 7.3 8.4 9.3s1.6 3.6 3.6 3.6Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M19.6 20.4c0-2-1.3-3.7-3.2-4.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M16.8 6.3c1.7.6 2.7 2.4 2.1 4.1-.3 1-1.1 1.8-2.1 2.1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function IconPhone({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M8.2 3.4h2.1c.6 0 1.1.4 1.2 1l.6 3c.1.6-.2 1.2-.7 1.4l-1.7.9c1.2 2.4 3.1 4.3 5.5 5.5l.9-1.7c.3-.5.8-.8 1.4-.7l3 .6c.6.1 1 .6 1 1.2v2.1c0 .7-.5 1.2-1.2 1.3-8.6.9-16-6.5-15.1-15.1.1-.7.6-1.2 1.3-1.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconMail({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M4.2 7.2c0-1 .8-1.8 1.8-1.8h12c1 0 1.8.8 1.8 1.8v9.6c0 1-.8 1.8-1.8 1.8H6c-1 0-1.8-.8-1.8-1.8V7.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="m5 7.9 7 5.3 7-5.3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function IconPin({ className, title }: IconProps) {
  return (
    <Svg className={className} title={title}>
      <path
        d="M12 22s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </Svg>
  );
}

