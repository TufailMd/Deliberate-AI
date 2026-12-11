
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function App() {
  return (
    <main className="min-h-screen bg-slate-950 p-8 text-white flex items-center justify-center">
      <Card className="w-full max-w-lg border-slate-800 bg-slate-900 text-white">
        <CardHeader>
          <div className="flex justify-between items-center">
            <Badge className="bg-indigo-500">
              AI Learning Platform
            </Badge>
            <span className="text-sm text-slate-400">
              PS-01
            </span>
          </div>

          <CardTitle className="text-3xl">
            Deliberate AI
          </CardTitle>

          <CardDescription className="text-slate-400">
            Learn smarter. Understand deeper.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <p className="mb-5 text-slate-300">
            Your personal AI tutor, built around
            your own study material.
          </p>

          <Button className="w-full">
            Start Learning
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}

export default App;
