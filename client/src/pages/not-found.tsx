import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50">
      <Card className="w-full max-w-md mx-4 shadow-xl border-none">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2 text-destructive font-display text-2xl items-center justify-center">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1>404 Page Not Found</h1>
          </div>

          <p className="mt-4 text-center text-muted-foreground font-comic">
            Looks like you wandered off the pitch! The referee has called a foul.
          </p>

          <div className="mt-8 flex justify-center">
            <Link href="/">
              <a className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-red-200">
                Return to Stadium
              </a>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
