import { availableNavigationItems } from "@/config/navigation";
import "./index.css";

export function FooterNavigation() {
  return (
    <nav
      aria-labelledby="footer-navigation-title"
      className="site-footer-navigation"
    >
      <h2 id="footer-navigation-title">Navegação</h2>
      <ul role="list">
        {availableNavigationItems.map((item) => (
          <li key={item.href}>
            <a href={`/${item.href}`}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
