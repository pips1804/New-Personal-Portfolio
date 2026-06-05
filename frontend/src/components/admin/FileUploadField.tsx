import { useRef, useState } from 'react';
import { FiUploadCloud, FiX, FiFile, FiImage } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';
import { truncateFilename } from '@/utils/truncate';

interface FileUploadFieldProps {
  label: string;
  value?: string | null;
  onChange: (url: string | null) => void;
  uploadFn: (file: File) => Promise<{ url: string }>;
  accept?: string;
  variant?: 'image' | 'document';
  hint?: string;
}

export const FileUploadField = ({
  label,
  value,
  onChange,
  uploadFn,
  accept,
  variant = 'image',
  hint,
}: FileUploadFieldProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const isImage = variant === 'image';
  const rawFilename = value ? value.split('/').pop()?.split('?')[0] : undefined;
  const displayName = rawFilename ? truncateFilename(rawFilename) : undefined;

  const handleFile = async (file: File) => {
    setUploading(true);
    try {
      const { url } = await uploadFn(file);
      onChange(url);
      toast.success(`${isImage ? 'Image' : 'File'} uploaded`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSelect = (files: FileList | null) => {
    const file = files?.[0];
    if (file) void handleFile(file);
  };

  return (
    <div className="flex flex-col gap-2 w-full min-w-0">
      <label className="text-xs uppercase tracking-wider text-text-muted font-medium">
        {label}
      </label>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleSelect(e.dataTransfer.files);
        }}
        className={cn(
          'w-full min-w-0 overflow-hidden rounded-2xl border border-dashed transition-colors p-4',
          dragOver
            ? 'border-text-primary bg-white/[0.04]'
            : 'border-glass-border bg-white/[0.02]'
        )}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-4 min-w-0">
          {/* Preview */}
          {value ? (
            isImage ? (
              <img
                src={value}
                alt=""
                className="h-16 w-16 rounded-xl object-cover shrink-0 border border-glass-border mx-auto sm:mx-0"
              />
            ) : (
              <div className="h-16 w-16 rounded-xl shrink-0 flex items-center justify-center bg-white/5 border border-glass-border mx-auto sm:mx-0">
                <FiFile size={22} className="text-text-secondary" />
              </div>
            )
          ) : (
            <div className="h-16 w-16 rounded-xl shrink-0 flex items-center justify-center bg-white/[0.03] border border-glass-border text-text-muted mx-auto sm:mx-0">
              {isImage ? <FiImage size={22} /> : <FiFile size={22} />}
            </div>
          )}

          {/* Info */}
          <div className="flex-1 min-w-0 text-center sm:text-left">
            {value ? (
              <div className="space-y-1 min-w-0">
                <p
                  className="text-sm text-text-primary truncate max-w-full"
                  title={rawFilename ?? value}
                >
                  {displayName}
                </p>
                <p className="text-xs text-text-muted">
                  Drop a new file to replace, or remove below.
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                <p className="text-sm text-text-primary">
                  Drop {isImage ? 'an image' : 'a file'} here, or choose one.
                </p>
                {hint && <p className="text-xs text-text-muted">{hint}</p>}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-center sm:justify-end gap-2 shrink-0">
            {value && (
              <button
                type="button"
                onClick={() => onChange(null)}
                aria-label="Remove"
                className="h-9 w-9 inline-flex items-center justify-center rounded-full text-text-muted hover:text-text-primary hover:bg-white/5 transition-colors"
                disabled={uploading}
              >
                <FiX size={16} />
              </button>
            )}
            <Button
              type="button"
              variant="glass"
              size="sm"
              leftIcon={<FiUploadCloud size={14} />}
              isLoading={uploading}
              onClick={() => inputRef.current?.click()}
            >
              {value ? 'Replace' : 'Upload'}
            </Button>
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept={accept ?? (isImage ? 'image/*' : undefined)}
          className="hidden"
          onChange={(e) => handleSelect(e.target.files)}
        />
      </div>
    </div>
  );
};
