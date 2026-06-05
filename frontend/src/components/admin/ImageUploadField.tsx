import { useEffect, useRef, useState } from 'react';
import { FiImage, FiUploadCloud, FiX } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';
import { truncateFilename } from '@/utils/truncate';

interface ImageUploadFieldProps {
  label: string;
  /** Existing remote URL (from database). */
  value?: string | null;
  /** Called when user picks or clears a local file (upload happens on form save). */
  onFileChange: (file: File | null) => void;
  /** Called when user clears the image entirely. */
  onClear?: () => void;
  accept?: string;
  hint?: string;
}

export const ImageUploadField = ({
  label,
  value,
  onFileChange,
  onClear,
  accept = 'image/*',
  hint = 'PNG, JPG or WebP recommended.',
}: ImageUploadFieldProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const prevValueRef = useRef<string | null | undefined>(value);
  const [dragOver, setDragOver] = useState(false);
  const [localFile, setLocalFile] = useState<File | null>(null);
  const [localPreview, setLocalPreview] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (localPreview?.startsWith('blob:')) {
        URL.revokeObjectURL(localPreview);
      }
    };
  }, [localPreview]);

  useEffect(() => {
    if (prevValueRef.current === value) return;
    prevValueRef.current = value;
    setLocalFile(null);
    if (localPreview?.startsWith('blob:')) {
      URL.revokeObjectURL(localPreview);
    }
    setLocalPreview(null);
  }, [value, localPreview]);

  const previewSrc = localPreview ?? value ?? null;
  const displayName = localFile?.name
    ? truncateFilename(localFile.name)
    : value
      ? truncateFilename(value.split('/').pop()?.split('?')[0] ?? 'Image')
      : undefined;

  const handleSelect = (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    if (localPreview?.startsWith('blob:')) {
      URL.revokeObjectURL(localPreview);
    }
    setLocalFile(file);
    setLocalPreview(URL.createObjectURL(file));
    onFileChange(file);
  };

  const handleClear = () => {
    if (localPreview?.startsWith('blob:')) {
      URL.revokeObjectURL(localPreview);
    }
    setLocalFile(null);
    setLocalPreview(null);
    onFileChange(null);
    onClear?.();
    if (inputRef.current) inputRef.current.value = '';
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
          {previewSrc ? (
            <img
              src={previewSrc}
              alt=""
              className="h-20 w-20 rounded-xl object-cover shrink-0 border border-glass-border mx-auto sm:mx-0"
            />
          ) : (
            <div className="h-20 w-20 rounded-xl shrink-0 flex items-center justify-center bg-white/[0.03] border border-glass-border text-text-muted mx-auto sm:mx-0">
              <FiImage size={24} />
            </div>
          )}

          <div className="flex-1 min-w-0 text-center sm:text-left">
            {previewSrc ? (
              <div className="space-y-1 min-w-0">
                <p className="text-sm text-text-primary truncate" title={displayName}>
                  {displayName}
                </p>
                <p className="text-xs text-text-muted">
                  {localFile
                    ? 'New image selected — save the form to upload.'
                    : 'Drop a new image to replace, or remove below.'}
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                <p className="text-sm text-text-primary">
                  Drop an image here, or choose one.
                </p>
                {hint && <p className="text-xs text-text-muted">{hint}</p>}
              </div>
            )}
          </div>

          <div className="flex items-center justify-center sm:justify-end gap-2 shrink-0">
            {previewSrc && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Remove image"
                className="h-9 w-9 inline-flex items-center justify-center rounded-full text-text-muted hover:text-text-primary hover:bg-white/5 transition-colors"
              >
                <FiX size={16} />
              </button>
            )}
            <Button
              type="button"
              variant="glass"
              size="sm"
              leftIcon={<FiUploadCloud size={14} />}
              onClick={() => inputRef.current?.click()}
            >
              {previewSrc ? 'Replace' : 'Choose'}
            </Button>
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => handleSelect(e.target.files)}
        />
      </div>
    </div>
  );
};
