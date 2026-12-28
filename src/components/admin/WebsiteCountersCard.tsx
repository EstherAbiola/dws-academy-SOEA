import { useEffect, useState } from "react";
import { toast } from "sonner";
import api from "@/api/axios";
import { errorMessage } from "@/api/programmes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/**
 * Admin → Analytics: the two IDs that switch on Google Analytics and the Meta
 * pixel on the website. Empty means that tool is off.
 */
const WebsiteCountersCard = () => {
  const [ids, setIds] = useState({ gaMeasurementId: "", metaPixelId: "" });
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .get("/api/settings/admin")
      .then((r) => setIds({ gaMeasurementId: r.data?.gaMeasurementId || "", metaPixelId: r.data?.metaPixelId || "" }))
      .catch(() => undefined)
      .finally(() => setLoaded(true));
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      const r = await api.put("/api/settings/admin", ids);
      setIds({ gaMeasurementId: r.data.gaMeasurementId || "", metaPixelId: r.data.metaPixelId || "" });
      toast.success("Saved. The website picks this up within 5 minutes.");
    } catch (err) {
      toast.error(errorMessage(err, "Could not save"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Website visitors (Google Analytics and Meta pixel)</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Paste the IDs from your Google Analytics and Meta accounts to start counting visitors, where they come from
          and how many sign up. Visitors are asked to accept cookies first. Leave a box empty to turn that tool off.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="ga-id">Google Analytics measurement ID</Label>
            <Input
              id="ga-id"
              placeholder="G-XXXXXXXXXX"
              value={ids.gaMeasurementId}
              disabled={!loaded}
              onChange={(e) => setIds((v) => ({ ...v, gaMeasurementId: e.target.value }))}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="pixel-id">Meta pixel ID</Label>
            <Input
              id="pixel-id"
              inputMode="numeric"
              placeholder="15 or 16 numbers"
              value={ids.metaPixelId}
              disabled={!loaded}
              onChange={(e) => setIds((v) => ({ ...v, metaPixelId: e.target.value }))}
            />
          </div>
        </div>
        <Button onClick={save} disabled={saving || !loaded} className="font-bold">
          {saving ? "Saving…" : "Save"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default WebsiteCountersCard;
