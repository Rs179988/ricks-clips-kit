import fs from 'node:fs';
import path from 'node:path';
import type { StudioProject } from '../types.js';

export const DEFAULT_ROOM_BOUNDS = {
  minX: -4.4,
  maxX: 4.4,
  minY: 0.9,
  maxY: 3.8,
  minZ: -3.2,
  maxZ: 5.8,
};

function createEmptyProject(
  projectId = 'untitled_short',
  title = 'Untitled AI Studio Short',
  aspect: '9:16' | '16:9' = '9:16',
): StudioProject {
  return {
    projectId,
    title,
    fps: 30,
    resolution: aspect === '9:16' ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 },
    aspect,
    shots: [],
    sfxCues: [],
    assets: [],
    updatedAt: new Date().toISOString(),
  };
}

export class StudioStateStore {
  private project: StudioProject;
  private history: StudioProject[] = [];
  private readonly maxHistory = 20;

  constructor(initial?: StudioProject) {
    this.project = initial ?? createEmptyProject();
  }

  get(): StudioProject {
    return this.project;
  }

  reset(projectId: string, title: string, aspect: '9:16' | '16:9' = '9:16'): StudioProject {
    this.pushSnapshot();
    this.project = createEmptyProject(projectId, title, aspect);
    return this.project;
  }

  touch(): void {
    this.project.updatedAt = new Date().toISOString();
  }

  pushSnapshot(): void {
    this.history.push(structuredClone(this.project));
    if (this.history.length > this.maxHistory) {
      this.history.shift();
    }
  }

  undo(): StudioProject | null {
    const prev = this.history.pop();
    if (!prev) return null;
    this.project = prev;
    return this.project;
  }

  saveToFile(filePath: string): string {
    const abs = path.resolve(filePath);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, JSON.stringify(this.project, null, 2), 'utf8');
    return abs;
  }

  loadFromFile(filePath: string): StudioProject {
    const abs = path.resolve(filePath);
    const raw = fs.readFileSync(abs, 'utf8');
    this.pushSnapshot();
    this.project = JSON.parse(raw) as StudioProject;
    return this.project;
  }
}

export const studioStore = new StudioStateStore();
