import Calculator from "./components/Calculator";
import ThemeToggle from "./components/ThemeToggle";

export default function Home() {
  return (
    <main className="
      min-h-screen
      flex flex-col items-center justify-center 
      bg-gradient-to-br from-blue-100 to-blue-300
      dark:from-gray-900 dark:to-black
      transition
      p-6
    ">
      <ThemeToggle />
      <div className="mt-6">
        <Calculator />
      </div>
    </main>
  );
}
