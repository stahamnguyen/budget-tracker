import { useState } from "react";

function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-foreground">
          Budget Tracker Theme Test
        </h1>

        <button
          onClick={toggleTheme}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"
        >
          Toggle {isDark ? "Light" : "Dark"} Mode
        </button>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-card border border-border rounded-lg">
            <h2 className="text-xl font-semibold text-card-foreground mb-2">
              Card Component
            </h2>
            <p className="text-muted-foreground">
              This is muted text on a card
            </p>
          </div>

          <div className="p-4 bg-secondary rounded-lg">
            <h2 className="text-xl font-semibold text-secondary-foreground mb-2">
              Secondary
            </h2>
            <p className="text-muted-foreground">
              Secondary background example
            </p>
          </div>

          <div className="p-4 bg-accent rounded-lg">
            <h2 className="text-xl font-semibold text-accent-foreground mb-2">
              Accent
            </h2>
            <p className="text-muted-foreground">Accent background example</p>
          </div>

          <div className="p-4 bg-destructive rounded-lg">
            <h2 className="text-xl font-semibold text-destructive-foreground mb-2">
              Destructive
            </h2>
            <p className="text-destructive-foreground">
              Error or delete actions
            </p>
          </div>
        </div>

        <div className="p-4 bg-muted rounded-lg">
          <h2 className="text-xl font-semibold text-foreground mb-2">
            Muted Background
          </h2>
          <p className="text-muted-foreground">
            This text has muted foreground color
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
