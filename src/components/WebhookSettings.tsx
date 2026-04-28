import { useState } from "react";
import { z } from "zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { Link2, Pencil, ShieldCheck } from "lucide-react";

const urlSchema = z.string().trim().url({ message: "Please paste a valid link starting with https://" }).max(500);

interface WebhookSettingsProps {
  webhookUrl: string;
  onChange: (url: string) => void;
}

export const WebhookSettings = ({ webhookUrl, onChange }: WebhookSettingsProps) => {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(webhookUrl);
  const [error, setError] = useState<string | null>(null);

  const masked = webhookUrl.replace(/(.{32}).+(.{12})/, "$1••••••••$2");

  const handleSave = () => {
    const result = urlSchema.safeParse(draft);
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }
    onChange(result.data);
    setError(null);
    setOpen(false);
    toast({ title: "Coach link updated", description: "Your chatbot is now connected to the new address." });
  };

  return (
    <section id="settings" className="container py-20 md:py-28">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
            <ShieldCheck className="w-4 h-4" /> Coach Settings
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-4">Manage your coach connection</h2>
          <p className="text-muted-foreground mt-3 text-lg">
            This is the secure address that powers your in-app coach. You can swap it anytime — no tech skills needed.
          </p>
        </div>

        <Card className="p-6 md:p-8 shadow-card border-border/60 rounded-2xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-hero flex items-center justify-center shrink-0 shadow-soft">
              <Link2 className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-display text-xl font-semibold">Active coach link</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Think of this like the mailing address your coach lives at.
              </p>
              <div className="bg-muted rounded-xl p-4 font-mono text-sm break-all text-muted-foreground">
                {masked}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Button
              size="lg"
              variant="hero"
              className="flex-1"
              onClick={() => {
                setDraft(webhookUrl);
                setError(null);
                setOpen(true);
              }}
            >
              <Pencil className="w-4 h-4 mr-2" /> Replace coach link
            </Button>
          </div>

          <p className="text-xs text-muted-foreground mt-4">
            We never share this link. It only lives in your browser and connects you to your personal coach.
          </p>
        </Card>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">Replace your coach link</DialogTitle>
            <DialogDescription>
              Paste the new address you were given. We'll reconnect your chat instantly.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 py-2">
            <Label htmlFor="webhook">New coach link</Label>
            <Input
              id="webhook"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="https://…"
              maxLength={500}
              className="font-mono text-sm"
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="hero" onClick={handleSave}>Save & reconnect</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};
