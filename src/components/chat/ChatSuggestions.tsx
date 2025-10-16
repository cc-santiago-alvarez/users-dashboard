import React from 'react';
import { Button } from '@/components/ui/button';
import { BarChart3, Users, TrendingUp, Building2, MapPin, DollarSign } from 'lucide-react';

interface ChatSuggestionsProps {
  onSuggestionClick: (suggestion: string) => void;
  disabled?: boolean;
}

const SUGGESTIONS = [
  {
    text: "¿Cuántos usuarios activos tenemos en total?",
    icon: Users,
    category: "usuarios"
  },
  {
    text: "Muéstrame la distribución de usuarios por ciudades",
    icon: MapPin,
    category: "geografía"
  },
  {
    text: "¿Cuáles son las agencias con más empleados?",
    icon: Building2,
    category: "organización"
  },
  {
    text: "¿Cuál es el salario promedio de los empleados?",
    icon: DollarSign,
    category: "compensación"
  },
  {
    text: "Analiza las tendencias de crecimiento de usuarios",
    icon: TrendingUp,
    category: "tendencias"
  },
  {
    text: "Resume los KPIs más importantes del dashboard",
    icon: BarChart3,
    category: "métricas"
  }
];

export const ChatSuggestions: React.FC<ChatSuggestionsProps> = ({ 
  onSuggestionClick, 
  disabled = false 
}) => {
  return (
    <div className="space-y-2">
      <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
        💡 Sugerencias de preguntas:
      </p>
      <div className="grid grid-cols-1 gap-1">
        {SUGGESTIONS.map((suggestion, index) => {
          const Icon = suggestion.icon;
          return (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              onClick={() => onSuggestionClick(suggestion.text)}
              disabled={disabled}
              className="justify-start text-left h-auto p-2 text-xs text-gray-600 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-700 dark:hover:text-green-400"
            >
              <Icon className="h-3 w-3 mr-2 flex-shrink-0" />
              <span className="truncate">{suggestion.text}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
};
