import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';

type QrMode = 'url' | 'whatsapp' | 'wifi' | 'vcard';

export default function QrGenerator() {
  const { lang } = useApp();
  const [mode, setMode] = useState<QrMode>('url');
  const [urlText, setUrlText] = useState('https://www.linkedin.com/in/ahmad-younis-1110a5b1');
  const [waPhone, setWaPhone] = useState('966500000000');
  const [waMsg, setWaMsg] = useState('مرحباً، تواصلت معك عبر رمز QR');
  const [wifiSsid, setWifiSsid] = useState('Sundooq_WiFi');
  const [wifiPass, setWifiPass] = useState('12345678');
  const [vcName, setVcName] = useState('Ahmad Younis');
  const [vcPhone, setVcPhone] = useState('+966500000000');
  const [vcEmail, setVcEmail] = useState('hello@example.com');

  const [fgColor, setFgColor] = useState('#0f172a');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [pngUrl, setPngUrl] = useState('');
  const [svgStr, setSvgStr] = useState('');

  const payload = useMemo(() => {
    if (mode === 'url') return urlText || 'https://sundooq.app';
    if (mode === 'whatsapp') {
      const digits = waPhone.replace(/[^\d]/g, '');
      return `https://wa.me/${digits}?text=${encodeURIComponent(waMsg)}`;
    }
    if (mode === 'wifi') {
      return `WIFI:T:WPA;S:${wifiSsid};P:${wifiPass};;`;
    }
    return `BEGIN:VCARD\nVERSION:3.0\nFN:${vcName}\nTEL:${vcPhone}\nEMAIL:${vcEmail}\nEND:VCARD`;
  }, [mode, urlText, waPhone, waMsg, wifiSsid, wifiPass, vcName, vcPhone, vcEmail]);

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(payload, {
      width: 512,
      margin: 2,
      color: { dark: fgColor, light: bgColor },
    }).then((data) => {
      if (!cancelled) setPngUrl(data);
    });

    QRCode.toString(payload, {
      type: 'svg',
      margin: 2,
      color: { dark: fgColor, light: bgColor },
    }).then((svg) => {
      if (!cancelled) setSvgStr(svg);
    });

    return () => {
      cancelled = true;
    };
  }, [payload, fgColor, bgColor]);

  const downloadSvg = () => {
    const blob = new Blob([svgStr], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sundooq-qr-${mode}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        {/* Mode Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'url', ar: 'رابط / نص', en: 'URL / Text' },
              { id: 'whatsapp', ar: 'واتساب مباشر', en: 'WhatsApp' },
              { id: 'wifi', ar: 'شبكة Wi-Fi', en: 'Wi-Fi' },
              { id: 'vcard', ar: 'بطاقة تواصل', en: 'vCard' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                mode === tab.id
                  ? 'bg-teal-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {lang === 'ar' ? tab.ar : tab.en}
            </button>
          ))}
        </div>

        {mode === 'url' && (
          <textarea
            rows={4}
            dir="ltr"
            value={urlText}
            onChange={(e) => setUrlText(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        )}

        {mode === 'whatsapp' && (
          <div className="space-y-3">
            <input
              dir="ltr"
              value={waPhone}
              onChange={(e) => setWaPhone(e.target.value)}
              placeholder="9665XXXXXXXX"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
            />
            <textarea
              rows={3}
              value={waMsg}
              onChange={(e) => setWaMsg(e.target.value)}
              placeholder={lang === 'ar' ? 'الرسالة التلقائية...' : 'Pre-filled message...'}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
        )}

        {mode === 'wifi' && (
          <div className="space-y-3">
            <input
              value={wifiSsid}
              onChange={(e) => setWifiSsid(e.target.value)}
              placeholder={lang === 'ar' ? 'اسم الشبكة (SSID)' : 'Network Name (SSID)'}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
            <input
              value={wifiPass}
              onChange={(e) => setWifiPass(e.target.value)}
              placeholder={lang === 'ar' ? 'كلمة المرور' : 'Password'}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
        )}

        {mode === 'vcard' && (
          <div className="space-y-3">
            <input
              value={vcName}
              onChange={(e) => setVcName(e.target.value)}
              placeholder={lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
            <input
              dir="ltr"
              value={vcPhone}
              onChange={(e) => setVcPhone(e.target.value)}
              placeholder="+9665XXXXXXXX"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
            />
            <input
              dir="ltr"
              value={vcEmail}
              onChange={(e) => setVcEmail(e.target.value)}
              placeholder="email@example.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
        )}

        <div className="flex items-center gap-4 pt-1">
          <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <input
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="h-8 w-8 cursor-pointer rounded"
            />
            <span>{lang === 'ar' ? 'لون الرمز' : 'QR Color'}</span>
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-8 w-8 cursor-pointer rounded"
            />
            <span>{lang === 'ar' ? 'لون الخلفية' : 'Background'}</span>
          </label>
        </div>
      </div>

      {/* Preview & Download */}
      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-950/60">
        {pngUrl && (
          <img
            src={pngUrl}
            alt="Generated QR Code"
            className="h-56 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-sm"
          />
        )}
        <div className="flex flex-wrap justify-center gap-2">
          {pngUrl && (
            <a
              href={pngUrl}
              download={`sundooq-qr-${mode}.png`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700"
            >
              <Download className="h-4 w-4" />
              <span>{lang === 'ar' ? 'تحميل PNG' : 'Download PNG'}</span>
            </a>
          )}
          <button
            type="button"
            onClick={downloadSvg}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <Download className="h-4 w-4" />
            <span>{lang === 'ar' ? 'تحميل SVG' : 'Download SVG'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
