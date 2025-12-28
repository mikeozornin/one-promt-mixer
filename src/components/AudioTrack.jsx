import { Slider } from './ui/slider'

function formatTime(seconds) {
  if (!isFinite(seconds) || isNaN(seconds)) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export default function AudioTrack({ 
  fileName, 
  elapsedTime, 
  remainingTime, 
  volume, 
  onVolumeChange 
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{formatTime(elapsedTime)}</span>
        <span className="font-medium truncate mx-2 flex-1 text-center">{fileName}</span>
        <span className="text-muted-foreground">{formatTime(remainingTime)}</span>
      </div>
      <Slider
        value={[volume]}
        onValueChange={(value) => onVolumeChange(value[0])}
        max={100}
        min={0}
        step={1}
        className="w-full"
      />
    </div>
  )
}

