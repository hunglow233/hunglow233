type Live = {
  ctx: AudioContext;
  osc: OscillatorNode;
  osc2: OscillatorNode;
  stop: () => void;
};

let live: Live | null = null;

export function startDrone(hz: number) {
  stopDrone();
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = hz;
  osc2.type = "triangle";
  osc2.frequency.value = hz * 1.5;
  filter.type = "lowpass";
  filter.frequency.value = 220;
  gain.gain.value = 0.03;
  osc.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  void ctx.resume();
  osc.start();
  osc2.start();
  let stopped = false;
  live = {
    ctx,
    osc,
    osc2,
    stop() {
      if (stopped) return;
      stopped = true;
      try {
        osc.stop();
        osc2.stop();
      } catch {
        /* already stopped */
      }
      void ctx.close();
    },
  };
}

export function setDroneHz(hz: number) {
  if (!live) {
    startDrone(hz);
    return;
  }
  const now = live.ctx.currentTime;
  live.osc.frequency.setTargetAtTime(hz, now, 0.05);
  live.osc2.frequency.setTargetAtTime(hz * 1.5, now, 0.05);
}

export function stopDrone() {
  live?.stop();
  live = null;
}
