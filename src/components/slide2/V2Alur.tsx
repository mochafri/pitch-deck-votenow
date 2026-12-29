import { useState } from 'react';
import { ReceiptText, RotateCcw } from 'lucide-react';
import { Card, Tag } from './ui';

const STEPS = [
  { group: '1 • MEJA PENDAFTARAN', title: 'Verifikasi e-KTP & DPT', body: 'Data pemilih diverifikasi di aplikasi DPT VoteNow (mencegah pemilih ganda).' },
  { group: '2 • MEJA PENDAFTARAN', title: 'Generate Token QR Code', body: 'Penerbitan kartu QR Code sekali pakai untuk calon pemilih terverifikasi.' },
  { group: '3 • BILIK VOTENOW', title: 'Pindai QR Surat Suara', body: 'Pindai QR Code di perangkat bilik offline untuk membuka surat suara digital.' },
  { group: '4 • BILIK VOTENOW', title: '2X Sentuh Konfirmasi', body: 'Sentuh calon pilihan lalu konfirmasi “Ya” (atau pilih suara kosong / kembali).' },
  { group: '5 • BILIK VOTENOW', title: 'Cetak Resi Bukti Pemilihan', body: 'Resi bukti pemilihan tercetak otomatis sebagai arsip audit fisik tanpa identitas pemilih.' },
  { group: '6 • KOTAK AUDIT', title: 'Masukkan Resi ke Kotak Audit', body: 'Kotak audit disegel dan hanya dibuka ketika diperlukan proses audit pemilihan.' },
  { group: '7 • REKAPITULASI', title: 'Rekapitulasi Cepat & Real-Time', body: 'Hasil perhitungan suara langsung ditampilkan saat pemilihan ditutup dan disinkronkan ke dashboard pusat.' },
];

type SimStage = 1 | 2 | 3;

export function V2Alur() {
  const [activeStep, setActiveStep] = useState(0);
  const [stage, setStage] = useState<SimStage>(1);
  const [chosen, setChosen] = useState('01 — Calon A');

  const resetSim = () => setStage(1);

  const selectCandidate = (name: string) => {
    setChosen(name);
    setStage(2);
  };

  return (
    <section className="flex flex-1 flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Tag tone="secondary">Alur VoteNow &amp; Asas Luber Jurdil</Tag>
          <h2 className="font-headline text-2xl sm:text-[30px] sm:leading-[36px] font-extrabold tracking-[-0.02em] text-light-primary mt-2">
            7 Langkah Pemungutan Suara &amp; Simulasi 2X Sentuh
          </h2>
        </div>
        <Tag>Coba simulasi bilik di kanan</Tag>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {STEPS.map((step, idx) => {
            const active = idx === activeStep;
            return (
              <button
                key={step.title}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`text-left rounded-lg p-3 border-2 transition-colors ${
                  active
                    ? 'bg-accent-amber-soft border-light-primary'
                    : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'
                } ${idx === STEPS.length - 1 ? 'sm:col-span-2' : ''}`}
              >
                <span className="font-label text-[11px] font-semibold text-light-secondary block">
                  {step.group}
                </span>
                <h3 className="font-title text-sm font-bold text-light-primary leading-snug mt-0.5">
                  {step.title}
                </h3>
                <p className="text-xs text-light-on-surface-variant leading-snug mt-0.5">{step.body}</p>
              </button>
            );
          })}
        </div>

        <Card className="lg:col-span-5 p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant pb-2">
            <span className="font-label text-[11px] font-semibold text-light-secondary">
              SIMULASI BILIK VOTENOW (2X SENTUH)
            </span>
            <button
              type="button"
              onClick={resetSim}
              className="inline-flex items-center gap-1 font-label text-xs font-semibold text-light-primary underline"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>

          {stage === 1 && (
            <div className="my-auto py-1 flex flex-col gap-3">
              <p className="font-title text-sm font-bold text-light-primary text-center">
                Sentuhan 1: Pilih Calon Kepala Desa
              </p>
              <div className="grid grid-cols-2 gap-3">
                {['01 — Calon A', '02 — Calon B'].map((name, i) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => selectCandidate(name)}
                    className="border-2 border-light-primary rounded-lg p-3 bg-light-surface hover:bg-accent-amber-soft text-center transition-colors"
                  >
                    <span
                      className={`w-9 h-9 mx-auto rounded-full font-label text-xs font-bold flex items-center justify-center ${
                        i === 0
                          ? 'bg-light-secondary text-light-on-secondary'
                          : 'bg-accent-amber text-light-primary'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="font-title text-sm font-bold text-light-primary mt-1.5">
                      Calon {i === 0 ? 'A' : 'B'}
                    </p>
                    <p className="text-xs text-light-on-surface-variant">Sentuh gambar</p>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => selectCandidate('Suara Kosong')}
                className="border-2 border-dashed border-light-primary rounded-lg py-2 font-label text-xs font-semibold text-light-primary hover:bg-light-surface-container"
              >
                Pilih Suara Kosong
              </button>
            </div>
          )}

          {stage === 2 && (
            <div className="my-auto py-1 flex flex-col gap-3 text-center">
              <p className="font-label text-xs font-semibold text-light-secondary">
                SENTUHAN 2: KONFIRMASI PILIHAN
              </p>
              <div className="bg-accent-amber-soft border-2 border-light-primary rounded-lg p-4">
                <p className="text-xs text-light-on-surface">Apakah Anda yakin memilih:</p>
                <p className="font-headline text-lg font-bold text-light-primary mt-1.5">{chosen}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={resetSim}
                  className="py-2 rounded-full border-2 border-light-primary bg-light-surface-container-lowest font-label text-xs font-semibold text-light-primary hover:bg-light-surface-container"
                >
                  Kembali Memilih
                </button>
                <button
                  type="button"
                  onClick={() => setStage(3)}
                  className="py-2 rounded-full border-2 border-light-primary bg-light-secondary font-label text-xs font-semibold text-light-on-secondary hover:bg-light-primary"
                >
                  Ya, Konfirmasi
                </button>
              </div>
            </div>
          )}

          {stage === 3 && (
            <div className="my-auto py-1 flex flex-col items-center gap-2 text-center">
              <ReceiptText className="w-12 h-12 text-light-secondary" />
              <p className="font-headline text-lg font-bold text-light-primary">
                Resi Bukti Pemilihan Tercetak!
              </p>
              <p className="text-xs text-light-on-surface-variant leading-relaxed">
                Pilihan ({chosen}) tercatat secara anonim di perangkat offline &amp; QR Code
                dinonaktifkan.
              </p>
              <button
                type="button"
                onClick={resetSim}
                className="mt-1 px-4 py-1.5 rounded-full border border-light-primary font-label text-xs font-semibold text-light-primary hover:bg-accent-amber-soft"
              >
                Ulangi Simulasi
              </button>
            </div>
          )}

          <p className="text-xs text-light-on-surface-variant border-t border-light-outline-variant pt-2">
            <strong>Arsitektur Offline-First:</strong> Tetap berjalan lancar meski tanpa sinyal
            internet di TPS desa.
          </p>
        </Card>
      </div>
    </section>
  );
}
