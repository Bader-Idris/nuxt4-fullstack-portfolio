# Arabic RTL Fix Guide | دليل إصلاح النصوص العربية | Guía de Reparación de RTL Árabe

This guide provides a robust configuration to fix Arabic text rendering (Right-to-Left) in modern development environments. 

---

## 1. Windows 11 (PowerShell & Windows Terminal)

The primary issue in Windows is the **Unicode Bidirectional Algorithm (Bidi)** support in the default renderer.

### Step A: Use Windows Terminal (v1.18+)
Do not use the old `cmd.exe` or "Legacy Console". 

1. Open **Windows Terminal**.
2. Go to **Settings** (`Ctrl+,`).
3. Select **Defaults** or your specific Profile (e.g., PowerShell).
4. Go to **Advanced** -> **Rendering**.
5. Enable **Atlas Engine** (GPU accelerated text rendering). This improves glyph shaping significantly.

### Step B: Install & Set a Compatible Font
Standard fonts like Consolas do not handle Arabic shaping well.
1. Download **Cascadia Code** (Latest version) or **JetBrains Mono**.
2. In Windows Terminal Settings, set your font to: `Cascadia Mono` or `Cascadia Code`.
3. These fonts now include specific fixes for Arabic character joining (ligatures).

### Step C: PowerShell Encoding
Ensure your session supports UTF-8 characters:
```powershell
# Add this to your $PROFILE to make it permanent
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
chcp 65001
```

### The "100% Solution" (Alternative Terminal)
If Windows Terminal still reverses your text (e.g., `بيعر` instead of `عربي`), the most robust terminal for Windows with **native RTL support** is:
*   **[WezTerm](https://wezterm.org/)**: It has full Bidi support and renders Arabic correctly out of the box.

---

## 2. Ubuntu 24.04 LTS (Bash/Zsh)

Linux has excellent tools to wrap terminals that don't natively support Bidi.

### Step A: Install Locales and Fonts
```bash
sudo apt update
sudo apt install language-pack-ar language-pack-ar-base
sudo apt install fonts-noto-core fonts-noto-ui-core fonts-sil-lateef
sudo locale-gen
```

### Step B: Install BiCon (Bidirectional Console)
`BiCon` is the standard tool to fix RTL in Linux terminals.
```bash
sudo apt install bicon
```

### Step C: Usage
To start a 100% functional Arabic session:
```bash
bicon ar
```
This will open a sub-shell where Arabic is rendered correctly (RTL) and characters are joined properly.

---

## 3. Zed Editor

As of mid-2024, Zed uses a custom GPU-based rendering engine (GPUI) that **does not yet support the full Bidi algorithm**.

### Best Possible Configuration
While waiting for native support, use a font designed specifically for Arabic legibility in code:

1. Open `settings.json` (`Ctrl+,`).
2. Add/Update these fields:
```json
{
  "buffer_font_family": "Vazirmatn",
  "buffer_font_size": 16,
  "ui_font_family": "Vazirmatn"
}
```
*   **Font Recommendation:** [Vazirmatn](https://github.com/rastikerdar/vazirmatn) is the gold standard for Arabic/Persian developers in editors like Zed. It ensures glyphs are visible and shaped correctly, even if the RTL direction is still being worked on by the Zed team.

### Tracking Progress
Track the official RTL support issue here: [zed-industries/zed#7465](https://github.com/zed-industries/zed/issues/7465).

---

## Summary Table | ملخص | Resumen

| Environment | Primary Fix | Alternative |
| :--- | :--- | :--- |
| **Windows** | Atlas Engine + Cascadia Mono | **WezTerm** (Full RTL) |
| **Ubuntu** | `bicon ar` | **mlterm** |
| **Zed** | `Vazirmatn` Font | Wait for Bidi update |

---

### Why this happens? / لماذا يحدث هذا؟ / ¿Por qué sucede esto?
The terminal "grid" was originally designed for Left-to-Right, fixed-width characters. Arabic is **Bidirectional** (text flows Right-to-Left but numbers flow Left-to-Right) and **Contextual** (letters change shape based on their position). Fixing this requires a complex engine (like HarfBuzz or Fribidi) which many modern GPU-based tools are still implementing.

تتطلب اللغة العربية محرك معالجة نصوص معقد (مثل BiDi) لإعادة ترتيب الأحرف وربطها بشكل صحيح، وهو ما تعمل عليه حالياً معظم برامج الطرفية الحديثة.

El renderizado de árabe requiere el algoritmo Unicode Bidirectional (Bidi) para reordenar los caracteres y ligarlos correctamente, algo que muchas terminales modernas están implementando actualmente.
