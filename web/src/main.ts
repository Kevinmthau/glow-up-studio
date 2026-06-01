/// <reference types="vite/client" />

import {
  Board,
  BoardContactPhase,
  BoardContactType,
  type BoardContact,
  type BoardPauseResult,
} from "@harrishill/board-sdk";

type ToolId = "brush" | "dryer" | "wand";
type ModeId = "free" | "challenge";
type BrushKind = "soft" | "glitter" | "sticker" | "paint";
type Expression = "calm" | "smile" | "giggle" | "surprise" | "excited" | "silly" | "dance";
type MakeupZone = "face" | "left-cheek" | "right-cheek" | "left-eye" | "right-eye" | "lips";
type AccessoryType =
  | "tiara"
  | "bow"
  | "star-clips"
  | "pearls"
  | "shell-crown"
  | "hero-mask"
  | "monster-horns"
  | "unicorn-horn";

type SurfaceContact = Pick<
  BoardContact,
  "contactId" | "x" | "y" | "orientation" | "type" | "phase" | "glyphId" | "isTouched"
>;

interface PieceContact extends SurfaceContact {
  prevX: number;
  prevY: number;
  prevOrientation: number;
  vx: number;
  vy: number;
  speed: number;
  updatedAt: number;
}

interface Theme {
  id: string;
  name: string;
  shortName: string;
  prompt: string;
  challenge: string;
  palette: string[];
  accent: string;
  background: string;
  accessory: AccessoryType;
  hairTint: string;
}

interface MakeupMark {
  id: number;
  x: number;
  y: number;
  color: string;
  radius: number;
  alpha: number;
  zone: MakeupZone;
  kind: BrushKind;
  rotation: number;
  createdAt: number;
}

interface HairState {
  volume: number;
  curl: number;
  straight: number;
  lift: number;
  wave: number;
  dry: number;
  tint: number;
  tintColor: string;
  shine: number;
}

interface Accessory {
  id: number;
  type: AccessoryType;
  color: string;
  secondary: string;
  createdAt: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  color: string;
  kind: "sparkle" | "wind" | "confetti";
  rotation: number;
}

interface LookSnapshot {
  makeupMarks: MakeupMark[];
  hair: HairState;
  accessories: Accessory[];
}

interface Ellipse {
  x: number;
  y: number;
  rx: number;
  ry: number;
}

interface CharacterLayout {
  width: number;
  height: number;
  scale: number;
  cx: number;
  cy: number;
  face: Ellipse;
  hair: Ellipse;
  leftCheek: Ellipse;
  rightCheek: Ellipse;
  leftEye: Ellipse;
  rightEye: Ellipse;
  lips: Ellipse;
  headInfluence: Ellipse;
  bodyY: number;
  revealHotspot: { x: number; y: number; r: number };
}

const toolOrder: ToolId[] = ["brush", "dryer", "wand"];

const toolMeta: Record<ToolId, { name: string; defaultGlyph: number; img: string }> = {
  brush: {
    name: "Brush",
    defaultGlyph: 1,
    img: new URL("./assets/pieces/brush.png", import.meta.url).href,
  },
  dryer: {
    name: "Blow dryer",
    defaultGlyph: 2,
    img: new URL("./assets/pieces/dryer.png", import.meta.url).href,
  },
  wand: {
    name: "Wand",
    defaultGlyph: 3,
    img: new URL("./assets/pieces/wand.png", import.meta.url).href,
  },
};

const themes: Theme[] = [
  {
    id: "princess-party",
    name: "Princess party",
    shortName: "Princess",
    prompt: "Make a party look.",
    challenge: "Make her ready for a winter princess party.",
    palette: ["#ef6fa8", "#f7b7d9", "#f6c95f", "#8fd6ff", "#ffffff"],
    accent: "#f6c95f",
    background: "#f5dee9",
    accessory: "tiara",
    hairTint: "#f5c45b",
  },
  {
    id: "pop-star",
    name: "Pop star concert",
    shortName: "Pop Star",
    prompt: "Make a stage look.",
    challenge: "Make her ready for a rainbow concert.",
    palette: ["#ff5c7a", "#27c7d8", "#ffd447", "#8a5cff", "#111827"],
    accent: "#27c7d8",
    background: "#dff8fb",
    accessory: "star-clips",
    hairTint: "#8a5cff",
  },
  {
    id: "unicorn",
    name: "Unicorn makeover",
    shortName: "Unicorn",
    prompt: "Add dreamy color.",
    challenge: "Give her a magical unicorn makeover.",
    palette: ["#e76bf3", "#78d8ff", "#fbf2a1", "#a7f3d0", "#ffffff"],
    accent: "#e76bf3",
    background: "#e7f0ff",
    accessory: "unicorn-horn",
    hairTint: "#78d8ff",
  },
  {
    id: "school-picture",
    name: "School picture day",
    shortName: "Picture",
    prompt: "Make a neat picture look.",
    challenge: "Make her ready for school picture day.",
    palette: ["#dd6b88", "#f4b7a8", "#a0d8a7", "#5aa0d8", "#5b3a29"],
    accent: "#5aa0d8",
    background: "#eef5e9",
    accessory: "bow",
    hairTint: "#a96f3d",
  },
  {
    id: "mermaid-ball",
    name: "Mermaid ball",
    shortName: "Mermaid",
    prompt: "Make an ocean look.",
    challenge: "Give her a mermaid ball glow.",
    palette: ["#23b7b7", "#2f7bd9", "#b96fe8", "#f5d37a", "#ffffff"],
    accent: "#23b7b7",
    background: "#d9f4f1",
    accessory: "shell-crown",
    hairTint: "#23b7b7",
  },
  {
    id: "superhero-glam",
    name: "Superhero glam",
    shortName: "Hero",
    prompt: "Make a bold hero look.",
    challenge: "Make her ready for superhero glam.",
    palette: ["#e63d4f", "#2c6ee8", "#ffd23f", "#101828", "#ffffff"],
    accent: "#e63d4f",
    background: "#eaf0ff",
    accessory: "hero-mask",
    hairTint: "#2c6ee8",
  },
  {
    id: "silly-monster",
    name: "Silly monster salon",
    shortName: "Monster",
    prompt: "Make it funny.",
    challenge: "Create a silly monster salon style.",
    palette: ["#7bd65a", "#f275d0", "#ff9e4a", "#7b61ff", "#1f2937"],
    accent: "#7bd65a",
    background: "#f1e5ff",
    accessory: "monster-horns",
    hairTint: "#7bd65a",
  },
];

const brushKinds: Array<{ id: BrushKind; label: string }> = [
  { id: "soft", label: "Soft" },
  { id: "glitter", label: "Glitter" },
  { id: "sticker", label: "Sticker" },
  { id: "paint", label: "Paint" },
];

const bindingStorageKey = "glow-up-studio-piece-bindings-v2";
const maxHistory = 30;
const simulatedContactBase = 9000;

class AudioKit {
  private context: AudioContext | null = null;
  private lastDryerAt = 0;
  private sfxVolume = 0.8;

  setSfxVolume(value: number): void {
    this.sfxVolume = clamp(value / 100, 0, 1);
  }

  resume(): void {
    const prefixedWindow = window as Window & { webkitAudioContext?: typeof AudioContext };
    const AudioContextCtor = window.AudioContext || prefixedWindow.webkitAudioContext;
    if (!AudioContextCtor) {
      return;
    }
    if (!this.context) {
      this.context = new AudioContextCtor();
    }
    void this.context.resume().catch(() => undefined);
  }

  brush(): void {
    this.resume();
    this.playNoise(0.055, 1200, 0.022);
  }

  dryer(now: number): void {
    if (now - this.lastDryerAt < 260) {
      return;
    }
    this.lastDryerAt = now;
    this.resume();
    this.playTone(88, 0.18, "sawtooth", 0.018);
    this.playNoise(0.16, 420, 0.026);
  }

  sparkle(): void {
    this.resume();
    [740, 990, 1320].forEach((freq, index) => {
      window.setTimeout(() => this.playTone(freq, 0.11, "sine", 0.035), index * 45);
    });
  }

  reveal(): void {
    this.resume();
    [523, 659, 784, 1046].forEach((freq, index) => {
      window.setTimeout(() => this.playTone(freq, 0.18, "triangle", 0.045), index * 80);
    });
  }

  cleanup(): void {
    this.resume();
    [440, 392, 330].forEach((freq, index) => {
      window.setTimeout(() => this.playTone(freq, 0.12, "sine", 0.035), index * 65);
    });
  }

  private playTone(frequency: number, duration: number, type: OscillatorType, gainValue: number): void {
    const ctx = this.context;
    if (!ctx) {
      return;
    }
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(gainValue * this.sfxVolume, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start();
    oscillator.stop(ctx.currentTime + duration + 0.02);
  }

  private playNoise(duration: number, filterFrequency: number, gainValue: number): void {
    const ctx = this.context;
    if (!ctx) {
      return;
    }
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
    }
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    filter.type = "lowpass";
    filter.frequency.value = filterFrequency;
    gain.gain.value = gainValue * this.sfxVolume;
    source.buffer = buffer;
    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start();
  }
}

class GlowUpStudio {
  private readonly canvas = getElement<HTMLCanvasElement>("studio-canvas");
  private readonly ctx = getCanvasContext(this.canvas);
  private readonly statusEl = getElement<HTMLElement>("device-status");
  private readonly promptEl = getElement<HTMLElement>("prompt-bubble");
  private readonly lookReadoutEl = getElement<HTMLElement>("look-readout");
  private readonly themeGridEl = getElement<HTMLElement>("theme-grid");
  private readonly colorRowEl = getElement<HTMLElement>("color-row");
  private readonly brushKindRowEl = getElement<HTMLElement>("brush-kind-row");
  private readonly pieceGridEl = getElement<HTMLElement>("piece-grid");
  private readonly bindingStatusEl = getElement<HTMLElement>("binding-status");
  private readonly beforeImage = getElement<HTMLImageElement>("before-image");
  private readonly afterImage = getElement<HTMLImageElement>("after-image");
  private readonly simToolsEl = getElement<HTMLElement>("sim-tools");
  private readonly freeModeBtn = getElement<HTMLButtonElement>("free-mode-btn");
  private readonly challengeModeBtn = getElement<HTMLButtonElement>("challenge-mode-btn");
  private readonly revealModeBtn = getElement<HTMLButtonElement>("reveal-mode-btn");
  private readonly randomThemeBtn = getElement<HTMLButtonElement>("random-theme-btn");
  private readonly undoBtn = getElement<HTMLButtonElement>("undo-btn");
  private readonly cleanupBtn = getElement<HTMLButtonElement>("cleanup-btn");
  private readonly resetBtn = getElement<HTMLButtonElement>("reset-btn");
  private readonly revealBtn = getElement<HTMLButtonElement>("reveal-btn");
  private readonly toolImages = createToolImages();
  private readonly audio = new AudioKit();
  private readonly livePieces = new Map<number, PieceContact>();
  private readonly brushHistoryContacts = new Set<number>();
  private readonly dryerHistoryContacts = new Set<number>();
  private readonly brushLastMark = new Map<number, { x: number; y: number; t: number }>();
  private readonly wandLastCast = new Map<number, number>();
  private readonly history: LookSnapshot[] = [];

  private boardCallback: ((contacts: ReadonlyArray<BoardContact>) => void) | null = null;
  private animationFrame = 0;
  private lastFrameAt = performance.now();
  private selectedTheme = themes[0];
  private selectedMode: ModeId = "free";
  private selectedColor = themes[0].palette[0];
  private selectedBrushKind: BrushKind = "soft";
  private selectedSimTool: ToolId = "brush";
  private bindings = readBindings();
  private pendingBind: ToolId | null = null;
  private nextId = 1;
  private makeupMarks: MakeupMark[] = [];
  private accessories: Accessory[] = [];
  private particles: Particle[] = [];
  private hair: HairState = createDefaultHair(themes[0]);
  private expression: Expression = "calm";
  private expressionUntil = 0;
  private revealStartedAt = 0;
  private revealUntil = 0;
  private lastPrompt = "";
  private lastLookReadout = "";
  private simPointerId: number | null = null;
  private simContactId = simulatedContactBase;

  constructor() {
    document.body.classList.toggle("on-board", Board.isOnDevice);
    document.body.classList.toggle("off-device", !Board.isOnDevice);
    this.renderStaticControls();
    this.wireControls();
    this.configureBoard();
    this.resize();
    this.resetLook(false);
    this.captureBefore();
    this.renderStatus();
    window.addEventListener("resize", () => this.resize());
    this.animationFrame = requestAnimationFrame((now) => this.frame(now));
  }

  dispose(): void {
    cancelAnimationFrame(this.animationFrame);
    if (Board.isOnDevice && this.boardCallback) {
      Board.input.unsubscribe(this.boardCallback);
    }
  }

  private renderStaticControls(): void {
    this.themeGridEl.replaceChildren(
      ...themes.map((theme) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "theme-btn";
        button.dataset.theme = theme.id;
        button.textContent = theme.shortName;
        button.addEventListener("click", () => this.setTheme(theme));
        return button;
      }),
    );

    this.brushKindRowEl.replaceChildren(
      ...brushKinds.map((kind) => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.kind = kind.id;
        button.textContent = kind.label;
        button.addEventListener("click", () => {
          this.selectedBrushKind = kind.id;
          this.audio.brush();
          this.renderControls();
          this.setPrompt(this.promptForCurrentMode());
        });
        return button;
      }),
    );

    this.pieceGridEl.replaceChildren(
      ...toolOrder.map((tool) => {
        const row = document.createElement("div");
        row.className = "piece-row";

        const image = document.createElement("img");
        image.src = toolMeta[tool].img;
        image.alt = toolMeta[tool].name;
        row.append(image);

        const label = document.createElement("div");
        label.className = "piece-label";
        label.innerHTML = `<strong>${toolMeta[tool].name}</strong><span data-glyph-label="${tool}"></span>`;
        row.append(label);

        const bindButton = document.createElement("button");
        bindButton.type = "button";
        bindButton.className = "bind-btn";
        bindButton.dataset.bind = tool;
        bindButton.textContent = "Bind";
        bindButton.addEventListener("click", () => this.startBinding(tool));
        row.append(bindButton);

        return row;
      }),
    );

    this.simToolsEl.replaceChildren(
      ...toolOrder.map((tool) => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.simTool = tool;
        const image = document.createElement("img");
        image.src = toolMeta[tool].img;
        image.alt = "";
        button.append(image, document.createTextNode(toolMeta[tool].name));
        button.addEventListener("click", () => {
          this.selectedSimTool = tool;
          this.renderControls();
        });
        return button;
      }),
    );
  }

  private wireControls(): void {
    this.freeModeBtn.addEventListener("click", () => this.setMode("free"));
    this.challengeModeBtn.addEventListener("click", () => this.setMode("challenge"));
    this.revealModeBtn.addEventListener("click", () => this.startReveal());
    this.randomThemeBtn.addEventListener("click", () => this.pickNextTheme());
    this.undoBtn.addEventListener("click", () => this.undo());
    this.cleanupBtn.addEventListener("click", () => this.magicCleanup());
    this.resetBtn.addEventListener("click", () => this.resetLook(true));
    this.revealBtn.addEventListener("click", () => this.startReveal());

    for (const button of [
      this.freeModeBtn,
      this.challengeModeBtn,
      this.revealModeBtn,
      this.randomThemeBtn,
      this.undoBtn,
      this.cleanupBtn,
      this.resetBtn,
      this.revealBtn,
    ]) {
      button.addEventListener("pointerdown", () => this.audio.resume());
    }

    this.canvas.addEventListener("pointerdown", (event) => this.handleSimPointerDown(event));
    this.canvas.addEventListener("pointermove", (event) => this.handleSimPointerMove(event));
    this.canvas.addEventListener("pointerup", (event) => this.handleSimPointerEnd(event));
    this.canvas.addEventListener("pointercancel", (event) => this.handleSimPointerEnd(event));

    window.addEventListener("keydown", (event) => {
      if (event.key === "1") {
        this.selectedSimTool = "brush";
        this.renderControls();
      } else if (event.key === "2") {
        this.selectedSimTool = "dryer";
        this.renderControls();
      } else if (event.key === "3") {
        this.selectedSimTool = "wand";
        this.renderControls();
      } else if (event.key.toLowerCase() === "z" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        this.undo();
      }
    });
  }

  private configureBoard(): void {
    if (!Board.isOnDevice) {
      this.setPrompt("Pick a preview tool, then style her.");
      return;
    }

    try {
      Board.pause.setContext({
        gameName: "Glow Up Studio",
        offerSaveOption: true,
        customButtons: [
          { id: "cleanup", title: "Magic Clean Up", icon: "circulararrow" },
          { id: "reset", title: "Reset Look", icon: "square" },
        ],
        audioTracks: [
          { id: "sfx", name: "Sound effects", value: 80 },
          { id: "voice", name: "Voice prompts", value: 70 },
        ],
      });

      this.boardCallback = (contacts) => this.handleBoardContacts(contacts);
      Board.input.subscribe(this.boardCallback);
      window.setInterval(() => this.pollPauseMenu(), 500);
      this.setPrompt(this.promptForCurrentMode());
    } catch (error) {
      console.warn("Board setup failed.", error);
      this.setPrompt("Board input is not ready yet.");
    }
  }

  private pollPauseMenu(): void {
    let result: BoardPauseResult | null = null;
    try {
      result = Board.pause.pollResult();
    } catch (error) {
      console.warn("Pause polling failed.", error);
    }
    if (!result) {
      return;
    }
    if (result.audioTracks) {
      for (const track of result.audioTracks) {
        if (track.id === "sfx") {
          this.audio.setSfxVolume(track.value);
        }
      }
    }
    if (result.action === "custom_button" && result.customButtonId === "cleanup") {
      this.magicCleanup();
    } else if (result.action === "custom_button" && result.customButtonId === "reset") {
      this.resetLook(true);
    }
  }

  private handleBoardContacts(contacts: ReadonlyArray<BoardContact>): void {
    const rect = this.canvas.getBoundingClientRect();
    const now = performance.now();
    for (const contact of contacts) {
      if (contact.type !== BoardContactType.Glyph) {
        continue;
      }
      if (isEnded(contact)) {
        this.clearPiece(contact.contactId);
        continue;
      }
      const localX = contact.x - rect.left;
      const localY = contact.y - rect.top;
      this.applyPieceContact(contact, localX, localY, now);
    }
  }

  private handleSimPointerDown(event: PointerEvent): void {
    if (Board.isOnDevice || this.simPointerId !== null) {
      return;
    }
    event.preventDefault();
    this.audio.resume();
    this.canvas.setPointerCapture(event.pointerId);
    this.simPointerId = event.pointerId;
    this.simContactId = simulatedContactBase + event.pointerId;
    this.applySimPointer(event, BoardContactPhase.Began);
  }

  private handleSimPointerMove(event: PointerEvent): void {
    if (Board.isOnDevice || event.pointerId !== this.simPointerId) {
      return;
    }
    event.preventDefault();
    this.applySimPointer(event, BoardContactPhase.Moved);
  }

  private handleSimPointerEnd(event: PointerEvent): void {
    if (Board.isOnDevice || event.pointerId !== this.simPointerId) {
      return;
    }
    event.preventDefault();
    this.applySimPointer(event, BoardContactPhase.Ended);
    this.simPointerId = null;
  }

  private applySimPointer(event: PointerEvent, phase: BoardContactPhase): void {
    const previous = this.livePieces.get(this.simContactId);
    const rect = this.canvas.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    const now = performance.now();
    const orientation = previous ? (previous.orientation + 9) % 360 : 0;
    const contact: SurfaceContact = {
      contactId: this.simContactId,
      x: localX,
      y: localY,
      orientation,
      type: BoardContactType.Glyph,
      phase,
      glyphId: this.bindings[this.selectedSimTool],
      isTouched: true,
    };
    if (isEnded(contact)) {
      this.clearPiece(contact.contactId);
      return;
    }
    this.applyPieceContact(contact, localX, localY, now);
    this.processPieces(now);
  }

  private applyPieceContact(
    contact: SurfaceContact,
    localX: number,
    localY: number,
    now: number,
  ): void {
    if (this.pendingBind && contact.glyphId > 0) {
      this.bindGlyph(this.pendingBind, contact.glyphId);
    }

    const previous = this.livePieces.get(contact.contactId);
    const dt = Math.max(16, now - (previous?.updatedAt ?? now - 16));
    const prevX = previous?.x ?? localX;
    const prevY = previous?.y ?? localY;
    const vx = (localX - prevX) / dt;
    const vy = (localY - prevY) / dt;
    const piece: PieceContact = {
      ...contact,
      x: localX,
      y: localY,
      prevX,
      prevY,
      prevOrientation: previous?.orientation ?? contact.orientation,
      vx,
      vy,
      speed: Math.hypot(vx, vy),
      updatedAt: now,
    };
    this.livePieces.set(contact.contactId, piece);
  }

  private clearPiece(contactId: number): void {
    this.livePieces.delete(contactId);
    this.brushHistoryContacts.delete(contactId);
    this.dryerHistoryContacts.delete(contactId);
    this.brushLastMark.delete(contactId);
    this.wandLastCast.delete(contactId);
  }

  private frame(now: number): void {
    const dt = Math.min(48, now - this.lastFrameAt);
    this.lastFrameAt = now;
    this.update(now, dt);
    this.draw(now);
    this.animationFrame = requestAnimationFrame((nextNow) => this.frame(nextNow));
  }

  private update(now: number, dt: number): void {
    this.processPieces(now);
    this.updateParticles(dt);
    this.updateHair(dt);
    if (this.expressionUntil > 0 && now > this.expressionUntil && this.revealUntil < now) {
      this.expression = "calm";
      this.expressionUntil = 0;
    }
    this.renderLookReadout(now);
  }

  private processPieces(now: number): void {
    const pieces = [...this.livePieces.values()];
    for (const piece of pieces) {
      if (!this.isOnCanvas(piece)) {
        continue;
      }
      const tool = this.toolForGlyph(piece.glyphId);
      if (tool === "brush") {
        this.applyBrush(piece, now);
      } else if (tool === "dryer") {
        this.applyDryer(piece, now);
      } else if (tool === "wand") {
        this.applyWand(piece, now);
      }
    }
  }

  private applyBrush(piece: PieceContact, now: number): void {
    const layout = this.getLayout();
    const zone = this.makeupZoneAt(piece.x, piece.y, layout);
    if (!zone) {
      return;
    }

    const last = this.brushLastMark.get(piece.contactId);
    const moved = last ? Math.hypot(piece.x - last.x, piece.y - last.y) : Number.POSITIVE_INFINITY;
    if (last && moved < 9 && now - last.t < 80) {
      return;
    }

    if (!this.brushHistoryContacts.has(piece.contactId)) {
      this.pushHistory();
      this.brushHistoryContacts.add(piece.contactId);
    }

    const mark = this.createMakeupMark(piece, zone, now);
    this.makeupMarks.push(mark);
    if (this.makeupMarks.length > 520) {
      this.makeupMarks.splice(0, this.makeupMarks.length - 520);
    }
    this.brushLastMark.set(piece.contactId, { x: piece.x, y: piece.y, t: now });
    this.setExpression(zone === "lips" ? "silly" : "smile", 850);
    this.addBrushDust(piece.x, piece.y, mark.color, now);
    this.audio.brush();
  }

  private createMakeupMark(piece: PieceContact, zone: MakeupZone, now: number): MakeupMark {
    let radius = 30;
    let alpha = 0.18;
    let kind = this.selectedBrushKind;
    if (zone === "left-cheek" || zone === "right-cheek") {
      radius = 44;
      alpha = 0.16;
      if (kind === "sticker") {
        kind = "soft";
      }
    } else if (zone === "left-eye" || zone === "right-eye") {
      radius = 28;
      alpha = 0.24;
      if (kind === "sticker") {
        kind = "glitter";
      }
    } else if (zone === "lips") {
      radius = 18;
      alpha = 0.3;
      if (kind === "sticker") {
        kind = "soft";
      }
    } else if (kind === "paint") {
      radius = 22;
      alpha = 0.42;
    } else if (kind === "sticker") {
      radius = 18;
      alpha = 0.88;
    } else if (kind === "glitter") {
      radius = 24;
      alpha = 0.72;
    } else {
      radius = 38;
      alpha = 0.12;
    }

    return {
      id: this.nextId++,
      x: piece.x,
      y: piece.y,
      color: this.selectedColor,
      radius,
      alpha,
      zone,
      kind,
      rotation: piece.orientation,
      createdAt: now,
    };
  }

  private applyDryer(piece: PieceContact, now: number): void {
    const layout = this.getLayout();
    const influence = dryerInfluence(piece, layout);
    if (influence <= 0) {
      return;
    }

    if (!this.dryerHistoryContacts.has(piece.contactId)) {
      this.pushHistory();
      this.dryerHistoryContacts.add(piece.contactId);
    }

    const speed = clamp(piece.speed * 20, 0, 1.4);
    const horizontal = Math.abs(piece.vx) > Math.abs(piece.vy) * 1.45;
    const verticalUp = piece.vy < -0.045;
    const angleDelta = Math.abs(shortestAngle(piece.orientation - piece.prevOrientation)) / 180;

    if (horizontal) {
      this.hair.straight = clamp(this.hair.straight + influence * (0.012 + speed * 0.018), 0, 1);
      this.hair.curl = clamp(this.hair.curl - influence * 0.007, 0, 1);
    } else {
      this.hair.wave = clamp(this.hair.wave + influence * (0.01 + speed * 0.012), 0, 1);
    }

    if (verticalUp || piece.y < layout.face.y - layout.face.ry * 0.55) {
      this.hair.lift = clamp(this.hair.lift + influence * (0.015 + speed * 0.01), 0, 1);
      this.hair.volume = clamp(this.hair.volume + influence * 0.012, 0, 1);
    } else {
      this.hair.volume = clamp(this.hair.volume + influence * (0.005 + speed * 0.008), 0, 1);
    }

    if (angleDelta > 0.08 || speed > 0.75) {
      this.hair.curl = clamp(this.hair.curl + influence * (0.011 + angleDelta * 0.025), 0, 1);
    }

    this.hair.dry = clamp(this.hair.dry + influence * 0.01, 0, 1);
    this.hair.shine = clamp(this.hair.shine + influence * 0.005, 0, 1);
    this.addWind(piece, layout, influence);
    this.setExpression("surprise", 650);
    this.audio.dryer(now);
  }

  private applyWand(piece: PieceContact, now: number): void {
    const layout = this.getLayout();
    const lastCast = this.wandLastCast.get(piece.contactId) ?? 0;
    const movement = Math.hypot(piece.x - piece.prevX, piece.y - piece.prevY);
    const began = piece.phase === BoardContactPhase.Began;
    const nearHead = insideEllipse(piece.x, piece.y, layout.headInfluence);
    const onReveal = distance(piece.x, piece.y, layout.revealHotspot.x, layout.revealHotspot.y) < layout.revealHotspot.r;

    if (onReveal && now - lastCast > 650) {
      this.wandLastCast.set(piece.contactId, now);
      this.startReveal();
      return;
    }

    if ((began || movement > 22 || piece.speed > 0.45) && nearHead && now - lastCast > 620) {
      this.wandLastCast.set(piece.contactId, now);
      this.castMagic(piece, now);
    }
  }

  private castMagic(piece: PieceContact, now: number): void {
    this.pushHistory();
    const type = this.pickAccessoryType();
    this.accessories.push({
      id: this.nextId++,
      type,
      color: this.selectedTheme.accent,
      secondary: this.selectedColor,
      createdAt: now,
    });
    if (this.accessories.length > 6) {
      this.accessories.shift();
    }
    this.hair.tintColor = this.selectedTheme.hairTint;
    this.hair.tint = clamp(this.hair.tint + 0.18, 0, 0.82);
    this.hair.shine = clamp(this.hair.shine + 0.16, 0, 1);
    this.addSparkles(piece.x, piece.y, 34, this.selectedTheme.accent);
    this.setExpression("excited", 1300);
    this.setPrompt("Magic touch!");
    this.audio.sparkle();
  }

  private pickAccessoryType(): AccessoryType {
    const available = [this.selectedTheme.accessory, "bow", "star-clips", "pearls"] as AccessoryType[];
    const index = this.accessories.length % available.length;
    return available[index];
  }

  private startReveal(): void {
    const now = performance.now();
    this.revealStartedAt = now;
    this.revealUntil = now + 5200;
    this.expression = "dance";
    this.expressionUntil = this.revealUntil;
    this.addSparkles(this.canvas.clientWidth * 0.5, this.canvas.clientHeight * 0.45, 90, this.selectedTheme.accent);
    this.addConfetti(120);
    this.setPrompt(this.revealPrompt());
    this.audio.reveal();
    window.setTimeout(() => this.captureAfter(), 550);
    this.renderControls();
  }

  private revealPrompt(): string {
    if (this.selectedMode === "challenge") {
      return `${this.selectedTheme.shortName} reveal!`;
    }
    return "Ta-da!";
  }

  private magicCleanup(): void {
    this.pushHistory();
    this.makeupMarks = [];
    this.accessories = [];
    this.hair = createDefaultHair(this.selectedTheme);
    this.addSparkles(this.canvas.clientWidth * 0.5, this.canvas.clientHeight * 0.45, 70, "#ffffff");
    this.setExpression("giggle", 900);
    this.setPrompt("All clean!");
    this.audio.cleanup();
    this.renderControls();
  }

  private resetLook(saveUndo: boolean): void {
    if (saveUndo) {
      this.pushHistory();
    }
    this.makeupMarks = [];
    this.accessories = [];
    this.particles = [];
    this.hair = createDefaultHair(this.selectedTheme);
    this.expression = "calm";
    this.expressionUntil = 0;
    this.revealStartedAt = 0;
    this.revealUntil = 0;
    this.afterImage.removeAttribute("src");
    this.setPrompt(this.promptForCurrentMode());
    this.captureBefore();
    this.renderControls();
  }

  private undo(): void {
    const snapshot = this.history.pop();
    if (!snapshot) {
      return;
    }
    this.makeupMarks = snapshot.makeupMarks.map((mark) => ({ ...mark }));
    this.hair = { ...snapshot.hair };
    this.accessories = snapshot.accessories.map((accessory) => ({ ...accessory }));
    this.setExpression("smile", 600);
    this.setPrompt("Back one step.");
    this.renderControls();
  }

  private pushHistory(): void {
    this.history.push(this.createSnapshot());
    if (this.history.length > maxHistory) {
      this.history.shift();
    }
    this.renderControls();
  }

  private createSnapshot(): LookSnapshot {
    return {
      makeupMarks: this.makeupMarks.map((mark) => ({ ...mark })),
      hair: { ...this.hair },
      accessories: this.accessories.map((accessory) => ({ ...accessory })),
    };
  }

  private setTheme(theme: Theme): void {
    this.selectedTheme = theme;
    this.selectedColor = theme.palette[0];
    this.hair.tintColor = theme.hairTint;
    this.setPrompt(this.promptForCurrentMode());
    this.renderControls();
  }

  private pickNextTheme(): void {
    const index = themes.findIndex((theme) => theme.id === this.selectedTheme.id);
    const next = themes[(index + 1) % themes.length];
    this.setTheme(next);
  }

  private setMode(mode: ModeId): void {
    this.selectedMode = mode;
    this.setPrompt(this.promptForCurrentMode());
    this.renderControls();
  }

  private promptForCurrentMode(): string {
    if (this.selectedMode === "challenge") {
      return this.selectedTheme.challenge;
    }
    return this.selectedTheme.prompt;
  }

  private setPrompt(text: string): void {
    if (text === this.lastPrompt) {
      return;
    }
    this.lastPrompt = text;
    this.promptEl.textContent = text;
  }

  private setExpression(expression: Expression, durationMs: number): void {
    const now = performance.now();
    if (this.revealUntil > now && expression !== "dance") {
      return;
    }
    this.expression = expression;
    this.expressionUntil = now + durationMs;
  }

  private startBinding(tool: ToolId): void {
    this.pendingBind = tool;
    this.bindingStatusEl.textContent = `Place ${toolMeta[tool].name} on the Board.`;
    this.renderControls();
  }

  private bindGlyph(tool: ToolId, glyphId: number): void {
    const nextBindings = { ...this.bindings, [tool]: glyphId };
    for (const otherTool of toolOrder) {
      if (otherTool !== tool && nextBindings[otherTool] === glyphId) {
        nextBindings[otherTool] = this.findFallbackGlyph(otherTool, nextBindings);
      }
    }
    this.bindings = nextBindings;
    localStorage.setItem(bindingStorageKey, JSON.stringify(this.bindings));
    this.pendingBind = null;
    this.bindingStatusEl.textContent = `${toolMeta[tool].name} uses glyph ${glyphId}.`;
    this.renderControls();
  }

  private findFallbackGlyph(tool: ToolId, bindings: Record<ToolId, number>): number {
    const used = new Set(toolOrder.filter((candidate) => candidate !== tool).map((candidate) => bindings[candidate]));
    for (const candidateTool of toolOrder) {
      const candidateGlyph = toolMeta[candidateTool].defaultGlyph;
      if (!used.has(candidateGlyph)) {
        return candidateGlyph;
      }
    }
    let glyphId = 1;
    while (used.has(glyphId)) {
      glyphId += 1;
    }
    return glyphId;
  }

  private renderControls(): void {
    this.freeModeBtn.classList.toggle("selected", this.selectedMode === "free");
    this.challengeModeBtn.classList.toggle("selected", this.selectedMode === "challenge");
    this.revealModeBtn.classList.toggle("selected", performance.now() < this.revealUntil);
    this.undoBtn.disabled = this.history.length === 0;

    for (const button of this.themeGridEl.querySelectorAll<HTMLButtonElement>(".theme-btn")) {
      button.classList.toggle("selected", button.dataset.theme === this.selectedTheme.id);
    }

    this.colorRowEl.replaceChildren(
      ...this.selectedTheme.palette.map((color) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "color-swatch";
        button.dataset.color = color;
        button.style.setProperty("--swatch", color);
        button.title = color;
        button.classList.toggle("selected", color === this.selectedColor);
        button.addEventListener("click", () => {
          this.selectedColor = color;
          this.audio.brush();
          this.renderControls();
        });
        return button;
      }),
    );

    for (const button of this.brushKindRowEl.querySelectorAll<HTMLButtonElement>("button")) {
      button.classList.toggle("selected", button.dataset.kind === this.selectedBrushKind);
    }

    for (const tool of toolOrder) {
      const label = this.pieceGridEl.querySelector<HTMLElement>(`[data-glyph-label="${tool}"]`);
      if (label) {
        label.textContent = `Glyph ${this.bindings[tool]}`;
      }
      const bindButton = this.pieceGridEl.querySelector<HTMLButtonElement>(`[data-bind="${tool}"]`);
      if (bindButton) {
        bindButton.classList.toggle("selected", this.pendingBind === tool);
      }
    }

    for (const button of this.simToolsEl.querySelectorAll<HTMLButtonElement>("button")) {
      button.classList.toggle("selected", button.dataset.simTool === this.selectedSimTool);
    }

    if (!this.pendingBind && !this.bindingStatusEl.textContent) {
      this.bindingStatusEl.textContent = "Defaults: Brush 1, Dryer 2, Wand 3.";
    }
  }

  private renderStatus(): void {
    const bridge = Board.bridgeVersion ?? "n/a";
    this.statusEl.textContent = Board.isOnDevice
      ? `Board / SDK ${Board.sdkVersion} / Bridge ${bridge}`
      : `Preview / SDK ${Board.sdkVersion}`;
  }

  private renderLookReadout(now: number): void {
    const activeTools = [...this.livePieces.values()]
      .map((piece) => this.toolForGlyph(piece.glyphId))
      .filter((tool): tool is ToolId => Boolean(tool));
    const hairLabel = this.hairLabel();
    const look = `${this.makeupMarks.length} touches / ${hairLabel} / ${activeTools.join(", ") || "ready"}`;
    if (look !== this.lastLookReadout) {
      this.lastLookReadout = look;
      this.lookReadoutEl.textContent = look;
    }
    if (this.revealUntil > now) {
      this.revealModeBtn.classList.add("selected");
    } else {
      this.revealModeBtn.classList.remove("selected");
    }
  }

  private hairLabel(): string {
    if (this.hair.curl > 0.65) {
      return "curly hair";
    }
    if (this.hair.straight > 0.68) {
      return "sleek hair";
    }
    if (this.hair.volume > 0.65 || this.hair.lift > 0.65) {
      return "big hair";
    }
    if (this.hair.tint > 0.45) {
      return "magic hair";
    }
    return "soft hair";
  }

  private resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    this.canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    this.canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    this.captureBefore();
  }

  private draw(now: number): void {
    const layout = this.getLayout();
    const ctx = this.ctx;
    ctx.clearRect(0, 0, layout.width, layout.height);
    this.drawBackground(ctx, layout, now);
    this.drawRevealHotspot(ctx, layout, now);
    this.drawCharacter(ctx, layout, now);
    this.drawParticles(ctx, now);
    this.drawToolGhosts(ctx, layout, now);
  }

  private drawBackground(ctx: CanvasRenderingContext2D, layout: CharacterLayout, now: number): void {
    ctx.fillStyle = this.selectedTheme.background;
    ctx.fillRect(0, 0, layout.width, layout.height);

    const stripeHeight = 34 * layout.scale;
    ctx.fillStyle = "rgba(255, 255, 255, 0.34)";
    for (let y = -stripeHeight; y < layout.height + stripeHeight; y += stripeHeight * 2) {
      ctx.fillRect(0, y, layout.width, stripeHeight);
    }

    ctx.fillStyle = "rgba(25, 38, 64, 0.08)";
    roundedRect(ctx, layout.width * 0.08, layout.height * 0.1, layout.width * 0.84, layout.height * 0.78, 28);
    ctx.fill();

    ctx.strokeStyle = "rgba(25, 38, 64, 0.12)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 9; i += 1) {
      const x = layout.width * 0.12 + i * layout.width * 0.095;
      ctx.beginPath();
      ctx.moveTo(x, layout.height * 0.14);
      ctx.lineTo(x + Math.sin(now / 900 + i) * 10, layout.height * 0.84);
      ctx.stroke();
    }
  }

  private drawRevealHotspot(ctx: CanvasRenderingContext2D, layout: CharacterLayout, now: number): void {
    const spot = layout.revealHotspot;
    ctx.save();
    ctx.translate(spot.x, spot.y);
    ctx.rotate(Math.sin(now / 420) * 0.05);
    ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
    ctx.strokeStyle = this.selectedTheme.accent;
    ctx.lineWidth = 3;
    roundedRect(ctx, -spot.r, -spot.r * 0.56, spot.r * 2, spot.r * 1.12, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#233044";
    ctx.font = `${Math.max(13, 16 * layout.scale)}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Reveal", 0, 0);
    ctx.restore();
  }

  private drawCharacter(ctx: CanvasRenderingContext2D, layout: CharacterLayout, now: number): void {
    const dance = this.revealUntil > now ? Math.sin((now - this.revealStartedAt) / 160) * 8 * layout.scale : 0;
    const bob = this.expression === "dance" ? dance : Math.sin(now / 1200) * 1.5 * layout.scale;
    ctx.save();
    ctx.translate(dance * 0.45, bob);

    this.drawHair(ctx, layout, now, "back");
    this.drawBody(ctx, layout);
    this.drawFace(ctx, layout);
    this.drawMakeup(ctx, layout, now);
    this.drawFacialFeatures(ctx, layout, now);
    this.drawHair(ctx, layout, now, "front");
    this.drawAccessories(ctx, layout, now);
    ctx.restore();
  }

  private drawBody(ctx: CanvasRenderingContext2D, layout: CharacterLayout): void {
    const s = layout.scale;
    const shoulderW = 250 * s;
    const shoulderH = 120 * s;
    const x = layout.cx - shoulderW / 2;
    const y = layout.bodyY;

    const outfitGradient = ctx.createLinearGradient(x, y, x, y + shoulderH);
    outfitGradient.addColorStop(0, mixHex("#ffffff", this.selectedTheme.accent, 0.24));
    outfitGradient.addColorStop(0.62, mixHex("#ffffff", this.selectedTheme.accent, 0.42));
    outfitGradient.addColorStop(1, mixHex("#dce6f1", this.selectedTheme.accent, 0.26));
    ctx.fillStyle = outfitGradient;
    ctx.beginPath();
    ctx.moveTo(layout.cx - 58 * s, y + 10 * s);
    ctx.bezierCurveTo(x + 52 * s, y + 12 * s, x + 10 * s, y + 46 * s, x, y + shoulderH);
    ctx.lineTo(x + shoulderW, y + shoulderH);
    ctx.bezierCurveTo(x + shoulderW - 10 * s, y + 46 * s, x + shoulderW - 52 * s, y + 12 * s, layout.cx + 58 * s, y + 10 * s);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(35, 48, 68, 0.12)";
    ctx.lineWidth = 1.4 * s;
    ctx.stroke();

    const neckGradient = ctx.createLinearGradient(layout.cx, layout.face.y + layout.face.ry * 0.64, layout.cx, y + 76 * s);
    neckGradient.addColorStop(0, "#f0b99f");
    neckGradient.addColorStop(0.6, "#e7a98f");
    neckGradient.addColorStop(1, "#d8977e");
    ctx.fillStyle = neckGradient;
    roundedRect(ctx, layout.cx - 34 * s, layout.face.y + layout.face.ry * 0.74, 68 * s, 88 * s, 30 * s);
    ctx.fill();

    ctx.strokeStyle = "rgba(124, 75, 55, 0.22)";
    ctx.lineWidth = 1.6 * s;
    ctx.beginPath();
    ctx.moveTo(layout.cx - 42 * s, y + 34 * s);
    ctx.quadraticCurveTo(layout.cx - 18 * s, y + 52 * s, layout.cx - 5 * s, y + 50 * s);
    ctx.moveTo(layout.cx + 42 * s, y + 34 * s);
    ctx.quadraticCurveTo(layout.cx + 18 * s, y + 52 * s, layout.cx + 5 * s, y + 50 * s);
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
    ctx.beginPath();
    ctx.ellipse(layout.cx, y + 31 * s, 58 * s, 20 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  private drawFace(ctx: CanvasRenderingContext2D, layout: CharacterLayout): void {
    const face = layout.face;
    const s = layout.scale;

    const earGradient = ctx.createLinearGradient(face.x - face.rx, face.y - 32 * s, face.x - face.rx, face.y + 70 * s);
    earGradient.addColorStop(0, "#efb79d");
    earGradient.addColorStop(1, "#d9927c");
    ctx.fillStyle = earGradient;
    ctx.beginPath();
    ctx.ellipse(face.x - face.rx * 0.96, face.y + 5 * s, 16 * s, 33 * s, -0.08, 0, Math.PI * 2);
    ctx.ellipse(face.x + face.rx * 0.96, face.y + 5 * s, 16 * s, 33 * s, 0.08, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(124, 75, 55, 0.16)";
    ctx.lineWidth = 1.3 * s;
    ctx.beginPath();
    ctx.arc(face.x - face.rx * 0.98, face.y + 7 * s, 7 * s, -1.2, 1.35);
    ctx.moveTo(face.x + face.rx * 0.98, face.y - 9 * s);
    ctx.arc(face.x + face.rx * 0.98, face.y + 7 * s, 7 * s, Math.PI + 1.2, Math.PI - 1.35, true);
    ctx.stroke();

    const skinGradient = ctx.createLinearGradient(face.x, face.y - face.ry, face.x, face.y + face.ry);
    skinGradient.addColorStop(0, "#f8cdb8");
    skinGradient.addColorStop(0.46, "#f3b99e");
    skinGradient.addColorStop(1, "#db987f");
    ctx.fillStyle = skinGradient;
    traceFacePath(ctx, layout);
    ctx.fill();

    ctx.save();
    traceFacePath(ctx, layout);
    ctx.clip();

    let blush = ctx.createRadialGradient(face.x - 55 * s, face.y + 27 * s, 0, face.x - 55 * s, face.y + 27 * s, 58 * s);
    blush.addColorStop(0, "rgba(213, 100, 99, 0.2)");
    blush.addColorStop(1, "rgba(213, 100, 99, 0)");
    ctx.fillStyle = blush;
    ctx.fillRect(face.x - face.rx, face.y - face.ry, face.rx * 2, face.ry * 2);

    blush = ctx.createRadialGradient(face.x + 55 * s, face.y + 27 * s, 0, face.x + 55 * s, face.y + 27 * s, 58 * s);
    blush.addColorStop(0, "rgba(213, 100, 99, 0.18)");
    blush.addColorStop(1, "rgba(213, 100, 99, 0)");
    ctx.fillStyle = blush;
    ctx.fillRect(face.x - face.rx, face.y - face.ry, face.rx * 2, face.ry * 2);

    const forehead = ctx.createRadialGradient(face.x - 20 * s, face.y - 58 * s, 0, face.x - 20 * s, face.y - 58 * s, 128 * s);
    forehead.addColorStop(0, "rgba(255, 237, 221, 0.5)");
    forehead.addColorStop(1, "rgba(255, 237, 221, 0)");
    ctx.fillStyle = forehead;
    ctx.fillRect(face.x - face.rx, face.y - face.ry, face.rx * 2, face.ry * 2);

    const jawShade = ctx.createLinearGradient(face.x, face.y + face.ry * 0.28, face.x, face.y + face.ry);
    jawShade.addColorStop(0, "rgba(136, 73, 55, 0)");
    jawShade.addColorStop(1, "rgba(136, 73, 55, 0.18)");
    ctx.fillStyle = jawShade;
    ctx.fillRect(face.x - face.rx, face.y, face.rx * 2, face.ry);

    ctx.restore();

    ctx.strokeStyle = "rgba(113, 68, 50, 0.22)";
    ctx.lineWidth = 1.4 * s;
    traceFacePath(ctx, layout);
    ctx.stroke();
  }

  private drawMakeup(ctx: CanvasRenderingContext2D, layout: CharacterLayout, now: number): void {
    ctx.save();
    traceFacePath(ctx, layout);
    ctx.clip();
    for (const mark of this.makeupMarks) {
      if (mark.kind === "glitter") {
        this.drawGlitterMark(ctx, mark, now);
      } else if (mark.kind === "sticker") {
        this.drawStickerMark(ctx, mark);
      } else if (mark.kind === "paint") {
        this.drawPaintMark(ctx, mark);
      } else {
        this.drawSoftMark(ctx, mark);
      }
    }
    ctx.restore();
  }

  private drawSoftMark(ctx: CanvasRenderingContext2D, mark: MakeupMark): void {
    const gradient = ctx.createRadialGradient(mark.x, mark.y, 0, mark.x, mark.y, mark.radius);
    gradient.addColorStop(0, rgba(mark.color, mark.alpha));
    gradient.addColorStop(0.58, rgba(mark.color, mark.alpha * 0.35));
    gradient.addColorStop(1, rgba(mark.color, 0));
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(mark.x, mark.y, mark.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  private drawGlitterMark(ctx: CanvasRenderingContext2D, mark: MakeupMark, now: number): void {
    const count = 5;
    for (let i = 0; i < count; i += 1) {
      const angle = mark.rotation * (Math.PI / 180) + i * 1.77;
      const radius = mark.radius * (0.15 + ((i * 37) % 60) / 100);
      const x = mark.x + Math.cos(angle) * radius;
      const y = mark.y + Math.sin(angle) * radius * 0.72;
      const twinkle = 0.65 + Math.sin(now / 180 + mark.id + i) * 0.25;
      drawStar(ctx, x, y, Math.max(2.5, mark.radius * 0.13), rgba(mark.color, mark.alpha * twinkle));
      drawStar(ctx, x, y, Math.max(1.4, mark.radius * 0.07), "rgba(255,255,255,0.76)");
    }
  }

  private drawStickerMark(ctx: CanvasRenderingContext2D, mark: MakeupMark): void {
    ctx.save();
    ctx.translate(mark.x, mark.y);
    ctx.rotate((mark.rotation * Math.PI) / 180);
    const size = mark.radius * 0.9;
    if (mark.id % 3 === 0) {
      drawHeart(ctx, 0, 0, size, rgba(mark.color, mark.alpha));
    } else {
      drawStar(ctx, 0, 0, size, rgba(mark.color, mark.alpha));
    }
    ctx.restore();
  }

  private drawPaintMark(ctx: CanvasRenderingContext2D, mark: MakeupMark): void {
    ctx.save();
    ctx.translate(mark.x, mark.y);
    ctx.rotate((mark.rotation * Math.PI) / 180);
    ctx.strokeStyle = rgba(mark.color, mark.alpha);
    ctx.lineWidth = Math.max(4, mark.radius * 0.22);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-mark.radius * 0.75, Math.sin(mark.id) * mark.radius * 0.25);
    ctx.quadraticCurveTo(0, -mark.radius * 0.5, mark.radius * 0.75, Math.cos(mark.id) * mark.radius * 0.25);
    ctx.stroke();
    ctx.restore();
  }

  private drawFacialFeatures(ctx: CanvasRenderingContext2D, layout: CharacterLayout, now: number): void {
    const s = layout.scale;
    const expression = this.expression;
    const eyeY = layout.face.y - 38 * s;
    const leftEyeX = layout.face.x - 43 * s;
    const rightEyeX = layout.face.x + 43 * s;
    const wink = expression === "silly";
    const closedSmile = expression === "giggle" || expression === "dance";
    const eyeHeight = expression === "surprise" ? 20 * s : 15 * s;

    drawNaturalEye(ctx, leftEyeX, eyeY, 42 * s, eyeHeight, closedSmile, false, s);
    drawNaturalEye(ctx, rightEyeX, eyeY, 42 * s, eyeHeight, wink || closedSmile, true, s);

    ctx.strokeStyle = "rgba(54, 35, 30, 0.68)";
    ctx.lineWidth = 2.5 * s;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(leftEyeX - 28 * s, eyeY - 24 * s);
    ctx.bezierCurveTo(leftEyeX - 12 * s, eyeY - 34 * s, leftEyeX + 10 * s, eyeY - 34 * s, leftEyeX + 29 * s, eyeY - 25 * s);
    ctx.moveTo(rightEyeX - 29 * s, eyeY - 25 * s);
    ctx.bezierCurveTo(rightEyeX - 10 * s, eyeY - 34 * s, rightEyeX + 12 * s, eyeY - 34 * s, rightEyeX + 28 * s, eyeY - 24 * s);
    ctx.stroke();

    const noseX = layout.face.x + 2 * s;
    ctx.strokeStyle = "rgba(128, 76, 58, 0.32)";
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.moveTo(noseX - 5 * s, layout.face.y - 16 * s);
    ctx.bezierCurveTo(noseX - 9 * s, layout.face.y + 1 * s, noseX - 13 * s, layout.face.y + 19 * s, noseX - 4 * s, layout.face.y + 31 * s);
    ctx.stroke();

    ctx.strokeStyle = "rgba(91, 52, 43, 0.32)";
    ctx.lineWidth = 1.8 * s;
    ctx.beginPath();
    ctx.moveTo(noseX - 15 * s, layout.face.y + 34 * s);
    ctx.quadraticCurveTo(noseX - 8 * s, layout.face.y + 30 * s, noseX, layout.face.y + 34 * s);
    ctx.quadraticCurveTo(noseX + 8 * s, layout.face.y + 30 * s, noseX + 15 * s, layout.face.y + 34 * s);
    ctx.stroke();

    ctx.fillStyle = "rgba(76, 43, 36, 0.42)";
    ctx.beginPath();
    ctx.ellipse(noseX - 11 * s, layout.face.y + 34 * s, 2.2 * s, 1.3 * s, -0.2, 0, Math.PI * 2);
    ctx.ellipse(noseX + 12 * s, layout.face.y + 34 * s, 2.2 * s, 1.3 * s, 0.2, 0, Math.PI * 2);
    ctx.fill();

    const mouthY = layout.face.y + 65 * s;
    if (expression === "surprise") {
      drawSurprisedMouth(ctx, layout.face.x, mouthY, s);
    } else {
      const smile =
        expression === "calm"
          ? 0.22
          : expression === "silly"
            ? 0.44
            : 0.52 + Math.sin(now / 160) * 0.04;
      drawNaturalMouth(ctx, layout.face.x, mouthY, 54 * s, 19 * s, smile, s);
    }
  }

  private drawHair(
    ctx: CanvasRenderingContext2D,
    layout: CharacterLayout,
    now: number,
    layer: "back" | "front",
  ): void {
    const s = layout.scale;
    const hairColor = mixHex("#5c3524", this.hair.tintColor, this.hair.tint);
    const darkHair = mixHex(hairColor, "#1f1b18", 0.28);
    const shineColor = mixHex(hairColor, "#ffffff", 0.34 + this.hair.shine * 0.25);
    const lift = this.hair.lift * 34 * s;
    const volume = 1 + this.hair.volume * 0.34;
    const curl = this.hair.curl;
    const wave = this.hair.wave * (1 - this.hair.straight * 0.45);
    const straight = this.hair.straight;

    if (layer === "back") {
      const hairGradient = ctx.createLinearGradient(layout.cx, layout.face.y - layout.face.ry * 1.08, layout.cx, layout.bodyY + 120 * s);
      hairGradient.addColorStop(0, mixHex(hairColor, "#ffffff", 0.08));
      hairGradient.addColorStop(0.42, hairColor);
      hairGradient.addColorStop(1, darkHair);
      ctx.fillStyle = hairGradient;
      ctx.beginPath();
      ctx.moveTo(layout.cx - layout.hair.rx * 0.72 * volume, layout.face.y - layout.face.ry * 0.73 - lift * 0.5);
      ctx.bezierCurveTo(
        layout.cx - layout.hair.rx * 1.07 * volume,
        layout.face.y - layout.face.ry * 0.25 - lift,
        layout.cx - layout.hair.rx * 0.96 * volume,
        layout.bodyY + 58 * s,
        layout.cx - layout.hair.rx * 0.47 * volume,
        layout.bodyY + 128 * s,
      );
      ctx.bezierCurveTo(
        layout.cx - layout.hair.rx * 0.12,
        layout.bodyY + 168 * s,
        layout.cx + layout.hair.rx * 0.12,
        layout.bodyY + 168 * s,
        layout.cx + layout.hair.rx * 0.47 * volume,
        layout.bodyY + 128 * s,
      );
      ctx.bezierCurveTo(
        layout.cx + layout.hair.rx * 0.96 * volume,
        layout.bodyY + 58 * s,
        layout.cx + layout.hair.rx * 1.07 * volume,
        layout.face.y - layout.face.ry * 0.25 - lift,
        layout.cx + layout.hair.rx * 0.72 * volume,
        layout.face.y - layout.face.ry * 0.73 - lift * 0.5,
      );
      ctx.bezierCurveTo(
        layout.cx + layout.hair.rx * 0.42,
        layout.face.y - layout.face.ry * 1.08 - lift,
        layout.cx - layout.hair.rx * 0.42,
        layout.face.y - layout.face.ry * 1.08 - lift,
        layout.cx - layout.hair.rx * 0.72 * volume,
        layout.face.y - layout.face.ry * 0.73 - lift * 0.5,
      );
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(31, 27, 24, 0.18)";
      ctx.beginPath();
      ctx.ellipse(layout.cx, layout.face.y - layout.face.ry * 0.88 - lift * 0.4, layout.face.rx * 0.86, 30 * s, 0, Math.PI, 0);
      ctx.fill();
    }

    const lockCount = layer === "front" ? 24 : 48;
    const partX = layout.cx - 24 * s + Math.sin(now / 1800) * 1.8 * s;
    const crownY = layout.face.y - layout.face.ry * 0.95 - lift * 0.72;
    for (let i = 0; i < lockCount; i += 1) {
      const t = i / (lockCount - 1);
      const side = t * 2 - 1;
      if (layer === "front" && Math.abs(side) > 0.86) {
        continue;
      }
      if (layer === "front" && Math.abs(side) < 0.22) {
        continue;
      }
      const rootBlend = layer === "front" ? 0.38 : 0.82;
      const rootX = partX + side * layout.face.rx * rootBlend + Math.sin(i * 1.43) * 5 * s;
      const rootY = crownY + Math.abs(side) * (layer === "front" ? 30 : 62) * s;
      const length =
        layer === "front"
          ? (42 + Math.abs(side) * 130) * s * (1 - straight * 0.08)
          : 292 * s * (1 - straight * 0.18);
      const curlSwing = Math.sin(now / 540 + i * 0.84) * wave * 12 * s + Math.sin(i * 1.7) * curl * 19 * s;
      const endX =
        layout.cx +
        side * layout.hair.rx * (layer === "front" ? 0.42 + Math.abs(side) * 0.24 : 0.63 + this.hair.volume * 0.14) +
        curlSwing;
      const frontEndY = rootY + length - this.hair.lift * 12 * s;
      const endY =
        layer === "front"
          ? Math.min(
              frontEndY,
              Math.abs(side) > 0.62 ? layout.face.y + 92 * s : layout.face.y - 62 * s + Math.abs(side) * 26 * s,
            )
          : rootY + length + Math.abs(side) * 58 * s - this.hair.lift * 22 * s;
      const cp1X = rootX + side * 44 * s * volume + curlSwing * 0.28;
      const cp1Y = rootY + (layer === "front" ? 42 : 86) * s;
      const cp2X = endX - side * (28 * s + curl * 42 * s) + curlSwing;
      const cp2Y = endY - (layer === "front" ? 42 : 118) * s;

      ctx.strokeStyle = i % 7 === 0 ? shineColor : i % 5 === 0 ? darkHair : hairColor;
      ctx.lineWidth = (layer === "front" ? 4.6 : 6.8) * s * (i % 3 === 0 ? 0.74 : 1);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(rootX, rootY);
      ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);
      ctx.stroke();
    }

    if (layer === "front") {
      const hairlineGradient = ctx.createLinearGradient(layout.cx, crownY - 16 * s, layout.cx, crownY + 64 * s);
      hairlineGradient.addColorStop(0, mixHex(hairColor, "#ffffff", 0.06));
      hairlineGradient.addColorStop(1, darkHair);
      ctx.fillStyle = hairlineGradient;
      ctx.beginPath();
      ctx.moveTo(layout.cx - layout.face.rx * 0.78, crownY + 54 * s);
      ctx.bezierCurveTo(layout.cx - layout.face.rx * 0.48, crownY + 4 * s, partX - 8 * s, crownY - 8 * s, partX + 2 * s, crownY);
      ctx.bezierCurveTo(layout.cx + layout.face.rx * 0.36, crownY + 10 * s, layout.cx + layout.face.rx * 0.78, crownY + 32 * s, layout.cx + layout.face.rx * 0.84, crownY + 63 * s);
      ctx.quadraticCurveTo(layout.cx, crownY + 42 * s, layout.cx - layout.face.rx * 0.78, crownY + 54 * s);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
      ctx.lineWidth = 2 * s;
      ctx.beginPath();
      ctx.moveTo(partX + 4 * s, crownY + 4 * s);
      ctx.bezierCurveTo(layout.cx + 24 * s, crownY + 20 * s, layout.cx + 42 * s, crownY + 56 * s, layout.cx + 50 * s, crownY + 100 * s);
      ctx.stroke();
    }
  }

  private drawAccessories(ctx: CanvasRenderingContext2D, layout: CharacterLayout, now: number): void {
    for (const accessory of this.accessories) {
      const shimmer = 0.85 + Math.sin(now / 180 + accessory.id) * 0.15;
      const color = rgba(accessory.color, shimmer);
      if (accessory.type === "tiara") {
        drawTiara(ctx, layout, color);
      } else if (accessory.type === "bow") {
        drawBow(ctx, layout, accessory.color, accessory.secondary);
      } else if (accessory.type === "star-clips") {
        drawStarClips(ctx, layout, accessory.color);
      } else if (accessory.type === "pearls") {
        drawPearls(ctx, layout);
      } else if (accessory.type === "shell-crown") {
        drawShellCrown(ctx, layout, accessory.color);
      } else if (accessory.type === "hero-mask") {
        drawHeroMask(ctx, layout, accessory.color);
      } else if (accessory.type === "monster-horns") {
        drawMonsterHorns(ctx, layout, accessory.color);
      } else if (accessory.type === "unicorn-horn") {
        drawUnicornHorn(ctx, layout, accessory.color);
      }
    }
  }

  private drawParticles(ctx: CanvasRenderingContext2D, now: number): void {
    for (const particle of this.particles) {
      const alpha = clamp(1 - particle.age / particle.life, 0, 1);
      if (particle.kind === "wind") {
        ctx.strokeStyle = rgba(particle.color, alpha * 0.55);
        ctx.lineWidth = Math.max(1, particle.size * 0.22);
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.quadraticCurveTo(
          particle.x + particle.vx * 80,
          particle.y + Math.sin(now / 100 + particle.id) * 8,
          particle.x + particle.vx * 130,
          particle.y + particle.vy * 130,
        );
        ctx.stroke();
      } else if (particle.kind === "confetti") {
        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rotation + now / 260);
        ctx.fillStyle = rgba(particle.color, alpha);
        ctx.fillRect(-particle.size * 0.5, -particle.size * 0.25, particle.size, particle.size * 0.5);
        ctx.restore();
      } else {
        drawStar(ctx, particle.x, particle.y, particle.size, rgba(particle.color, alpha));
      }
    }
  }

  private drawToolGhosts(ctx: CanvasRenderingContext2D, layout: CharacterLayout, now: number): void {
    for (const piece of this.livePieces.values()) {
      const tool = this.toolForGlyph(piece.glyphId);
      if (!tool || !this.isOnCanvas(piece)) {
        continue;
      }

      if (tool === "dryer") {
        this.drawDryerCone(ctx, piece, layout);
      } else if (tool === "wand") {
        drawStar(ctx, piece.x, piece.y, 18 * layout.scale + Math.sin(now / 120) * 3, rgba(this.selectedTheme.accent, 0.65));
      }

      const image = this.toolImages[tool];
      if (image.complete) {
        const size = 64 * layout.scale;
        ctx.save();
        ctx.translate(piece.x, piece.y);
        ctx.rotate((piece.orientation * Math.PI) / 180);
        ctx.globalAlpha = 0.58;
        ctx.drawImage(image, -size / 2, -size / 2, size, size);
        ctx.restore();
      }
    }
  }

  private drawDryerCone(ctx: CanvasRenderingContext2D, piece: PieceContact, layout: CharacterLayout): void {
    const angle = Math.atan2(layout.hair.y - piece.y, layout.hair.x - piece.x);
    const length = 170 * layout.scale;
    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate(angle);
    const gradient = ctx.createLinearGradient(0, 0, length, 0);
    gradient.addColorStop(0, "rgba(255,255,255,0.32)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(0, -24 * layout.scale);
    ctx.lineTo(length, -70 * layout.scale);
    ctx.lineTo(length, 70 * layout.scale);
    ctx.lineTo(0, 24 * layout.scale);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  private getLayout(): CharacterLayout {
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;
    const scale = clamp(Math.min(width / 930, height / 700), 0.62, 1.22);
    const cx = width * 0.5;
    const cy = height * 0.47;
    const face: Ellipse = { x: cx, y: cy, rx: 108 * scale, ry: 142 * scale };
    const hair: Ellipse = { x: cx, y: cy - 18 * scale, rx: 160 * scale, ry: 188 * scale };
    return {
      width,
      height,
      scale,
      cx,
      cy,
      face,
      hair,
      leftCheek: { x: cx - 61 * scale, y: cy + 28 * scale, rx: 38 * scale, ry: 28 * scale },
      rightCheek: { x: cx + 61 * scale, y: cy + 28 * scale, rx: 38 * scale, ry: 28 * scale },
      leftEye: { x: cx - 42 * scale, y: cy - 37 * scale, rx: 34 * scale, ry: 24 * scale },
      rightEye: { x: cx + 42 * scale, y: cy - 37 * scale, rx: 34 * scale, ry: 24 * scale },
      lips: { x: cx, y: cy + 66 * scale, rx: 42 * scale, ry: 25 * scale },
      headInfluence: { x: cx, y: cy - 12 * scale, rx: 245 * scale, ry: 278 * scale },
      bodyY: cy + 147 * scale,
      revealHotspot: {
        x: width - 92 * scale,
        y: height - 76 * scale,
        r: 56 * scale,
      },
    };
  }

  private makeupZoneAt(x: number, y: number, layout: CharacterLayout): MakeupZone | null {
    if (insideEllipse(x, y, layout.lips)) {
      return "lips";
    }
    if (insideEllipse(x, y, layout.leftEye)) {
      return "left-eye";
    }
    if (insideEllipse(x, y, layout.rightEye)) {
      return "right-eye";
    }
    if (insideEllipse(x, y, layout.leftCheek)) {
      return "left-cheek";
    }
    if (insideEllipse(x, y, layout.rightCheek)) {
      return "right-cheek";
    }
    if (insideEllipse(x, y, layout.face)) {
      return "face";
    }
    return null;
  }

  private addBrushDust(x: number, y: number, color: string, now: number): void {
    for (let i = 0; i < 3; i += 1) {
      this.particles.push({
        id: this.nextId++,
        x: x + randomRange(-14, 14),
        y: y + randomRange(-14, 14),
        vx: randomRange(-0.04, 0.04),
        vy: randomRange(-0.06, -0.01),
        age: 0,
        life: 420 + Math.random() * 260,
        size: randomRange(2, 4),
        color,
        kind: "sparkle",
        rotation: now / 1000 + i,
      });
    }
  }

  private addWind(piece: PieceContact, layout: CharacterLayout, influence: number): void {
    const angle = Math.atan2(layout.hair.y - piece.y, layout.hair.x - piece.x);
    const count = Math.ceil(1 + influence * 4);
    for (let i = 0; i < count; i += 1) {
      const spread = randomRange(-0.4, 0.4);
      this.particles.push({
        id: this.nextId++,
        x: piece.x + Math.cos(angle + spread) * randomRange(12, 30),
        y: piece.y + Math.sin(angle + spread) * randomRange(12, 30),
        vx: Math.cos(angle + spread) * randomRange(0.03, 0.08),
        vy: Math.sin(angle + spread) * randomRange(0.03, 0.08),
        age: 0,
        life: 520 + Math.random() * 260,
        size: randomRange(8, 16),
        color: "#ffffff",
        kind: "wind",
        rotation: randomRange(0, Math.PI),
      });
    }
  }

  private addSparkles(x: number, y: number, count: number, color: string): void {
    for (let i = 0; i < count; i += 1) {
      const angle = randomRange(0, Math.PI * 2);
      const speed = randomRange(0.04, 0.22);
      this.particles.push({
        id: this.nextId++,
        x: x + randomRange(-26, 26),
        y: y + randomRange(-26, 26),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.025,
        age: 0,
        life: randomRange(650, 1450),
        size: randomRange(3, 9),
        color: Math.random() < 0.28 ? "#ffffff" : color,
        kind: "sparkle",
        rotation: randomRange(0, Math.PI),
      });
    }
  }

  private addConfetti(count: number): void {
    const colors = [...this.selectedTheme.palette, this.selectedTheme.accent, "#ffffff"];
    for (let i = 0; i < count; i += 1) {
      this.particles.push({
        id: this.nextId++,
        x: randomRange(30, this.canvas.clientWidth - 30),
        y: randomRange(-60, 30),
        vx: randomRange(-0.035, 0.035),
        vy: randomRange(0.08, 0.22),
        age: 0,
        life: randomRange(1600, 3200),
        size: randomRange(6, 14),
        color: colors[Math.floor(Math.random() * colors.length)],
        kind: "confetti",
        rotation: randomRange(0, Math.PI),
      });
    }
  }

  private updateParticles(dt: number): void {
    for (const particle of this.particles) {
      particle.age += dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      if (particle.kind === "confetti") {
        particle.vy += 0.00004 * dt;
      }
    }
    this.particles = this.particles.filter((particle) => particle.age < particle.life);
    if (this.particles.length > 460) {
      this.particles.splice(0, this.particles.length - 460);
    }
  }

  private updateHair(dt: number): void {
    const decay = dt / 1000;
    this.hair.volume = approach(this.hair.volume, 0.3, decay * 0.035);
    this.hair.lift = approach(this.hair.lift, 0.14, decay * 0.04);
    this.hair.wave = approach(this.hair.wave, 0.24, decay * 0.03);
    this.hair.straight = approach(this.hair.straight, 0.28, decay * 0.02);
    this.hair.curl = approach(this.hair.curl, 0.18, decay * 0.018);
  }

  private toolForGlyph(glyphId: number): ToolId | null {
    for (const tool of toolOrder) {
      if (this.bindings[tool] === glyphId) {
        return tool;
      }
    }
    return null;
  }

  private isOnCanvas(piece: PieceContact): boolean {
    return piece.x >= -80 && piece.y >= -80 && piece.x <= this.canvas.clientWidth + 80 && piece.y <= this.canvas.clientHeight + 80;
  }

  private captureBefore(): void {
    if (!this.canvas.width || this.makeupMarks.length > 0 || this.accessories.length > 0) {
      return;
    }
    window.setTimeout(() => {
      try {
        this.beforeImage.src = this.canvas.toDataURL("image/png");
      } catch (error) {
        console.warn("Before snapshot failed.", error);
      }
    }, 80);
  }

  private captureAfter(): void {
    try {
      this.afterImage.src = this.canvas.toDataURL("image/png");
    } catch (error) {
      console.warn("After snapshot failed.", error);
    }
  }
}

function createDefaultHair(theme: Theme): HairState {
  return {
    volume: 0.3,
    curl: 0.18,
    straight: 0.28,
    lift: 0.14,
    wave: 0.24,
    dry: 0.2,
    tint: 0,
    tintColor: theme.hairTint,
    shine: 0.18,
  };
}

function createToolImages(): Record<ToolId, HTMLImageElement> {
  const images = {} as Record<ToolId, HTMLImageElement>;
  for (const tool of toolOrder) {
    const image = new Image();
    image.src = toolMeta[tool].img;
    images[tool] = image;
  }
  return images;
}

function readBindings(): Record<ToolId, number> {
  const defaults = {
    brush: toolMeta.brush.defaultGlyph,
    dryer: toolMeta.dryer.defaultGlyph,
    wand: toolMeta.wand.defaultGlyph,
  };
  try {
    const parsed = JSON.parse(localStorage.getItem(bindingStorageKey) || "{}") as Partial<Record<ToolId, unknown>>;
    for (const tool of toolOrder) {
      const value = parsed[tool];
      if (typeof value === "number" && Number.isFinite(value) && value > 0) {
        defaults[tool] = Math.round(value);
      }
    }
  } catch {
    // Defaults are enough when storage is blocked or malformed.
  }
  return defaults;
}

function dryerInfluence(piece: PieceContact, layout: CharacterLayout): number {
  const distanceToHair = distance(piece.x, piece.y, layout.hair.x, layout.hair.y);
  const reach = layout.hair.rx * 1.55;
  return clamp(1 - distanceToHair / reach, 0, 1);
}

function isEnded(contact: SurfaceContact): boolean {
  return contact.phase === BoardContactPhase.Ended || contact.phase === BoardContactPhase.Canceled;
}

function insideEllipse(x: number, y: number, ellipse: Ellipse): boolean {
  const dx = (x - ellipse.x) / ellipse.rx;
  const dy = (y - ellipse.y) / ellipse.ry;
  return dx * dx + dy * dy <= 1;
}

function getElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Missing #${id}`);
  }
  return element as T;
}

function getCanvasContext(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Canvas 2D context unavailable.");
  }
  return context;
}

function traceFacePath(ctx: CanvasRenderingContext2D, layout: CharacterLayout): void {
  const face = layout.face;
  ctx.beginPath();
  ctx.moveTo(face.x, face.y - face.ry * 0.98);
  ctx.bezierCurveTo(
    face.x - face.rx * 0.77,
    face.y - face.ry * 0.96,
    face.x - face.rx * 1.02,
    face.y - face.ry * 0.3,
    face.x - face.rx * 0.9,
    face.y + face.ry * 0.2,
  );
  ctx.bezierCurveTo(
    face.x - face.rx * 0.78,
    face.y + face.ry * 0.72,
    face.x - face.rx * 0.34,
    face.y + face.ry * 1.02,
    face.x,
    face.y + face.ry * 1.05,
  );
  ctx.bezierCurveTo(
    face.x + face.rx * 0.34,
    face.y + face.ry * 1.02,
    face.x + face.rx * 0.78,
    face.y + face.ry * 0.72,
    face.x + face.rx * 0.9,
    face.y + face.ry * 0.2,
  );
  ctx.bezierCurveTo(
    face.x + face.rx * 1.02,
    face.y - face.ry * 0.3,
    face.x + face.rx * 0.77,
    face.y - face.ry * 0.96,
    face.x,
    face.y - face.ry * 0.98,
  );
  ctx.closePath();
}

function drawNaturalEye(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  closed: boolean,
  mirror: boolean,
  scale: number,
): void {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (closed) {
    ctx.strokeStyle = "#3b2825";
    ctx.lineWidth = 2.8 * scale;
    ctx.beginPath();
    ctx.moveTo(x - width * 0.48, y - height * 0.1);
    ctx.bezierCurveTo(x - width * 0.2, y + height * 0.56, x + width * 0.22, y + height * 0.56, x + width * 0.5, y - height * 0.08);
    ctx.stroke();

    ctx.strokeStyle = "rgba(45, 31, 28, 0.58)";
    ctx.lineWidth = 1.2 * scale;
    for (let i = 0; i < 3; i += 1) {
      const lashX = x + (mirror ? 1 : -1) * (width * (0.25 + i * 0.08));
      ctx.beginPath();
      ctx.moveTo(lashX, y + height * 0.2);
      ctx.lineTo(lashX + (mirror ? 1 : -1) * 5 * scale, y + height * 0.44 + i * 0.8 * scale);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  ctx.beginPath();
  ctx.moveTo(x - width * 0.5, y);
  ctx.bezierCurveTo(x - width * 0.28, y - height * 0.92, x + width * 0.28, y - height * 0.92, x + width * 0.5, y);
  ctx.bezierCurveTo(x + width * 0.27, y + height * 0.58, x - width * 0.27, y + height * 0.58, x - width * 0.5, y);
  ctx.closePath();

  const sclera = ctx.createLinearGradient(x, y - height, x, y + height);
  sclera.addColorStop(0, "#fffdf8");
  sclera.addColorStop(1, "#ead8cf");
  ctx.fillStyle = sclera;
  ctx.fill();

  ctx.save();
  ctx.clip();
  const irisRadius = height * 0.72;
  const irisGradient = ctx.createRadialGradient(x - irisRadius * 0.28, y - irisRadius * 0.34, irisRadius * 0.1, x, y, irisRadius);
  irisGradient.addColorStop(0, "#8b6a45");
  irisGradient.addColorStop(0.58, "#5e3f2b");
  irisGradient.addColorStop(1, "#2f211a");
  ctx.fillStyle = irisGradient;
  ctx.beginPath();
  ctx.arc(x, y + height * 0.02, irisRadius, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1b1412";
  ctx.beginPath();
  ctx.arc(x, y + height * 0.02, irisRadius * 0.42, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  ctx.beginPath();
  ctx.arc(x - irisRadius * 0.3, y - irisRadius * 0.34, irisRadius * 0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = "#392521";
  ctx.lineWidth = 2.2 * scale;
  ctx.beginPath();
  ctx.moveTo(x - width * 0.5, y);
  ctx.bezierCurveTo(x - width * 0.28, y - height * 0.92, x + width * 0.28, y - height * 0.92, x + width * 0.5, y);
  ctx.stroke();

  ctx.strokeStyle = "rgba(78, 49, 41, 0.4)";
  ctx.lineWidth = 1.2 * scale;
  ctx.beginPath();
  ctx.moveTo(x - width * 0.44, y + height * 0.06);
  ctx.bezierCurveTo(x - width * 0.18, y + height * 0.56, x + width * 0.18, y + height * 0.56, x + width * 0.44, y + height * 0.06);
  ctx.stroke();

  ctx.strokeStyle = "rgba(45, 31, 28, 0.58)";
  ctx.lineWidth = 1.1 * scale;
  for (let i = 0; i < 4; i += 1) {
    const lashX = x + (mirror ? 1 : -1) * (width * (0.29 + i * 0.055));
    const lashY = y - height * (0.34 - i * 0.03);
    ctx.beginPath();
    ctx.moveTo(lashX, lashY);
    ctx.lineTo(lashX + (mirror ? 1 : -1) * 4.5 * scale, lashY - (4 - i) * 0.6 * scale);
    ctx.stroke();
  }
  ctx.restore();
}

function drawNaturalMouth(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  smile: number,
  scale: number,
): void {
  const cornerLift = smile * 8 * scale;
  const centerDrop = smile * 3 * scale;
  const lipGradient = ctx.createLinearGradient(x, y - height, x, y + height);
  lipGradient.addColorStop(0, "#b65a63");
  lipGradient.addColorStop(0.52, "#d47a83");
  lipGradient.addColorStop(1, "#9e4755");

  ctx.fillStyle = lipGradient;
  ctx.beginPath();
  ctx.moveTo(x - width * 0.5, y - cornerLift);
  ctx.bezierCurveTo(x - width * 0.34, y - height * 0.68, x - width * 0.12, y - height * 0.5, x, y - height * 0.1);
  ctx.bezierCurveTo(x + width * 0.12, y - height * 0.5, x + width * 0.34, y - height * 0.68, x + width * 0.5, y - cornerLift);
  ctx.bezierCurveTo(x + width * 0.34, y + height * 0.72 + centerDrop, x - width * 0.34, y + height * 0.72 + centerDrop, x - width * 0.5, y - cornerLift);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(95, 43, 51, 0.52)";
  ctx.lineWidth = 1.7 * scale;
  ctx.beginPath();
  ctx.moveTo(x - width * 0.45, y - cornerLift * 0.68);
  ctx.bezierCurveTo(x - width * 0.18, y + centerDrop * 0.55, x + width * 0.18, y + centerDrop * 0.55, x + width * 0.45, y - cornerLift * 0.68);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 218, 213, 0.42)";
  ctx.lineWidth = 1.2 * scale;
  ctx.beginPath();
  ctx.moveTo(x - width * 0.22, y + height * 0.38);
  ctx.quadraticCurveTo(x, y + height * 0.54 + centerDrop, x + width * 0.22, y + height * 0.38);
  ctx.stroke();
}

function drawSurprisedMouth(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
  const lipGradient = ctx.createRadialGradient(x - 4 * scale, y - 8 * scale, 3 * scale, x, y, 26 * scale);
  lipGradient.addColorStop(0, "#d7828b");
  lipGradient.addColorStop(0.68, "#9e4755");
  lipGradient.addColorStop(1, "#72303e");
  ctx.fillStyle = lipGradient;
  ctx.beginPath();
  ctx.ellipse(x, y, 17 * scale, 24 * scale, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#44232d";
  ctx.beginPath();
  ctx.ellipse(x, y + 2 * scale, 10 * scale, 16 * scale, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 217, 213, 0.4)";
  ctx.beginPath();
  ctx.ellipse(x - 5 * scale, y - 8 * scale, 4 * scale, 7 * scale, -0.2, 0, Math.PI * 2);
  ctx.fill();
}

function drawTiara(ctx: CanvasRenderingContext2D, layout: CharacterLayout, color: string): void {
  const s = layout.scale;
  const y = layout.face.y - layout.face.ry * 0.9;
  ctx.fillStyle = color;
  ctx.strokeStyle = "rgba(105, 71, 21, 0.35)";
  ctx.lineWidth = 2 * s;
  ctx.beginPath();
  ctx.moveTo(layout.cx - 54 * s, y + 28 * s);
  ctx.lineTo(layout.cx - 32 * s, y - 10 * s);
  ctx.lineTo(layout.cx - 12 * s, y + 22 * s);
  ctx.lineTo(layout.cx, y - 24 * s);
  ctx.lineTo(layout.cx + 12 * s, y + 22 * s);
  ctx.lineTo(layout.cx + 32 * s, y - 10 * s);
  ctx.lineTo(layout.cx + 54 * s, y + 28 * s);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  drawStar(ctx, layout.cx, y - 19 * s, 8 * s, "#ffffff");
}

function drawBow(ctx: CanvasRenderingContext2D, layout: CharacterLayout, color: string, secondary: string): void {
  const s = layout.scale;
  const x = layout.cx + 94 * s;
  const y = layout.face.y - layout.face.ry * 0.62;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x - 20 * s, y, 27 * s, 20 * s, -0.5, 0, Math.PI * 2);
  ctx.ellipse(x + 20 * s, y, 27 * s, 20 * s, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = secondary;
  ctx.beginPath();
  ctx.arc(x, y, 10 * s, 0, Math.PI * 2);
  ctx.fill();
}

function drawStarClips(ctx: CanvasRenderingContext2D, layout: CharacterLayout, color: string): void {
  const s = layout.scale;
  drawStar(ctx, layout.cx - 105 * s, layout.face.y - 52 * s, 13 * s, color);
  drawStar(ctx, layout.cx + 105 * s, layout.face.y - 22 * s, 10 * s, "#ffffff");
  drawStar(ctx, layout.cx + 123 * s, layout.face.y - 42 * s, 8 * s, color);
}

function drawPearls(ctx: CanvasRenderingContext2D, layout: CharacterLayout): void {
  const s = layout.scale;
  ctx.fillStyle = "#fff8de";
  for (let i = 0; i < 11; i += 1) {
    const t = i / 10;
    const x = layout.cx - 54 * s + t * 108 * s;
    const y = layout.bodyY + 26 * s + Math.sin(t * Math.PI) * 26 * s;
    ctx.beginPath();
    ctx.arc(x, y, 5 * s, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawShellCrown(ctx: CanvasRenderingContext2D, layout: CharacterLayout, color: string): void {
  const s = layout.scale;
  const y = layout.face.y - layout.face.ry * 0.9;
  ctx.fillStyle = color;
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.ellipse(layout.cx + i * 24 * s, y + Math.abs(i) * 8 * s, 14 * s, 24 * s, i * 0.22, Math.PI, 0);
    ctx.fill();
  }
}

function drawHeroMask(ctx: CanvasRenderingContext2D, layout: CharacterLayout, color: string): void {
  const s = layout.scale;
  const y = layout.face.y - 35 * s;
  ctx.fillStyle = rgba(color, 0.82);
  roundedRect(ctx, layout.cx - 78 * s, y - 24 * s, 156 * s, 44 * s, 22 * s);
  ctx.fill();
  ctx.fillStyle = "#f5c3a9";
  ctx.beginPath();
  ctx.ellipse(layout.cx - 42 * s, y, 22 * s, 13 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(layout.cx + 42 * s, y, 22 * s, 13 * s, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawMonsterHorns(ctx: CanvasRenderingContext2D, layout: CharacterLayout, color: string): void {
  const s = layout.scale;
  const y = layout.face.y - layout.face.ry * 0.92;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(layout.cx - 75 * s, y + 24 * s);
  ctx.quadraticCurveTo(layout.cx - 104 * s, y - 44 * s, layout.cx - 45 * s, y);
  ctx.closePath();
  ctx.moveTo(layout.cx + 75 * s, y + 24 * s);
  ctx.quadraticCurveTo(layout.cx + 104 * s, y - 44 * s, layout.cx + 45 * s, y);
  ctx.closePath();
  ctx.fill();
}

function drawUnicornHorn(ctx: CanvasRenderingContext2D, layout: CharacterLayout, color: string): void {
  const s = layout.scale;
  const x = layout.cx;
  const y = layout.face.y - layout.face.ry * 0.96;
  ctx.fillStyle = "#fff6d2";
  ctx.beginPath();
  ctx.moveTo(x - 16 * s, y + 28 * s);
  ctx.lineTo(x, y - 54 * s);
  ctx.lineTo(x + 16 * s, y + 28 * s);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.moveTo(x - 10 * s, y + 18 * s);
  ctx.lineTo(x + 8 * s, y + 2 * s);
  ctx.moveTo(x - 5 * s, y - 10 * s);
  ctx.lineTo(x + 5 * s, y - 22 * s);
  ctx.stroke();
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? size : size * 0.42;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 24, size / 24);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 9);
  ctx.bezierCurveTo(-16, -4, -10, -14, 0, -6);
  ctx.bezierCurveTo(10, -14, 16, -4, 0, 9);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function distance(ax: number, ay: number, bx: number, by: number): number {
  return Math.hypot(ax - bx, ay - by);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function approach(value: number, target: number, amount: number): number {
  if (value < target) {
    return Math.min(target, value + amount);
  }
  return Math.max(target, value - amount);
}

function randomRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function shortestAngle(degrees: number): number {
  return ((((degrees + 180) % 360) + 360) % 360) - 180;
}

function rgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const value = Number.parseInt(clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean, 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return `rgba(${r}, ${g}, ${b}, ${clamp(alpha, 0, 1)})`;
}

function mixHex(a: string, b: string, t: number): string {
  const ca = parseHex(a);
  const cb = parseHex(b);
  const mix = (from: number, to: number) => Math.round(from + (to - from) * clamp(t, 0, 1));
  return `rgb(${mix(ca.r, cb.r)}, ${mix(ca.g, cb.g)}, ${mix(ca.b, cb.b)})`;
}

function parseHex(hex: string): { r: number; g: number; b: number } {
  const rgbMatch = hex.match(/^rgb\(\s*(\d+),\s*(\d+),\s*(\d+)\s*\)$/i);
  if (rgbMatch) {
    return {
      r: Number(rgbMatch[1]),
      g: Number(rgbMatch[2]),
      b: Number(rgbMatch[3]),
    };
  }
  const clean = hex.replace("#", "");
  const value = Number.parseInt(clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
}

const game = new GlowUpStudio();

if (import.meta.hot) {
  import.meta.hot.dispose(() => game.dispose());
}
