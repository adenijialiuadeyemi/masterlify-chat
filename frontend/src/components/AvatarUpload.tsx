interface AvatarUploadProps {
  preview: string | null;
  onFileSelect: (file: File, preview: string) => void;
}

export default function AvatarUpload({
  preview,
  onFileSelect,
}: AvatarUploadProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const previewURL = URL.createObjectURL(file);
    onFileSelect(file, previewURL);
  };
  return (
    <label className="flex flex-col items-center gap-3 cursor-pointer">
      <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
        {preview ? (
          <img
            src={preview}
            alt="avatar upload"
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-gray-400 text-sm text-center">
            Upload Avatar
          </span>
        )}
      </div>

      <input type="file" accept="image/*" hidden onChange={handleChange} />
    </label>
  );
}