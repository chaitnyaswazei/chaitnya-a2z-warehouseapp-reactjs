import { Button } from "../../ui/button";

interface ManagerManageButtonProps {
  onManage?: () => void;
}

export function ManagerManageButton({ onManage }: ManagerManageButtonProps) {
  const handleClick = () => {
    console.log('Manager Manage button clicked');
    onManage?.();
  };

  return (
    <Button 
      size="sm" 
      className="bg-gradient-to-r from-red-500 to-rose-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16"
      onClick={handleClick}
    >
      <span className="hidden sm:inline">Manage</span>
    </Button>
  );
}
