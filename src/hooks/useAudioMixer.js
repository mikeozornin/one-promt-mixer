import { useState, useEffect, useRef, useCallback } from 'react'

export function useAudioMixer(file1, file2) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume1, setVolume1] = useState(50)
  const [volume2, setVolume2] = useState(50)
  const [currentTime1, setCurrentTime1] = useState(0)
  const [currentTime2, setCurrentTime2] = useState(0)
  const [duration1, setDuration1] = useState(0)
  const [duration2, setDuration2] = useState(0)

  const audio1Ref = useRef(null)
  const audio2Ref = useRef(null)
  const url1Ref = useRef(null)
  const url2Ref = useRef(null)
  const intervalRef = useRef(null)

  // Initialize audio elements
  useEffect(() => {
    if (file1) {
      const url = URL.createObjectURL(file1)
      url1Ref.current = url
      const audio = new Audio(url)
      audio1Ref.current = audio
      
      audio.addEventListener('loadedmetadata', () => {
        setDuration1(audio.duration)
      })

      audio.addEventListener('ended', () => {
        // Track 1 ended, but continue if track 2 is still playing
      })

      return () => {
        audio.pause()
        audio.src = ''
        if (url1Ref.current) {
          URL.revokeObjectURL(url1Ref.current)
          url1Ref.current = null
        }
        audio1Ref.current = null
      }
    } else {
      audio1Ref.current = null
    }
  }, [file1])

  useEffect(() => {
    if (file2) {
      const url = URL.createObjectURL(file2)
      url2Ref.current = url
      const audio = new Audio(url)
      audio2Ref.current = audio
      
      audio.addEventListener('loadedmetadata', () => {
        setDuration2(audio.duration)
      })

      audio.addEventListener('ended', () => {
        // Track 2 ended, but continue if track 1 is still playing
      })

      return () => {
        audio.pause()
        audio.src = ''
        if (url2Ref.current) {
          URL.revokeObjectURL(url2Ref.current)
          url2Ref.current = null
        }
        audio2Ref.current = null
      }
    } else {
      audio2Ref.current = null
    }
  }, [file2])

  // Update volume in real-time
  useEffect(() => {
    if (audio1Ref.current) {
      audio1Ref.current.volume = volume1 / 100
    }
  }, [volume1])

  useEffect(() => {
    if (audio2Ref.current) {
      audio2Ref.current.volume = volume2 / 100
    }
  }, [volume2])

  // Update time displays
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        if (audio1Ref.current) {
          setCurrentTime1(audio1Ref.current.currentTime)
        }
        if (audio2Ref.current) {
          setCurrentTime2(audio2Ref.current.currentTime)
        }
      }, 100)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isPlaying])

  const togglePlayPause = useCallback(async () => {
    if (!audio1Ref.current && !audio2Ref.current) return

    if (isPlaying) {
      audio1Ref.current?.pause()
      audio2Ref.current?.pause()
      setIsPlaying(false)
    } else {
      try {
        if (audio1Ref.current) {
          await audio1Ref.current.play()
        }
        if (audio2Ref.current) {
          await audio2Ref.current.play()
        }
        setIsPlaying(true)
      } catch (error) {
        console.error('Error playing audio:', error)
      }
    }
  }, [isPlaying])

  const reset = useCallback(() => {
    if (audio1Ref.current) {
      audio1Ref.current.pause()
      audio1Ref.current.currentTime = 0
    }
    if (audio2Ref.current) {
      audio2Ref.current.pause()
      audio2Ref.current.currentTime = 0
    }
    setIsPlaying(false)
    setCurrentTime1(0)
    setCurrentTime2(0)
  }, [])

  return {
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
  }
}

