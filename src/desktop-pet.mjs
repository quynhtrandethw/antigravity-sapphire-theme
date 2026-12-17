import { execFileSync, spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { REPO_ROOT, getThemeById, getUserPaths, writeJsonAtomic } from './config.mjs';

export function findCscExe(env = process.env) {
  if (process.platform !== 'win32') return '';
  const winDir = env.WINDIR || 'C:\\Windows';
  const cands = [
    path.join(winDir, 'Microsoft.NET', 'Framework64', 'v4.0.30319', 'csc.exe'),
    path.join(winDir, 'Microsoft.NET', 'Framework', 'v4.0.30319', 'csc.exe'),
  ];
  for (const c of cands) {
    if (fs.existsSync(c)) return c;
  }
  return '';
}

export function ensureDesktopPetsBinary({ rootDir = REPO_ROOT, binFile = '' } = {}) {
  if (process.platform !== 'win32') return { ok: false, reason: 'win32-only', binPath: '' };
  const csc = findCscExe();
  if (!csc) return { ok: false, reason: 'csc-not-found', binPath: '' };

  const srcPath = path.join(rootDir, 'src', 'native', 'DesktopPets.cs');
  if (!fs.existsSync(srcPath)) return { ok: false, reason: 'source-missing', binPath: '' };

  const targetBin = binFile || path.join(rootDir, 'bin', 'DesktopPets.exe');
  const hashFile = `${targetBin}.sha256`;
  const srcHash = crypto.createHash('sha256').update(fs.readFileSync(srcPath)).digest('hex');

  if (fs.existsSync(targetBin) && fs.existsSync(hashFile)) {
    try {
      if (fs.readFileSync(hashFile, 'utf8').trim() === srcHash) {
        return { ok: true, cached: true, binPath: targetBin };
      }
    } catch {}
  }

  fs.mkdirSync(path.dirname(targetBin), { recursive: true });
  execFileSync(
    csc,
    [
      '/nologo',
      '/target:winexe',
      '/optimize+',
      '/r:System.Windows.Forms.dll',
      '/r:System.Drawing.dll',
      `/out:${targetBin}`,
      srcPath,
    ],
    { encoding: 'utf8', windowsHide: true }
  );
  fs.writeFileSync(hashFile, srcHash, 'utf8');
  return { ok: true, cached: false, binPath: targetBin };
}

export function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err && err.code === 'EPERM';
  }
}

export class DesktopPetSupervisor {
  constructor(options = {}) {
    this.homeDir = options.homeDir || os.homedir();
    this.rootDir = options.rootDir || REPO_ROOT;
    this.watchProcess = options.watchProcess || 'Antigravity';
    this.activity = 'idle';
    this.child = null;
  }

  getPaths() {
    return getUserPaths(this.homeDir);
  }

  _writeState(cfg, active) {
    const { petStateFile } = this.getPaths();
    const theme = getThemeById(cfg?.theme?.preset);
    writeJsonAtomic(petStateFile, {
      active: Boolean(active),
      mode: cfg?.pets?.mode || 'dock',
      activity: this.activity || 'idle',
      claude: cfg?.pets?.claude !== false,
      gemini: cfg?.pets?.gemini !== false,
      petHat: theme?.petHat || 'santa',
      updatedAt: Date.now(),
    });
  }

  setActivity(activity, cfg = null) {
    this.activity = activity === 'working' || activity === 'thinking' || activity === 'celebrate' ? activity : 'idle';
    if (cfg && cfg.enabled && cfg.pets?.enabled !== false && cfg.pets?.mode === 'desktop') {
      this._writeState(cfg, true);
    }
  }

  consumeCommand() {
    const { petCmdFile } = this.getPaths();
    if (!fs.existsSync(petCmdFile)) return '';
    try {
      const cmd = fs.readFileSync(petCmdFile, 'utf8').trim().toLowerCase();
      fs.unlinkSync(petCmdFile);
      return cmd;
    } catch {
      return '';
    }
  }

  isRunning() {
    if (this.child && this.child.exitCode === null && !this.child.killed) return true;
    const { petPidFile } = this.getPaths();
    try {
      if (!fs.existsSync(petPidFile)) return false;
      const pid = Number.parseInt(fs.readFileSync(petPidFile, 'utf8').trim(), 10);
      return isPidAlive(pid);
    } catch {
      return false;
    }
  }

  sync(cfg, hasActiveHost = true) {
    const wantDesktop =
      process.platform === 'win32' &&
      Boolean(hasActiveHost) &&
      Boolean(cfg?.enabled) &&
      cfg?.pets?.enabled !== false &&
      cfg?.ui?.mascots !== false &&
      cfg?.pets?.mode === 'desktop';

    if (!wantDesktop) {
      this.stop(cfg);
      return { active: false };
    }

    this._writeState(cfg, true);
    if (this.isRunning()) return { active: true, running: true };

    const { petBinFile, petPidFile, petStateFile, petCmdFile } = this.getPaths();
    const compiled = ensureDesktopPetsBinary({ rootDir: this.rootDir, binFile: petBinFile });
    if (!compiled.ok) return { active: false, error: compiled.reason };

    try { fs.unlinkSync(petCmdFile); } catch {}
    const proc = spawn(
      compiled.binPath,
      [
        '--state-file',
        petStateFile,
        '--cmd-file',
        petCmdFile,
        '--watch-process',
        this.watchProcess,
      ],
      {
        cwd: path.dirname(compiled.binPath),
        detached: true,
        stdio: 'ignore',
        windowsHide: true,
      }
    );
    proc.unref();
    this.child = proc;
    if (proc.pid) {
      fs.mkdirSync(path.dirname(petPidFile), { recursive: true });
      fs.writeFileSync(petPidFile, String(proc.pid), 'utf8');
    }
    return { active: true, started: true, pid: proc.pid || null };
  }

  stop(cfg = null) {
    const { petPidFile, petStateFile } = this.getPaths();
    try { this._writeState(cfg || {}, false); } catch {}
    if (this.child && this.child.exitCode === null) {
      try { process.kill(this.child.pid, 'SIGTERM'); } catch {}
    }
    this.child = null;
    try {
      if (fs.existsSync(petPidFile)) {
        const pid = Number.parseInt(fs.readFileSync(petPidFile, 'utf8').trim(), 10);
        if (pid && isPidAlive(pid)) {
          try { process.kill(pid, 'SIGTERM'); } catch {}
        }
        fs.unlinkSync(petPidFile);
      }
    } catch {}
    try {
      if (fs.existsSync(petStateFile)) {
        writeJsonAtomic(petStateFile, { active: false, mode: 'dock', updatedAt: Date.now() });
      }
    } catch {}
  }
}
