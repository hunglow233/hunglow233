type Live = {
  ctx: AudioContext;
  oscs: OscillatorNode[];
  stop: () => void;
};

let live: Live | null = null;

function partial(ctx: AudioContext, type: OscillatorType, hz: number, into: AudioNode) {
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.value = hz;
  osc.connect(into);
  return osc;
}

export function startDrone(hz: number) {
  stopDrone();
  const ctx = new AudioContext();
  const low = ctx.createGain();
  const high = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  low.gain.value = 0.12;
  high.gain.value = 0.32;
  filter.type = "lowpass";
  filter.frequency.value = 980;
  low.connect(filter);
  high.connect(filter);
  filter.connect(ctx.destination);

  const oscs = [
    partial(ctx, "sine", hz, low),
    partial(ctx, "triangle", hz * 1.5, low),
    partial(ctx, "sine", hz * 2, high),
    partial(ctx, "triangle", hz * 3, high),
  ];

  let stopped = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    for (const osc of oscs) {
      try {
        osc.stop();
      } catch {
        /* not started yet */
      }
    }
    void ctx.close();
  };

  live = { ctx, oscs, stop };
  void ctx.resume().then(() => {
    if (stopped) return;
    for (const osc of oscs) osc.start();
  });
}

export function setDroneHz(hz: number) {
  if (!live) {
    startDrone(hz);
    return;
  }
  const now = live.ctx.currentTime;
  const ratios = [1, 1.5, 2, 3];
  live.oscs.forEach((osc, i) => osc.frequency.setTargetAtTime(hz * ratios[i]!, now, 0.05));
}

export function stopDrone() {
  live?.stop();
  live = null;
}
