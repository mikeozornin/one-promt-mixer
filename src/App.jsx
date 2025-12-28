import { useState } from 'react'
import FileSelector from './components/FileSelector'
import AudioTrack from './components/AudioTrack'
import PlayPauseButton from './components/PlayPauseButton'
import { useAudioMixer } from './hooks/useAudioMixer'

function App() {
  const [file1, setFile1] = useState(null)
  const [file2, setFile2] = useState(null)
  const [hasStarted, setHasStarted] = useState(false)

  const {
    isPlaying,
    volume1,
    volume2,
    currentTime1,
    currentTime2,
    duration1,
    duration2,
    setVolume1,
    setVolume2,
    togglePlayPause,
    reset,
  } = useAudioMixer(file1, file2)

  const handleFile1Select = (file) => {
    setFile1(file)
    setHasStarted(false)
    reset()
  }

  const handleFile2Select = (file) => {
    setFile2(file)
    setHasStarted(false)
    reset()
  }

  const handlePlayPause = async () => {
    if (!hasStarted) {
      setHasStarted(true)
    }
    await togglePlayPause()
  }

  const canPlay = file1 && file2
  const isInPlaybackMode = hasStarted && file1 && file2

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-md mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-center mb-8">Audio Mixer</h1>

        {!isInPlaybackMode ? (
          <div className="space-y-4">
            <FileSelector
              label={file1 ? file1.name : "Выбор файла 1"}
              onFileSelect={handleFile1Select}
            />
            <FileSelector
              label={file2 ? file2.name : "Выбор файла 2"}
              onFileSelect={handleFile2Select}
            />
            <PlayPauseButton
              isPlaying={false}
              onClick={handlePlayPause}
              disabled={!canPlay}
            />
          </div>
        ) : (
          <div className="space-y-6">
            <AudioTrack
              fileName={file1?.name || 'Track 1'}
              elapsedTime={currentTime1}
              remainingTime={Math.max(0, duration1 - currentTime1)}
              volume={volume1}
              onVolumeChange={setVolume1}
            />
            <AudioTrack
              fileName={file2?.name || 'Track 2'}
              elapsedTime={currentTime2}
              remainingTime={Math.max(0, duration2 - currentTime2)}
              volume={volume2}
              onVolumeChange={setVolume2}
            />
            <PlayPauseButton
              isPlaying={isPlaying}
              onClick={handlePlayPause}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default App
