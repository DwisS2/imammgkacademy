interface LoadingScreenProps {
  message?: string;
}

export default function LoadingScreen({ message = "Halo" }: LoadingScreenProps) {
  return (
    <div
      className="fixed inset-0 z-[9999] flex min-h-dvh flex-col items-center justify-center bg-white px-6 text-center"
      role="status"
      aria-live="polite"
      aria-label="Memuat halaman"
    >
      <div className="flex w-full max-w-md flex-col items-center">
        <p className="mb-8 text-4xl font-extrabold tracking-normal text-slate-900 sm:text-5xl">
          {message}
        </p>

        <div className="relative mb-10 h-52 w-72 sm:h-60 sm:w-80" aria-hidden="true">
          <img
            src="/images/loading.webp"
            alt=""
            className="loading-mascot-bounce h-full w-full object-contain"
            draggable={false}
          />
        </div>

        <div className="h-5 w-full max-w-sm overflow-hidden rounded-full bg-slate-100">
          <div className="loading-progress h-full rounded-full bg-[#F97316]" />
        </div>
      </div>
    </div>
  );
}
