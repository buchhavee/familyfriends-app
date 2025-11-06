import IconLogo from "./IconLogo";
import IconNotifications from "./IconNotifications";

export default function Header() {
  return (
    <header className="flex items-center justify-between w-full px-5 py-4 min-h-[60px]">
      <IconLogo />
      <IconNotifications />
    </header>
  );
}
