import { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";
import { Card, CardContent } from "../../ui/card";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface SuccessConfirmationProps {
  itemName?: string;
}

export function SuccessConfirmation({ itemName }: SuccessConfirmationProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="h-full flex flex-col items-center justify-center space-y-6 p-8">
      <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center animate-pulse">
        <CheckCircle className="h-8 w-8 text-white" />
      </div>
      <div className="text-center space-y-2">
        <h3 className="text-lg font-semibold text-green-900">Item Found!</h3>
        <p className="text-green-700">Great job finding the item location!</p>
      </div>
      <Card className="w-full max-w-md border-green-200 dark:border-green-800 bg-transparent dark:bg-green-950/20">
        <CardContent className="p-4 text-center">
          <p className="text-sm text-green-800 dark:text-green-400">
            {itemName ? (
              <>Location confirmed for <strong>{itemName}</strong>. Task completed successfully!</>
            ) : (
              "Location confirmed. Task completed successfully!"
            )}
          </p>
        </CardContent>
      </Card>
    </div>
    </AsyncDataContainer>
  );
}
