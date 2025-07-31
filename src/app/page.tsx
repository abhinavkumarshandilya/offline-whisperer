import { VoiceInteraction } from "@/components/voice-interaction";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-8">
      <div className="w-full max-w-3xl space-y-8">
        <header className="text-center">
          <h1 className="text-4xl sm:text-5xl font-headline font-bold text-foreground mb-2">
            Offline Whisperer
          </h1>
          <p className="text-lg text-muted-foreground">
            Your personal voice assistant. Press the button and start talking.
          </p>
        </header>
        <Card className="shadow-2xl rounded-xl">
          <CardContent className="p-6 sm:p-8">
            <VoiceInteraction />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
