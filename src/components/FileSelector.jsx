import { useRef } from 'react'
import { Upload } from 'lucide-react'
import { Button } from './ui/button'

export default function FileSelector({ onFileSelect, label, accept = "audio/*" }) {
  const fileInputRef = useRef(null)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      onFileSelect(file)
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />
      <Button
        onClick={handleClick}
        variant="outline"
        className="w-full justify-start gap-2 h-auto py-3 px-4"
      >
        <Upload className="h-4 w-4" />
        <span className="flex-1 text-left">{label}</span>
      </Button>
    </div>
  )
}

