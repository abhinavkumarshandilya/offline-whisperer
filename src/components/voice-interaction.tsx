"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mic, Square, Loader2, Bot, User, Play, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { transcribeAudioLocally } from "@/ai/flows/transcribe-audio-locally";
import { generateResponse } from "@/ai/flows/generate-response";
import { synthesizeSpeech } from "@/ai/flows/synthesize-speech";
import { LatencyDisplay } from "./latency-display";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type Status = "idle" | "recording" | "processing" | "speaking";

const IS_API_CONFIGURED = process.env.NEXT_PUBLIC_IS_API_CONFIGURED === 'true';

export function VoiceInteraction() {
  const [status, setStatus] = useState<Status>("idle");
  const [userTranscript, setUserTranscript] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [latencies, setLatencies] = useState<{
    stt: number;
    api: number;
    tts: number;
    total: number;
  } | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { toast } = useToast();

  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.onended = () => setStatus("idle");
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        processAudio(audioBlob);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorderRef.current.start();
      setStatus("recording");
      setUserTranscript("");
      setAiResponse("");
      setAudioUrl(null);
      setLatencies(null);

    } catch (error) {
      console.error("Error accessing microphone:", error);
      toast({
        variant: "destructive",
        title: "Microphone Error",
        description: "Could not access the microphone. Please check your browser permissions.",
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && status === "recording") {
      mediaRecorderRef.current.stop();
      setStatus("processing");
    }
  };

  const processAudio = async (audioBlob: Blob) => {
    const reader = new FileReader();
    reader.readAsDataURL(audioBlob);
    reader.onloadend = async () => {
      const base64Audio = reader.result as string;
      if (!base64Audio) return;

      const totalStartTime = performance.now();
      let sttTime = 0, apiTime = 0, ttsTime = 0;

      try {
        // STT
        let startTime = performance.now();
        const { transcription } = await transcribeAudioLocally({ audioDataUri: base64Audio });
        sttTime = performance.now() - startTime;
        setUserTranscript(transcription);

        // LLM
        startTime = performance.now();
        const { response } = await generateResponse({ transcription });
        apiTime = performance.now() - startTime;
        setAiResponse(response);

        // TTS
        startTime = performance.now();
        const { audioDataUri } = await synthesizeSpeech({ text: response });
        ttsTime = performance.now() - startTime;
        setAudioUrl(audioDataUri);

        const totalTime = performance.now() - totalStartTime;
        setLatencies({ stt: sttTime, api: apiTime, tts: ttsTime, total: totalTime });
        
        setStatus("speaking");
        if (audioRef.current && audioDataUri) {
          audioRef.current.src = audioDataUri;
          audioRef.current.play().catch(e => {
             console.error("Error playing audio:", e);
             setStatus("idle");
          });
        } else {
           setStatus("idle");
        }
      } catch (error) {
        console.error("Error during AI processing:", error);
        toast({
          variant: "destructive",
          title: "Processing Error",
          description: "An error occurred during processing. Please try again.",
        });
        setStatus("idle");
      }
    };
  };

  const getButtonState = () => {
    switch (status) {
      case "recording":
        return { icon: <Square className="size-8" />, text: "Stop Recording", onClick: stopRecording, variant: "destructive" as const };
      case "processing":
        return { icon: <Loader2 className="size-8 animate-spin" />, text: "Processing...", onClick: () => {}, disabled: true };
      case "speaking":
        return { icon: <Bot className="size-8" />, text: "Assistant Speaking...", onClick: () => {}, disabled: true };
      case "idle":
      default:
        return { icon: <Mic className="size-8" />, text: "Start Recording", onClick: startRecording };
    }
  };

  const { icon, text, onClick, variant, disabled } = getButtonState();

  return (
    <div className="space-y-6">
       {!IS_API_CONFIGURED && (
         <Alert>
           <AlertTriangle className="h-4 w-4" />
           <AlertTitle>Demo Mode</AlertTitle>
           <AlertDescription>
             The AI is currently running in an offline demo mode. To enable live responses, please add your Gemini API key to the <code>.env</code> file.
           </AlertDescription>
         </Alert>
       )}
      <div className="flex flex-col items-center justify-center space-y-4">
        <Button
          onClick={onClick}
          variant={variant || "default"}
          disabled={disabled}
          className="h-24 w-24 rounded-full p-0 flex flex-col items-center justify-center shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105"
          aria-label={text}
        >
          {icon}
        </Button>
        <p className="text-sm text-muted-foreground">{text}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className={userTranscript ? 'opacity-100' : 'opacity-50'}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-medium flex items-center gap-2"><User className="size-4" /> You said:</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground h-20 overflow-y-auto">{userTranscript || "..."}</p>
          </CardContent>
        </Card>
        <Card className={aiResponse ? 'opacity-100' : 'opacity-50'}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-medium flex items-center gap-2"><Bot className="size-4" /> Assistant says:</CardTitle>
             {audioUrl && status !== 'speaking' && (
              <Button size="icon" variant="ghost" onClick={() => audioRef.current?.play()}>
                <Play className="size-4" />
              </Button>
            )}
          </CardHeader>
          <CardContent>
            <p className="text-foreground h-20 overflow-y-auto">{aiResponse || "..."}</p>
          </CardContent>
        </Card>
      </div>

      <LatencyDisplay latencies={latencies} />
    </div>
  );
}
