import { Html, useProgress } from "@react-three/drei"

const CanvasLoader = () => {
  const { progress } = useProgress()

  return (
    <Html center as="div" className="flex flex-col items-center justify-center p-10 backdrop-blur-3xl rounded-3xl border border-white/5 bg-black/40">
      <div className="relative w-48 h-1 bg-white/5 rounded-full overflow-hidden mb-4">
        <div
          className="absolute left-0 top-0 h-full bg-accent hover:shadow-glow transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] font-bold">
        {progress !== 0 ? `Loading System ${progress.toFixed(0)}%` : 'System Initialization...'}
      </p>
    </Html>

  )
}

export default CanvasLoader