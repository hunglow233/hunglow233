import { TRACKS } from "@/launcher/catalog";
import { setDroneHz, startDrone, stopDrone } from "@/launcher/audio";
import { useLauncher } from "@/launcher/store";

function trackHz(id: string) {
  return TRACKS.find((t) => t.id === id)?.hz ?? TRACKS[0]!.hz;
}

export function pauseChoir() {
  stopDrone();
  useLauncher.getState().setPlaying(false);
}

export function toggleChoir() {
  const s = useLauncher.getState();
  if (s.playing) {
    pauseChoir();
    return;
  }
  if (!s.chorus) return;
  startDrone(trackHz(s.trackId));
  s.setPlaying(true);
}

export function playTrack(id: string) {
  const s = useLauncher.getState();
  s.setTrack(id);
  if (!s.chorus) {
    s.setPlaying(false);
    stopDrone();
    return;
  }
  if (s.playing) setDroneHz(trackHz(id));
  else startDrone(trackHz(id));
  s.setPlaying(true);
}

export function stepTrack(dir: -1 | 1) {
  const s = useLauncher.getState();
  const i = TRACKS.findIndex((t) => t.id === s.trackId);
  const n = TRACKS[(i + dir + TRACKS.length) % TRACKS.length]!;
  playTrack(n.id);
}

export function tickChoir() {
  const s = useLauncher.getState();
  if (!s.playing) return;
  const next = s.progress + 1 / 48;
  if (next >= 1) {
    const i = TRACKS.findIndex((t) => t.id === s.trackId);
    const n = TRACKS[(i + 1) % TRACKS.length]!;
    s.setTrack(n.id);
    if (s.chorus) setDroneHz(n.hz);
    return;
  }
  s.setProgress(next);
}
