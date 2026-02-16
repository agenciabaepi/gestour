import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-muted/30">
      <h1 className="text-3xl font-bold">Gestur</h1>
      <p className="text-muted-foreground">
        Gestão de passeios de barco
      </p>
      <Button asChild>
        <Link href="/app">Acessar o sistema</Link>
      </Button>
    </div>
  );
}
