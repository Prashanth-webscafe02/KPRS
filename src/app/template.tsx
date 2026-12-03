// Page transition: the template remounts on every navigation, so its wrapper
// replays a short CSS entrance (see .pt in styles/chrome.css). Header and footer
// live in the layout and stay put. Reduced motion: no movement.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="pt">{children}</div>;
}
