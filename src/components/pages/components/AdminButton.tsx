import { Button } from "../../ui/button";

interface AdminButtonProps {
  onAdminAction?: () => void;
}

export function AdminButton({ onAdminAction }: AdminButtonProps) {
  const handleClick = () => {
    console.log('Admin button clicked');
    onAdminAction?.();
  };

  return (
    <Button 
      size="sm" 
      className="bg-gradient-to-r from-red-500 to-rose-500 hover:opacity-90 text-white px-1.5 py-1 h-6 text-xs w-16"
      onClick={handleClick}
    >
      <span className="hidden sm:inline">Admin</span>
    </Button>
  );
}
