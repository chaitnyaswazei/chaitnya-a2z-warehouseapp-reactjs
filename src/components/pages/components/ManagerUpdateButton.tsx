import { Button } from "../../ui/button";

interface ManagerUpdateButtonProps {
  onUpdate?: () => void;
}

export function ManagerUpdateButton({ onUpdate }: ManagerUpdateButtonProps) {
  const handleClick = () => {
    console.log('Manager Update button clicked');
    onUpdate?.();
  };

  return (
    <Button 
      variant="outline" 
      size="sm" 
      className="border-red-200 dark:border-red-800 text-red-700 hover:bg-transparent dark:bg-red-950/20 dark:hover:bg-red-950/20 dark:bg-red-950/20 px-1.5 py-1 h-6 text-xs w-16"
      onClick={handleClick}
    >
      <span className="hidden sm:inline">Update</span>
    </Button>
  );
}
