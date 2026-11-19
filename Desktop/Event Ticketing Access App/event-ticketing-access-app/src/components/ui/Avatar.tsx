import MuiAvatar, { type AvatarProps } from "@mui/material/Avatar";
import type { UiSize } from "@/types/ui";

export type UserAvatarProps = Omit<AvatarProps, "src" | "alt" | "children"> & {
  name: string;
  src?: string;
  size?: UiSize | number;
};

const sizeInPixels: Record<UiSize, number> = {
  small: 32,
  medium: 40,
  large: 56,
};

function getInitials(name: string) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return initials || "?";
}

/** User avatar with automatic initials when no image is available. */
export function UserAvatar({
  name,
  src,
  size = "medium",
  sx,
  ...props
}: UserAvatarProps) {
  const dimension = typeof size === "number" ? size : sizeInPixels[size];

  return (
    <MuiAvatar
      src={src}
      alt={name}
      sx={{
        width: dimension,
        height: dimension,
        fontSize: Math.max(12, Math.round(dimension * 0.36)),
        backgroundColor: "primary.light",
        color: "primary.dark",
        fontWeight: 600,
        ...sx,
      }}
      {...props}
    >
      {getInitials(name)}
    </MuiAvatar>
  );
}
