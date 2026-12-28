import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Save, Trash2, Upload, X } from 'lucide-react';
import {
  DEFAULT_HARDWARE_SPECS,
  DEFAULT_PITCH_PROFILE,
  HardwareSpecOverride,
  PitchProfile,
} from '../data/pitchData';

interface ProfileEditorDrawerProps {
  open: boolean;
  onClose: () => void;
  profile: PitchProfile;
  hardwareSpecs: HardwareSpecOverride;
  onSave: (profile: PitchProfile, specs: HardwareSpecOverride) => void;
}

const PROFILE_FIELDS: Array<{ key: Exclude<keyof PitchProfile, 'logoDataUrl'>; label: string; group: string }> = [
  { key: 'logoText', label: 'Identitas / Logo (Teks)', group: 'Identitas' },
  { key: 'website', label: 'Website Perusahaan', group: 'Identitas' },
  { key: 'presentationYear', label: 'Tahun Presentasi', group: 'Identitas' },
  { key: 'legalName', label: 'Nama Legal (Akta)', group: 'Identitas' },
  { key: 'foundedYear', label: 'Tahun Berdiri', group: 'Identitas' },
  { key: 'address', label: 'Alamat Kantor', group: 'Identitas' },
  { key: 'email', label: 'Email Resmi', group: 'Identitas' },
  { key: 'phone', label: 'Telepon / WA', group: 'Identitas' },
  { key: 'slaResponse', label: 'Respons SLA', group: 'Operasional & SLA' },
  { key: 'slaHours', label: 'Jam Layanan', group: 'Operasional & SLA' },
  { key: 'slaChannel', label: 'Kanal Dukungan', group: 'Operasional & SLA' },
  { key: 'slaCoverage', label: 'Wilayah Cakupan SLA', group: 'Operasional & SLA' },
  { key: 'slaTechnicians', label: 'Jumlah Teknisi SLA', group: 'Operasional & SLA' },
  { key: 'monthlyProcurement', label: 'Pengadaan / Bulan', group: 'Kapasitas' },
  { key: 'weeklyDistribution', label: 'Distribusi / Hari-Minggu', group: 'Kapasitas' },
  { key: 'technicalStaff', label: 'Personel Teknis', group: 'Kapasitas' },
  { key: 'serviceRegion', label: 'Wilayah Layanan', group: 'Kapasitas' },
];

const SPEC_FIELDS: Array<{ key: keyof HardwareSpecOverride; label: string }> = [
  { key: 'brand', label: 'Nama & Merek' },
  { key: 'model', label: 'Model / Tipe' },
  { key: 'processor', label: 'Prosesor' },
  { key: 'ramStorage', label: 'RAM & Penyimpanan' },
  { key: 'screenSize', label: 'Ukuran Layar' },
  { key: 'os', label: 'Sistem Operasi' },
  { key: 'connectivity', label: 'Konektivitas' },
  { key: 'warranty', label: 'Garansi' },
  { key: 'qtyPerTps', label: 'Jumlah per TPS' },
];

export function ProfileEditorDrawer({
  open,
  onClose,
  profile,
  hardwareSpecs,
  onSave,
}: ProfileEditorDrawerProps) {
  const [draftProfile, setDraftProfile] = useState<PitchProfile>(profile);
  const [draftSpecs, setDraftSpecs] = useState<HardwareSpecOverride>(hardwareSpecs);
  const [tab, setTab] = useState<'profile' | 'hardware'>('profile');
  const [uploadError, setUploadError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setDraftProfile(profile);
      setDraftSpecs(hardwareSpecs);
      setUploadError('');
    }
  }, [open, profile, hardwareSpecs]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('File harus berupa gambar (PNG, JPG, SVG, atau WebP).');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('Ukuran logo maksimal 2 MB agar tersimpan lancar di peramban.');
      return;
    }
    setUploadError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraftProfile((prev) => ({ ...prev, logoDataUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    setDraftProfile(DEFAULT_PITCH_PROFILE);
    setDraftSpecs(DEFAULT_HARDWARE_SPECS);
    setUploadError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSave = () => {
    onSave(draftProfile, draftSpecs);
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-light-primary/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg h-full bg-light-surface border-l-2 border-light-primary flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-light-primary text-light-on-primary flex items-center justify-between gap-4 border-b-2 border-light-primary">
          <div>
            <h2 id="editor-drawer-title" className="font-headline text-lg font-bold">
              Lengkapi Data Presentasi
            </h2>
            <p className="text-xs opacity-80">
              Perbarui logo &amp; placeholder dokumen secara langsung (tersimpan di peramban).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel"
            className="w-8 h-8 rounded-full border border-light-on-primary/30 flex items-center justify-center hover:bg-light-secondary transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 pt-4 pb-2 flex items-center gap-2 border-b border-light-outline-variant/60">
          <button
            type="button"
            onClick={() => setTab('profile')}
            className={`px-4 py-1.5 rounded-full text-xs font-label font-semibold border transition-colors cursor-pointer ${
              tab === 'profile'
                ? 'bg-light-secondary text-light-on-secondary border-light-primary'
                : 'bg-light-surface-container-lowest text-light-primary border-light-outline-variant hover:border-light-primary'
            }`}
          >
            Logo, Profil &amp; SLA
          </button>
          <button
            type="button"
            onClick={() => setTab('hardware')}
            className={`px-4 py-1.5 rounded-full text-xs font-label font-semibold border transition-colors cursor-pointer ${
              tab === 'hardware'
                ? 'bg-light-secondary text-light-on-secondary border-light-primary'
                : 'bg-light-surface-container-lowest text-light-primary border-light-outline-variant hover:border-light-primary'
            }`}
          >
            Spesifikasi Perangkat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-3">
          {tab === 'profile' ? (
            <>
              {/* Logo Perusahaan Upload */}
              <div className="p-4 rounded-[12px] border-2 border-light-primary bg-light-surface-container-lowest flex flex-col gap-2.5">
                <span className="text-xs font-label font-bold text-light-primary">
                  Gambar Logo Perusahaan (PNG/JPG/SVG/WebP)
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-20 h-14 rounded-[8px] border border-light-outline-variant bg-light-surface flex items-center justify-center p-1.5 shrink-0">
                    {draftProfile.logoDataUrl ? (
                      <img
                        src={draftProfile.logoDataUrl}
                        alt="Pratinjau logo perusahaan"
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <span className="text-[10px] text-light-on-surface-variant text-center">
                        Default SVG
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/svg+xml,image/webp"
                      onChange={handleLogoFileChange}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-primary bg-accent-amber-soft text-light-primary text-xs font-label font-semibold hover:bg-accent-amber transition-colors cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{draftProfile.logoDataUrl ? 'Ganti Logo' : 'Unggah Logo'}</span>
                    </button>
                    {draftProfile.logoDataUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          setDraftProfile((prev) => ({ ...prev, logoDataUrl: '' }));
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-light-error text-light-error text-xs font-label font-semibold hover:bg-light-error-container transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Hapus</span>
                      </button>
                    )}
                  </div>
                </div>
                {uploadError && (
                  <p role="alert" className="text-xs font-semibold text-light-error">
                    {uploadError}
                  </p>
                )}
              </div>

              {PROFILE_FIELDS.map((field) => (
                <label
                  key={field.key}
                  className="flex flex-col gap-1 text-xs font-label font-semibold text-light-primary"
                >
                  <span className="flex items-center justify-between">
                    <span>{field.label}</span>
                    <span className="font-normal text-[11px] text-light-on-surface-variant">
                      {field.group}
                    </span>
                  </span>
                  <input
                    type="text"
                    value={draftProfile[field.key]}
                    onChange={(e) =>
                      setDraftProfile((prev) => ({
                        ...prev,
                        [field.key]: e.target.value,
                      }))
                    }
                    className="rounded-[10px] border-2 border-light-primary/25 bg-light-surface-container-lowest px-3 py-2 text-sm font-body font-normal text-light-on-surface focus:border-light-secondary focus:outline-none"
                  />
                </label>
              ))}
            </>
          ) : (
            SPEC_FIELDS.map((field) => (
              <label
                key={field.key}
                className="flex flex-col gap-1 text-xs font-label font-semibold text-light-primary"
              >
                <span>{field.label}</span>
                <input
                  type="text"
                  value={draftSpecs[field.key]}
                  onChange={(e) =>
                    setDraftSpecs((prev) => ({
                      ...prev,
                      [field.key]: e.target.value,
                    }))
                  }
                  className="rounded-[10px] border-2 border-light-primary/25 bg-light-surface-container-lowest px-3 py-2 text-sm font-body font-normal text-light-on-surface focus:border-light-secondary focus:outline-none"
                />
              </label>
            ))
          )}
        </div>

        <div className="px-6 py-4 border-t-2 border-light-primary bg-light-surface-container-low flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-light-primary bg-light-surface-container-lowest text-xs font-label font-semibold text-light-primary hover:bg-accent-amber-soft cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Template</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full border-2 border-light-primary bg-light-secondary text-light-on-secondary text-xs font-label font-semibold hover:bg-light-primary transition-colors cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Simpan Perubahan</span>
          </button>
        </div>
      </div>
    </div>
  );
}
