import { Play, Pause } from 'lucide-react'
import { Button } from './ui/button'

export default function PlayPauseButton({ isPlaying, onClick, disabled = false }) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      size="lg"
      className="w-full h-14 text-lg"
    >
      {isPlaying ? (
        <>
          <Pause className="mr-2 h-5 w-5" />
          Pause
        </>
      ) : (
        <>
          <Play className="mr-2 h-5 w-5" />
          Play
        </>
      )}
    </Button>
  )
}

