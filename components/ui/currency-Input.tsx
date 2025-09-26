import { Input } from "@/components/ui/input";
import { useState } from "react";

export const CurrencyInput = ({ value, onChange }: { value: number; onChange: (value: number) => void }) => {
  const [displayValue, setDisplayValue] = useState(value === 0 ? "" : value.toFixed(2));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    
    // Permite campo vazio
    if (inputValue === "") {
      setDisplayValue("");
      onChange(0);
      return;
    }
    
    // Aceita números e ponto decimal
    if (/^\d*\.?\d{0,2}$/.test(inputValue)) {
      setDisplayValue(inputValue);
      const numericValue = parseFloat(inputValue) || 0;
      onChange(numericValue);
    }
  };

  return (
    <Input
      type="text"
      inputMode="decimal"
      value={displayValue}
      onChange={handleChange}
      placeholder="0,00"
    />
  );
};