import { useRef, useState } from 'react';
import { FiUploadCloud } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { cn } from '@/utils/cn';

interface Props {
  onFiles: (files: File[]) => Promise<void> | void;
  accept?: string;
  multiple?: boolean;
}

export const GalleryUploader = ({
  onFiles,
  accept = 'image/*',
  multiple = true,
}: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setUploading(true);
    try {
      await onFiles(Array.from(files));
    } finally {
      setUploading(false);
    }
  };

  return (
    <GlassCard
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        void handleFiles(e.dataTransfer.files);
      }}
      className={cn(
        'p-10 flex flex-col items-center justify-center text-center gap-4 border-2 border-dashed transition-colors',
        dragOver ? 'border-text-primary' : 'border-glass-border'
      )}
    >
      <div className="h-14 w-14 rounded-full glass-card--subtle flex items-center justify-center">
        <FiUploadCloud size={22} />
      </div>
      <div>
        <p className="font-medium">Drop images here</p>
        <p className="text-sm text-text-muted">or click to browse · PNG, JPG, WebP</p>
      </div>
      <Button
        type="button"
        variant="glass"
        isLoading={uploading}
        onClick={() => inputRef.current?.click()}
      >
        Choose files
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={(e) => void handleFiles(e.target.files)}
      />
    </GlassCard>
  );
};
