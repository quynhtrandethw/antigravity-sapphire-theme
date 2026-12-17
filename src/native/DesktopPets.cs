using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.RegularExpressions;
using System.Windows.Forms;

namespace SapphireDesktopPets
{
    internal static class Native
    {
        public const int WS_EX_LAYERED = 0x80000;
        public const int WS_EX_TRANSPARENT = 0x20;
        public const int WS_EX_TOOLWINDOW = 0x80;
        public const int WS_EX_TOPMOST = 0x08;
        public const int WS_EX_NOACTIVATE = 0x08000000;
        public const int ULW_ALPHA = 0x02;
        public const byte AC_SRC_OVER = 0x00;
        public const byte AC_SRC_ALPHA = 0x01;

        [StructLayout(LayoutKind.Sequential)]
        public struct POINT
        {
            public int x;
            public int y;
            public POINT(int x, int y) { this.x = x; this.y = y; }
        }

        [StructLayout(LayoutKind.Sequential)]
        public struct SIZE
        {
            public int cx;
            public int cy;
            public SIZE(int cx, int cy) { this.cx = cx; this.cy = cy; }
        }

        [StructLayout(LayoutKind.Sequential, Pack = 1)]
        public struct BLENDFUNCTION
        {
            public byte BlendOp;
            public byte BlendFlags;
            public byte SourceConstantAlpha;
            public byte AlphaFormat;
        }

        [DllImport("user32.dll")]
        public static extern bool SetProcessDPIAware();

        [DllImport("user32.dll", ExactSpelling = true, SetLastError = true)]
        public static extern bool UpdateLayeredWindow(
            IntPtr hwnd, IntPtr hdcDst, ref POINT pptDst, ref SIZE psize,
            IntPtr hdcSrc, ref POINT pprSrc, int crKey, ref BLENDFUNCTION pblend, int dwFlags);

        [DllImport("user32.dll", ExactSpelling = true)]
        public static extern IntPtr GetDC(IntPtr hWnd);

        [DllImport("user32.dll", ExactSpelling = true)]
        public static extern int ReleaseDC(IntPtr hWnd, IntPtr hDC);

        [DllImport("gdi32.dll", ExactSpelling = true, SetLastError = true)]
        public static extern IntPtr CreateCompatibleDC(IntPtr hDC);

        [DllImport("gdi32.dll", ExactSpelling = true, SetLastError = true)]
        public static extern bool DeleteDC(IntPtr hdc);

        [DllImport("gdi32.dll", ExactSpelling = true)]
        public static extern IntPtr SelectObject(IntPtr hDC, IntPtr hObject);

        [DllImport("gdi32.dll", ExactSpelling = true, SetLastError = true)]
        public static extern bool DeleteObject(IntPtr hObject);
    }

    internal sealed class PetStateData
    {
        public bool Active = true;
        public string Mode = "desktop";
        public string Activity = "idle";
        public bool ShowClaude = true;
        public bool ShowGemini = true;
        public string PetHat = "santa";
    }

    internal static class PetArt
    {
        public const int CanvasW = 120;
        public const int CanvasH = 108;
        public const int Px = 3;

        private static readonly string[] CrabGrid = new[]
        {
            "..1111111111..",
            ".122222222221.",
            "11131111113111",
            "11131111113111",
            "16111111111161",
            ".411111111114.",
            "..1.1....1.1.."
        };

        private static readonly string[] GeminiGrid = new[]
        {
            ".RR........BB.",
            ".R5R..75..B7B.",
            "YYrRRRRBBBBbbB",
            "YY3YRRRRBB3BBB",
            "Y6YYGGGGGGGB6B",
            ".GGGGGGGGGGGG.",
            "..G.G....G.G.."
        };

        private static readonly string[] SantaGrid = new[]
        {
            "....22..",
            "...111..",
            "..11131.",
            ".222222."
        };

        private static readonly string[] Spark4Grid = new[]
        {
            "..R..",
            ".R7B.",
            "Y757B",
            ".Y7G.",
            "..G.."
        };

        private static readonly string[] HeartGrid = new[]
        {
            ".1.1.",
            "13221",
            "12221",
            ".121.",
            "..1.."
        };

        private static readonly string[] KeyboardGrid = new[]
        {
            ".2222222222.",
            "1abcdefabcdf",
            "13w3w3w3w3w1",
            ".1111111111."
        };

        private static readonly string[] ZzzGrid = new[]
        {
            "555",
            "..5",
            ".5.",
            "555"
        };

        private static readonly Dictionary<char, Color> CrabPal = new Dictionary<char, Color>
        {
            {'1', ColorTranslator.FromHtml("#d97757")},
            {'2', ColorTranslator.FromHtml("#f0a37e")},
            {'3', ColorTranslator.FromHtml("#141413")},
            {'4', ColorTranslator.FromHtml("#a3482c")},
            {'5', ColorTranslator.FromHtml("#fde68a")},
            {'6', ColorTranslator.FromHtml("#fda4af")}
        };

        private static readonly Dictionary<char, Color> GeminiPal = new Dictionary<char, Color>
        {
            {'1', ColorTranslator.FromHtml("#4285f4")},
            {'R', ColorTranslator.FromHtml("#ea4335")},
            {'r', ColorTranslator.FromHtml("#ff7a6b")},
            {'Y', ColorTranslator.FromHtml("#fbbc04")},
            {'y', ColorTranslator.FromHtml("#fde047")},
            {'G', ColorTranslator.FromHtml("#34a853")},
            {'g', ColorTranslator.FromHtml("#4ade80")},
            {'B', ColorTranslator.FromHtml("#4285f4")},
            {'b', ColorTranslator.FromHtml("#60a5fa")},
            {'3', ColorTranslator.FromHtml("#141413")},
            {'5', ColorTranslator.FromHtml("#ffffff")},
            {'6', ColorTranslator.FromHtml("#f9a8d4")},
            {'7', ColorTranslator.FromHtml("#e0f2fe")}
        };

        private static readonly Dictionary<char, Color> SantaPal = new Dictionary<char, Color>
        {
            {'1', ColorTranslator.FromHtml("#ef4444")},
            {'2', ColorTranslator.FromHtml("#ffffff")},
            {'3', ColorTranslator.FromHtml("#fca5a5")}
        };

        private static readonly Dictionary<char, Color> HeartPal = new Dictionary<char, Color>
        {
            {'1', ColorTranslator.FromHtml("#fb7185")},
            {'2', ColorTranslator.FromHtml("#fda4af")},
            {'3', ColorTranslator.FromHtml("#ffe4e6")}
        };

        private static readonly Color[] GeminiKeys = new[]
        {
            ColorTranslator.FromHtml("#ea4335"),
            ColorTranslator.FromHtml("#fbbc04"),
            ColorTranslator.FromHtml("#34a853"),
            ColorTranslator.FromHtml("#4285f4")
        };

        private static readonly Color[] ClaudeKeys = new[]
        {
            ColorTranslator.FromHtml("#f97316"),
            ColorTranslator.FromHtml("#fde047"),
            ColorTranslator.FromHtml("#38bdf8"),
            ColorTranslator.FromHtml("#fb7185")
        };

        private static readonly Dictionary<int, SolidBrush> BrushCache = new Dictionary<int, SolidBrush>();

        private static SolidBrush GetBrush(Color c)
        {
            int argb = c.ToArgb();
            SolidBrush br;
            if (!BrushCache.TryGetValue(argb, out br))
            {
                br = new SolidBrush(c);
                BrushCache[argb] = br;
            }
            return br;
        }

        private static void DrawGrid(
            Graphics g, string[] grid, Dictionary<char, Color> pal,
            float ox, float oy, int px, bool blink, bool happy, bool focused, bool mirror, bool alt)
        {
            for (int r = 0; r < grid.Length; r++)
            {
                string row = grid[r];
                int len = row.Length;
                for (int i = 0; i < len; i++)
                {
                    int c = mirror ? (len - 1 - i) : i;
                    char ch = row[c];
                    if (ch == '.') continue;
                    Color fill;
                    if (!pal.TryGetValue(ch, out fill)) fill = Color.White;

                    if (happy && ch == '3')
                    {
                        fill = r <= 2 ? (pal.ContainsKey('R') ? pal['R'] : pal['1']) : pal['6'];
                    }
                    else if (blink && ch == '3' && r == 3)
                    {
                        fill = pal.ContainsKey('2') ? pal['2'] : (pal.ContainsKey('r') ? pal['r'] : pal['1']);
                    }
                    else if (focused && ch == '3' && r == 2)
                    {
                        fill = pal['6'];
                    }
                    else if ((grid == CrabGrid || grid == GeminiGrid) && r == 6)
                    {
                        if (alt && (c == 2 || c == 11)) continue;
                        if (!alt && (c == 4 || c == 9)) continue;
                    }

                    g.FillRectangle(GetBrush(fill), (int)Math.Round(ox + i * px), (int)Math.Round(oy + r * px), px, px);
                }
            }
        }

        public static void Render(
            Bitmap bmp, bool isGemini, double phase,
            string activity, string hat, bool dragging, bool walking, bool napping, bool happy, int dir)
        {
            using (Graphics g = Graphics.FromImage(bmp))
            {
                g.Clear(Color.Transparent);
                g.SmoothingMode = SmoothingMode.None;
                g.InterpolationMode = InterpolationMode.NearestNeighbor;
                g.PixelOffsetMode = PixelOffsetMode.Half;

                bool working = activity == "working";
                bool thinking = activity == "thinking";
                bool celebrating = activity == "celebrate" || happy;

                double bob = dragging
                    ? Math.Sin(phase * 18.0) * 1.5
                    : celebrating
                        ? -Math.Abs(Math.Sin(phase * 11.5)) * 5.2
                        : working
                            ? Math.Sin(phase * 18.0 + (isGemini ? 1.4 : 0.0)) * 0.9
                            : Math.Sin(phase * 3.1 + (isGemini ? 0.7 : 0.0)) * (walking ? 2.1 : 1.4);

                bool blink = napping || ((phase + (isGemini ? 1.9 : 0.2)) % 4.8) > 4.65;
                bool walkAlt = (walking || dragging) && Math.Sin(phase * (dragging ? 24.0 : 13.0)) > 0.0;

                float x = 38f;
                float y = 54f + (float)bob;

                // Soft shadow on floor/taskbar
                if (!dragging)
                {
                    g.FillRectangle(GetBrush(Color.FromArgb(64, 8, 12, 24)), (int)x + 4, 77, 34, 4);
                }

                DrawGrid(g, isGemini ? GeminiGrid : CrabGrid, isGemini ? GeminiPal : CrabPal, x, y, Px, blink, celebrating, working, dir < 0, walkAlt);

                if (!string.IsNullOrEmpty(hat) && hat != "none" && !dragging)
                {
                    if (hat == "santa") DrawGrid(g, SantaGrid, SantaPal, x + 9, y - 12, Px, false, false, false, false, false);
                    else if (hat == "bolt")
                    {
                        g.FillRectangle(GetBrush(Color.Gold), (int)x + 21, (int)y - 10, 4, 4);
                        g.FillRectangle(GetBrush(Color.DeepSkyBlue), (int)x + 19, (int)y - 6, 4, 4);
                    }
                    else
                    {
                        DrawGrid(g, Spark4Grid, GeminiPal, x + 16, y - 12, 2, false, false, false, false, false);
                    }
                }

                if (working && !dragging)
                {
                    int kx = (int)x + 7;
                    int ky = (int)y + 18;
                    int wave = (int)Math.Floor(phase * 14.0);
                    Color[] set = isGemini ? GeminiKeys : ClaudeKeys;
                    for (int r = 0; r < KeyboardGrid.Length; r++)
                    {
                        string row = KeyboardGrid[r];
                        for (int c = 0; c < row.Length; c++)
                        {
                            char ch = row[c];
                            if (ch == '.') continue;
                            Color kFill = ColorTranslator.FromHtml("#1e293b");
                            if (r == 0) kFill = ColorTranslator.FromHtml("#475569");
                            else if (r == 1 && c >= 1 && c <= 10) kFill = set[(c + wave) % set.Length];
                            else if (r == 2 && (c + wave) % 4 == 0) kFill = isGemini ? GeminiKeys[3] : ColorTranslator.FromHtml("#f0a37e");
                            g.FillRectangle(GetBrush(kFill), kx + c * 2, ky + r * 2, 2, 2);
                        }
                    }
                    int leftDip = Math.Sin(phase * 26.0) > 0.0 ? 2 : 0;
                    int rightDip = leftDip == 0 ? 2 : 0;
                    g.FillRectangle(GetBrush(isGemini ? GeminiKeys[1] : CrabPal['1']), kx + 4, ky + leftDip, 4, 2);
                    g.FillRectangle(GetBrush(isGemini ? GeminiKeys[3] : CrabPal['1']), kx + 16, ky + rightDip, 4, 2);

                    double sp = (phase * 1.9) % 1.0;
                    float sx = kx + 15f + (float)Math.Sin(phase * 5.0) * 4f;
                    float sy = ky - 22f - (float)sp * 14f;
                    DrawGrid(g, Spark4Grid, isGemini ? GeminiPal : HeartPal, sx, sy, 2, false, false, false, false, false);
                }
                else if (thinking && !dragging)
                {
                    int dot = ((int)Math.Floor(phase * 3.0)) % 3;
                    Color dc = isGemini ? GeminiKeys[3] : CrabPal['2'];
                    for (int i = 0; i <= dot; i++)
                    {
                        g.FillRectangle(GetBrush(dc), (int)x + 14 + i * 5, (int)y - 10 - i * 2, 3, 3);
                    }
                }
                else if (napping)
                {
                    double zs = (phase * 0.9) % 1.0;
                    DrawGrid(g, ZzzGrid, new Dictionary<char, Color> { {'5', Color.LightSkyBlue} }, x + 36, y - 6f - (float)(zs * 10.0), 2, false, false, false, false, false);
                }

                if (celebrating)
                {
                    double hp = (phase * 0.8) % 1.0;
                    float hx = x + (isGemini ? 30f : 2f) + (float)Math.Sin(phase * 7.0) * 3f;
                    float hy = y - 12f - (float)(hp * 16.0);
                    DrawGrid(g, isGemini ? Spark4Grid : HeartGrid, isGemini ? GeminiPal : HeartPal, hx, hy, 2, false, false, false, false, false);
                }
            }
        }
    }

    internal sealed class PetWindow : Form
    {
        public readonly bool IsGemini;
        public float WorldX;
        public float WorldY;
        public float Vx;
        public float Vy;
        public bool Dragging;
        public double HappyUntil;

        private readonly Bitmap _bmp;
        private Point _dragStart;
        private Point _dragCursor;
        private bool _moved;
        private readonly Action _onClickHappy;
        private readonly Action<string> _onMenuAction;

        public PetWindow(bool isGemini, float startX, float startY, float vx, Action onClickHappy, Action<string> onMenuAction)
        {
            IsGemini = isGemini;
            WorldX = startX;
            WorldY = startY;
            Vx = vx;
            Vy = 0f;
            HappyUntil = -1;
            _onClickHappy = onClickHappy;
            _onMenuAction = onMenuAction;
            _bmp = new Bitmap(PetArt.CanvasW, PetArt.CanvasH, PixelFormat.Format32bppArgb);

            FormBorderStyle = FormBorderStyle.None;
            ShowInTaskbar = false;
            TopMost = true;
            StartPosition = FormStartPosition.Manual;
            Size = new Size(PetArt.CanvasW, PetArt.CanvasH);
            Location = new Point((int)startX, (int)startY);
            Text = isGemini ? "Gemini 4-Color Pet" : "Claude Pet";

            ContextMenuStrip menu = new ContextMenuStrip();
            menu.Items.Add("Pet / Celebrate", null, delegate { HappyUntil = 999999.0; _onClickHappy(); });
            menu.Items.Add("Toggle Typing Keyboard", null, delegate { _onMenuAction("toggle-work"); });
            menu.Items.Add("Return to Chat Bar", null, delegate { _onMenuAction("dock"); });
            menu.Items.Add("Hide Desktop Pets", null, delegate { _onMenuAction("off"); });
            ContextMenuStrip = menu;

            MouseDown += HandleMouseDown;
            MouseMove += HandleMouseMove;
            MouseUp += HandleMouseUp;
        }

        protected override bool ShowWithoutActivation { get { return true; } }

        protected override CreateParams CreateParams
        {
            get
            {
                CreateParams cp = base.CreateParams;
                cp.ExStyle |= Native.WS_EX_LAYERED | Native.WS_EX_TOOLWINDOW | Native.WS_EX_TOPMOST | Native.WS_EX_NOACTIVATE;
                return cp;
            }
        }

        private void HandleMouseDown(object sender, MouseEventArgs e)
        {
            if (e.Button != MouseButtons.Left) return;
            Dragging = true;
            _moved = false;
            _dragStart = new Point((int)WorldX, (int)WorldY);
            _dragCursor = Cursor.Position;
        }

        private void HandleMouseMove(object sender, MouseEventArgs e)
        {
            if (!Dragging) return;
            Point cur = Cursor.Position;
            int dx = cur.X - _dragCursor.X;
            int dy = cur.Y - _dragCursor.Y;
            if (Math.Abs(dx) > 4 || Math.Abs(dy) > 4) _moved = true;
            WorldX = _dragStart.X + dx;
            WorldY = _dragStart.Y + dy;
            Left = (int)WorldX;
            Top = (int)WorldY;
        }

        private void HandleMouseUp(object sender, MouseEventArgs e)
        {
            if (e.Button != MouseButtons.Left || !Dragging) return;
            Dragging = false;
            if (!_moved)
            {
                Vy = -8.5f;
                HappyUntil = -2.0;
                _onClickHappy();
            }
        }

        public void DrawFrame(double phase, string activity, string hat, bool napping)
        {
            if (IsDisposed || !IsHandleCreated) return;
            if (HappyUntil == -2.0) HappyUntil = phase + 2.6;
            else if (HappyUntil == 999999.0) HappyUntil = phase + 3.0;
            bool isHappy = phase < HappyUntil;

            PetArt.Render(_bmp, IsGemini, phase, activity, hat, Dragging, Math.Abs(Vx) > 0.25f && activity != "working", napping, isHappy, Vx >= 0 ? 1 : -1);
            Left = (int)Math.Round(WorldX);
            Top = (int)Math.Round(WorldY);

            IntPtr screenDc = Native.GetDC(IntPtr.Zero);
            IntPtr memDc = Native.CreateCompatibleDC(screenDc);
            IntPtr hBitmap = IntPtr.Zero;
            IntPtr oldBitmap = IntPtr.Zero;
            try
            {
                hBitmap = _bmp.GetHbitmap(Color.FromArgb(0));
                oldBitmap = Native.SelectObject(memDc, hBitmap);
                Native.SIZE size = new Native.SIZE(_bmp.Width, _bmp.Height);
                Native.POINT topPos = new Native.POINT((int)Math.Round(WorldX), (int)Math.Round(WorldY));
                Native.POINT srcPos = new Native.POINT(0, 0);
                Native.BLENDFUNCTION blend = new Native.BLENDFUNCTION
                {
                    BlendOp = Native.AC_SRC_OVER,
                    BlendFlags = 0,
                    SourceConstantAlpha = 255,
                    AlphaFormat = Native.AC_SRC_ALPHA
                };
                Native.UpdateLayeredWindow(Handle, screenDc, ref topPos, ref size, memDc, ref srcPos, 0, ref blend, Native.ULW_ALPHA);
            }
            finally
            {
                if (oldBitmap != IntPtr.Zero) Native.SelectObject(memDc, oldBitmap);
                if (hBitmap != IntPtr.Zero) Native.DeleteObject(hBitmap);
                if (memDc != IntPtr.Zero) Native.DeleteDC(memDc);
                Native.ReleaseDC(IntPtr.Zero, screenDc);
            }
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing && _bmp != null) _bmp.Dispose();
            base.Dispose(disposing);
        }
    }

    internal sealed class DesktopController : ApplicationContext
    {
        private readonly string _stateFile;
        private readonly string _cmdFile;
        private readonly string _watchProcess;
        private readonly Timer _animTimer;
        private readonly Timer _stateTimer;
        private readonly Timer _procTimer;
        private readonly Random _rng = new Random();
        private PetWindow _claude;
        private PetWindow _gemini;
        private PetStateData _state = new PetStateData();
        private bool _forceWorkPreview;
        private double _phase;
        private double _lastInputPhase;
        private int _zeroProcCount;

        public DesktopController(string stateFile, string cmdFile, string watchProcess)
        {
            _stateFile = stateFile;
            _cmdFile = cmdFile;
            _watchProcess = string.IsNullOrEmpty(watchProcess) ? "Antigravity" : watchProcess;

            Rectangle area = Screen.PrimaryScreen != null ? Screen.PrimaryScreen.WorkingArea : new Rectangle(0, 0, 1280, 760);
            float floorY = area.Bottom - PetArt.CanvasH + 14;
            _claude = new PetWindow(false, area.Right - 320, floorY, 1.35f, OnHappy, OnMenuAction);
            _gemini = new PetWindow(true, area.Right - 210, floorY, -1.25f, OnHappy, OnMenuAction);

            PollStateFile();
            ApplyVisibility();

            _animTimer = new Timer { Interval = 33 };
            _animTimer.Tick += OnAnimTick;
            _animTimer.Start();

            _stateTimer = new Timer { Interval = 400 };
            _stateTimer.Tick += delegate { PollStateFile(); };
            _stateTimer.Start();

            _procTimer = new Timer { Interval = 1500 };
            _procTimer.Tick += delegate { CheckHostProcess(); };
            _procTimer.Start();
        }

        private void OnHappy()
        {
            _lastInputPhase = _phase;
        }

        private void OnMenuAction(string cmd)
        {
            _lastInputPhase = _phase;
            if (cmd == "toggle-work")
            {
                _forceWorkPreview = !_forceWorkPreview;
                return;
            }
            if (!string.IsNullOrEmpty(_cmdFile))
            {
                try { File.WriteAllText(_cmdFile, cmd, Encoding.UTF8); } catch { }
            }
            ExitCleanly();
        }

        private void ApplyVisibility()
        {
            if (_claude != null && !_claude.IsDisposed)
            {
                if (_state.ShowClaude && !_claude.Visible) _claude.Show();
                else if (!_state.ShowClaude && _claude.Visible) _claude.Hide();
            }
            if (_gemini != null && !_gemini.IsDisposed)
            {
                if (_state.ShowGemini && !_gemini.Visible) _gemini.Show();
                else if (!_state.ShowGemini && _gemini.Visible) _gemini.Hide();
            }
        }

        private void PollStateFile()
        {
            if (string.IsNullOrEmpty(_stateFile) || !File.Exists(_stateFile)) return;
            try
            {
                string json = File.ReadAllText(_stateFile, Encoding.UTF8);
                PetStateData next = ParseStateJson(json);
                if (!next.Active || next.Mode != "desktop")
                {
                    ExitCleanly();
                    return;
                }
                if (next.Activity != _state.Activity && next.Activity == "working") _lastInputPhase = _phase;
                _state = next;
                ApplyVisibility();
            }
            catch { }
        }

        private void CheckHostProcess()
        {
            if (string.IsNullOrEmpty(_watchProcess)) return;
            try
            {
                Process[] procs = Process.GetProcessesByName(_watchProcess);
                if (procs == null || procs.Length == 0)
                {
                    _zeroProcCount++;
                    if (_zeroProcCount >= 2) ExitCleanly();
                }
                else
                {
                    _zeroProcCount = 0;
                }
            }
            catch { }
        }

        private static PetStateData ParseStateJson(string json)
        {
            PetStateData d = new PetStateData();
            if (string.IsNullOrEmpty(json)) return d;
            Match mActive = Regex.Match(json, "\"active\"\\s*:\\s*(true|false)", RegexOptions.IgnoreCase);
            if (mActive.Success) d.Active = mActive.Groups[1].Value.ToLowerInvariant() == "true";
            Match mClaude = Regex.Match(json, "\"claude\"\\s*:\\s*(true|false)", RegexOptions.IgnoreCase);
            if (mClaude.Success) d.ShowClaude = mClaude.Groups[1].Value.ToLowerInvariant() == "true";
            Match mGemini = Regex.Match(json, "\"gemini\"\\s*:\\s*(true|false)", RegexOptions.IgnoreCase);
            if (mGemini.Success) d.ShowGemini = mGemini.Groups[1].Value.ToLowerInvariant() == "true";
            Match mMode = Regex.Match(json, "\"mode\"\\s*:\\s*\"([^\"]+)\"", RegexOptions.IgnoreCase);
            if (mMode.Success) d.Mode = mMode.Groups[1].Value;
            Match mAct = Regex.Match(json, "\"activity\"\\s*:\\s*\"([^\"]+)\"", RegexOptions.IgnoreCase);
            if (mAct.Success) d.Activity = mAct.Groups[1].Value;
            Match mHat = Regex.Match(json, "\"petHat\"\\s*:\\s*\"([^\"]+)\"", RegexOptions.IgnoreCase);
            if (mHat.Success) d.PetHat = mHat.Groups[1].Value;
            return d;
        }

        private void StepPet(PetWindow pet, string effAct, bool napping)
        {
            if (pet == null || pet.IsDisposed || !pet.Visible) return;
            if (!pet.Dragging)
            {
                Rectangle vs = SystemInformation.VirtualScreen;
                Screen scr = Screen.FromPoint(new Point((int)pet.WorldX + 60, (int)pet.WorldY + 60));
                Rectangle wa = scr != null ? scr.WorkingArea : new Rectangle(0, 0, 1280, 760);
                float floorY = wa.Bottom - PetArt.CanvasH + 14;

                if (effAct == "working")
                {
                    pet.WorldY += (floorY - pet.WorldY) * 0.25f;
                    pet.Vy = 0f;
                }
                else
                {
                    pet.WorldX += pet.Vx;
                    pet.WorldY += pet.Vy;
                    pet.Vy += 0.55f;
                    if (pet.WorldY >= floorY)
                    {
                        pet.WorldY = floorY;
                        pet.Vy = 0f;
                        if (_rng.NextDouble() < 0.012)
                        {
                            pet.Vy = -8.5f - (float)(_rng.NextDouble() * 3.5);
                        }
                        if (_rng.NextDouble() < 0.008)
                        {
                            pet.Vx = (float)(_rng.NextDouble() < 0.5 ? -1 : 1) * (1.1f + (float)_rng.NextDouble() * 0.9f);
                        }
                    }
                    if (pet.WorldX < vs.Left + 8) { pet.WorldX = vs.Left + 8; pet.Vx = Math.Abs(pet.Vx); }
                    if (pet.WorldX > vs.Right - PetArt.CanvasW - 8) { pet.WorldX = vs.Right - PetArt.CanvasW - 8; pet.Vx = -Math.Abs(pet.Vx); }
                }
            }
            pet.DrawFrame(_phase, effAct, _state.PetHat, napping);
        }

        private void OnAnimTick(object sender, EventArgs e)
        {
            _phase += 0.033;
            string effAct = _forceWorkPreview ? "working" : _state.Activity;
            bool napping = effAct == "idle" && (_phase - _lastInputPhase > 35.0);

            if (_claude != null && _gemini != null && _claude.Visible && _gemini.Visible && effAct != "working")
            {
                if (Math.Abs(_claude.WorldX - _gemini.WorldX) < 58f && Math.Abs(_claude.WorldY - _gemini.WorldY) < 28f)
                {
                    _claude.HappyUntil = Math.Max(_claude.HappyUntil, _phase + 1.2);
                    _gemini.HappyUntil = Math.Max(_gemini.HappyUntil, _phase + 1.2);
                }
            }

            StepPet(_claude, effAct, napping);
            StepPet(_gemini, effAct, napping);
        }

        private void ExitCleanly()
        {
            try { _animTimer.Stop(); _stateTimer.Stop(); _procTimer.Stop(); } catch { }
            try { if (_claude != null && !_claude.IsDisposed) _claude.Close(); } catch { }
            try { if (_gemini != null && !_gemini.IsDisposed) _gemini.Close(); } catch { }
            ExitThread();
        }
    }

    internal static class Program
    {
        [STAThread]
        private static int Main(string[] args)
        {
            string stateFile = "";
            string cmdFile = "";
            string watchProc = "Antigravity";
            bool selfCheck = false;

            for (int i = 0; i < args.Length; i++)
            {
                if (args[i] == "--self-check") selfCheck = true;
                else if (args[i] == "--state-file" && i + 1 < args.Length) stateFile = args[++i];
                else if (args[i] == "--cmd-file" && i + 1 < args.Length) cmdFile = args[++i];
                else if (args[i] == "--watch-process" && i + 1 < args.Length) watchProc = args[++i];
            }

            if (selfCheck)
            {
                using (Bitmap bmp = new Bitmap(PetArt.CanvasW, PetArt.CanvasH, PixelFormat.Format32bppArgb))
                {
                    PetArt.Render(bmp, true, 1.2, "working", "santa", false, false, false, false, 1);
                    PetArt.Render(bmp, false, 1.2, "idle", "santa", false, true, false, false, 1);
                }
                Console.WriteLine("OK");
                return 0;
            }

            Native.SetProcessDPIAware();
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            using (DesktopController ctx = new DesktopController(stateFile, cmdFile, watchProc))
            {
                Application.Run(ctx);
            }
            return 0;
        }
    }
}
