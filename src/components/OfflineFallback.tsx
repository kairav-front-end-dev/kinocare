import { WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";

export function OfflineFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center">
            <WifiOff className="h-10 w-10 text-muted-foreground" />
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">You're Offline</h1>
          <p className="text-muted-foreground">
            It looks like you've lost your internet connection. Please check your network and try again.
          </p>
        </div>
        <div className="bg-muted p-4 rounded-lg">
          <h3 className="font-semibold mb-2">You can still:</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• View previously loaded pages</li>
            <li>• Call us at 099862 74264</li>
            <li>• Visit us at Neminath Society, 10, opposite pinakin society, near shantivan, Ahmedabad, Gujarat 380007</li>
          </ul>
        </div>
        <Button
          onClick={() => window.location.reload()}
          className="w-full bg-secondary hover:bg-secondary-hover"
        >
          Try Again
        </Button>
      </div>
    </div>
  );
}
