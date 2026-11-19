import MuiAvatarGroup, {
  type AvatarGroupProps,
} from "@mui/material/AvatarGroup";

export type UserAvatarGroupProps = AvatarGroupProps;

/** Groups user avatars and collapses overflow into a +N indicator. */
export function UserAvatarGroup({
  max = 4,
  spacing = "small",
  ...props
}: UserAvatarGroupProps) {
  return <MuiAvatarGroup max={max} spacing={spacing} {...props} />;
}
