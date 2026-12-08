import { ChangeEvent, useState } from 'react';
import { Download, ImageIcon, Upload } from 'lucide-react';

interface PresetOption {
  id: string;
  label: string;
  width: number;
  height: number;
  maxKb: number;
}

const PRESETS: PresetOption[] = [
  { id: 'sso-photo', label: 'SSO / RPSC Photo (240×320 · ≤100 KB)', width: 240, height: 320, maxKb: 100 },
  { id: 'sso-sign', label: 'SSO / RPSC Signature (280×100 · ≤50 KB)', width: 280, height: 100, maxKb: 50 },
  { id: 'police-photo', label: 'Police / High Court Photo (200×230 · ≤100 KB)', width: 200, height: 230, maxKb: 100 },
  { id: 'custom', label: 'Custom Size & KB', width: 300, height: 300, maxKb: 50 },
];

function dataUrlSizeKb(dataUrl: string): number {
  const base64Length = dataUrl.split(',')[1]?.length || 0;
  const bytes = Math.ceil((base64Length * 3) / 4);
  return Math.max(1, Math.round(bytes / 1024));
}

export function PortalTools() {
  const [presetId, setPresetId] = useState<string>('sso-photo');
  const [targetWidth, setTargetWidth] = useState<number>(240);
  const [targetHeight, setTargetHeight] = useState<number>(320);
  const [maxKb, setMaxKb] = useState<number>(100);
  const [originalName, setOriginalName] = useState<string>('');
  const [originalKb, setOriginalKb] = useState<number>(0);
  const [outputDataUrl, setOutputDataUrl] = useState<string>('');
  const [outputKb, setOutputKb] = useState<number>(0);
  const [sourceImage, setSourceImage] = useState<HTMLImageElement | null>(null);

  const processImage = (
    img: HTMLImageElement,
    w: number,
    h: number,
    limitKb: number
  ) => {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(40, w);
    canvas.height = Math.max(40, h);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    let quality = 0.92;
    let url = canvas.toDataURL('image/jpeg', quality);
    let kb = dataUrlSizeKb(url);

    while (kb > limitKb && quality > 0.15) {
      quality -= 0.08;
      url = canvas.toDataURL('image/jpeg', quality);
      kb = dataUrlSizeKb(url);
    }

    setOutputDataUrl(url);
    setOutputKb(kb);
  };

  const handlePresetChange = (id: string) => {
    setPresetId(id);
    const preset = PRESETS.find((p) => p.id === id);
    if (preset && id !== 'custom') {
      setTargetWidth(preset.width);
      setTargetHeight(preset.height);
      setMaxKb(preset.maxKb);
      if (sourceImage) {
        processImage(sourceImage, preset.width, preset.height, preset.maxKb);
      }
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setOriginalName(file.name);
    setOriginalKb(Math.max(1, Math.round(file.size / 1024)));

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        setSourceImage(img);
        processImage(img, targetWidth, targetHeight, maxKb);
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyCustom = () => {
    if (sourceImage) {
      processImage(sourceImage, targetWidth, targetHeight, maxKb);
    }
  };

  const handleDownloadResized = () => {
    if (!outputDataUrl) return;
    const a = document.createElement('a');
    a.href = outputDataUrl;
    const base = originalName.replace(/\.[^.]+$/, '') || 'rajasthan-form';
    a.download = `${base}-${targetWidth}x${targetHeight}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <section
      id="tools-section"
      aria-labelledby="tools-heading"
      className="max-w-[1400px] mx-auto px-2.5 sm:px-4 pb-6"
    >
      <div className="bg-white border border-[#D6D0C4] rounded-lg overflow-hidden">
        <div className="bg-[#1E3A5F] text-white px-4 py-3 flex items-center gap-2">
          <ImageIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
          <div>
            <h2 id="tools-heading" className="font-display text-base font-bold leading-tight">
              Photo &amp; Signature Resizer (SSO / RPSC / RSSB)
            </h2>
            <p className="text-[11px] text-white/80">
              100% browser-based · Compress photo &amp; sign to exact KB size
            </p>
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="resizer-preset" className="block text-xs font-semibold text-[#44403C] mb-1">
                Form Preset
              </label>
              <select
                id="resizer-preset"
                value={presetId}
                onChange={(e) => handlePresetChange(e.target.value)}
                className="w-full h-10 px-3 text-xs sm:text-sm bg-[#F8F7F4] border border-[#D6D0C4] rounded-lg focus:outline-none focus:border-[#1E3A5F]"
              >
                {PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="photo-upload" className="block text-xs font-semibold text-[#44403C] mb-1">
                Select Photo / Signature (JPG, PNG)
              </label>
              <label
                htmlFor="photo-upload"
                className="w-full h-10 px-3 bg-[#FAF8F5] hover:bg-[#EFECE6] border border-dashed border-[#9B1C1C] rounded-lg flex items-center justify-center gap-2 text-xs font-semibold text-[#9B1C1C] cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="truncate">{originalName || 'Choose Image File'}</span>
              </label>
              <input
                id="photo-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </div>
          </div>

          {presetId === 'custom' && (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 items-end">
              <div>
                <label htmlFor="cw" className="block text-[11px] text-[#57534E] mb-1">Width (px)</label>
                <input
                  id="cw"
                  type="number"
                  min={40}
                  max={2000}
                  value={targetWidth}
                  onChange={(e) => setTargetWidth(Number(e.target.value) || 240)}
                  className="w-full h-9 px-2.5 text-xs tabular-nums bg-[#F8F7F4] border border-[#D6D0C4] rounded-md"
                />
              </div>
              <div>
                <label htmlFor="ch" className="block text-[11px] text-[#57534E] mb-1">Height (px)</label>
                <input
                  id="ch"
                  type="number"
                  min={40}
                  max={2000}
                  value={targetHeight}
                  onChange={(e) => setTargetHeight(Number(e.target.value) || 320)}
                  className="w-full h-9 px-2.5 text-xs tabular-nums bg-[#F8F7F4] border border-[#D6D0C4] rounded-md"
                />
              </div>
              <div>
                <label htmlFor="ckb" className="block text-[11px] text-[#57534E] mb-1">Max KB</label>
                <input
                  id="ckb"
                  type="number"
                  min={5}
                  max={1000}
                  value={maxKb}
                  onChange={(e) => setMaxKb(Number(e.target.value) || 50)}
                  className="w-full h-9 px-2.5 text-xs tabular-nums bg-[#F8F7F4] border border-[#D6D0C4] rounded-md"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyCustom}
                disabled={!sourceImage}
                className="h-9 px-3 text-xs font-semibold bg-[#1E3A5F] text-white rounded-md hover:bg-[#152B48] disabled:opacity-50 cursor-pointer"
              >
                Apply
              </button>
            </div>
          )}

          {outputDataUrl ? (
            <div className="p-3 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={outputDataUrl}
                  alt="Resized preview"
                  className="w-14 h-16 object-contain bg-white border border-[#D6D0C4] rounded"
                />
                <div className="text-xs text-[#44403C] tabular-nums space-y-0.5">
                  <p>
                    Output: <strong className="text-[#14532D]">{outputKb} KB</strong> (Original: {originalKb} KB)
                  </p>
                  <p>
                    Dimensions: {targetWidth} × {targetHeight} px
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleDownloadResized}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#9B1C1C] hover:bg-[#7F1D1D] rounded-lg cursor-pointer shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download JPG</span>
              </button>
            </div>
          ) : (
            <p className="text-xs text-[#78716C] bg-[#FAF8F5] border border-[#EFECE6] rounded-lg p-3">
              Upload a photo or signature above to resize and compress it locally in your browser (your image never leaves your device).
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
