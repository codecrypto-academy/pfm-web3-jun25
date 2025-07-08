import { title } from "./primitives";

interface WelcomeHeaderProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export const WelcomeHeader = ({ 
  title: customTitle = "🚀 Bienvenido a la App Web3 de trazabilidad de productos",
  subtitle: customSubtitle = "Esta aplicación necesita que conectes tu wallet de MetaMask para acceder a todas las funcionalidades disponibles.",
  className = "max-w-2xl mx-auto"
}: WelcomeHeaderProps) => {
  return (
    <div className={`text-center ${className}`}>
      <h1 className="text-4xl font-bold mb-4">
        {customTitle}
      </h1>
      <p className="text-lg text-default-600 max-w-2xl mx-auto">
        {customSubtitle}
      </p>
    </div>
  );
}; 