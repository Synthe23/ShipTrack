import './App.css'
import AppRoutes from "./routes/AppRoutes.jsx";

function App() {
  return (
    <div className="min-h-screen bg-background text-primary font-mono">
      <h1 className="text-2xl font-semibold">
        ShipFlow
      </h1>
      <AppRoutes />
    </div>
  );
}

export default App;