import { NavLink } from "react-router-dom";
import { Home, MessageCircle, Wind, BookOpen, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/chat", icon: MessageCircle, label: "Chat" },
  { to: "/breathe", icon: Wind, label: "Breathe" },
  { to: "/journal", icon: BookOpen, label: "Journal" },
];

export function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-64 border-r bg-sidebar p-4 gap-2">
      <div className="flex items-center gap-2 px-3 py-4 mb-4">
        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
          <Heart className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="font-semibold text-foreground text-lg leading-tight">MindfulAI</h1>
          <p className="text-xs text-muted-foreground">Wellness Coach</p>
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )
            }
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto p-3 rounded-lg bg-primary/5 border border-primary/10">
        <p className="text-xs text-muted-foreground leading-relaxed">
          Remember: This is an AI companion, not a substitute for professional mental health care. If you're in crisis, please call <strong>988</strong>.
        </p>
      </div>
    </aside>
  );
}
