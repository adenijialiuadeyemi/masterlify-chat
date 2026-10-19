import { IoClose } from "react-icons/io5";
import { useEditProfileStore } from "../../store/useEditProfileStore";
import { useState } from "react";
import AvatarUpload from "../AvatarUpload";

export const inputStyles =
  "py-3 px-2 border border-gray-500 rounded-md outline-none text-white placeholder-gray-300 bg-transparent w-full";


export default function EditProfileModal() {
  const { isOpen, close } = useEditProfileStore();
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [bio, setBio] = useState("");
  const [name, setName] = useState("");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={close}
      />

      {/* modal card */}
      <div className="relative w-full max-w-md bg-white/8 border border-white/20 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Edit Profile</h2>
          <button
            className="text-gray-400 hover:text-white transition cursor-pointer"
            onClick={close}
          >
            <IoClose size={22} />
          </button>
        </div>


        {/* avatar upload */}
         <div className="mb-6">
            <AvatarUpload
              preview={avatarPreview}
              onFileSelect={(file, preview) => {
                setAvatarFile(file);
                setAvatarPreview(preview);
              }}
            />
          </div>

            <textarea
            className={`${inputStyles} resize-none`}
            rows={3}
            placeholder="Update your bio..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />

        <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={close}
              className="flex-1 py-3 rounded-md border border-gray-500
                       text-gray-300 hover:bg-white/5 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              className="flex-1 py-3 rounded-md font-medium text-white
                       bg-linear-to-r from-purple-500 to-indigo-500
                       hover:from-purple-600 hover:to-indigo-600 transition cursor-pointer"
            >
              Save
            </button>
          </div>
        {/* avatar upload */}
      </div>
      </div>
  );
}