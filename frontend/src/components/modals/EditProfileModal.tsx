import { IoClose } from "react-icons/io5";
import { useEditProfileStore } from "../../store/useEditProfileStore";
import AvatarUpload from "../AvatarUpload";
import { useEffect, useState } from "react";
import { inputStyles } from "../../pages/LoginPage";
import toast from "react-hot-toast";
import api from "../../lib/axios";

export default function EditProfileModal() {
  const { isOpen, close } = useEditProfileStore();
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [bio, setBio] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleProfileSetup = async (e: React.SubmitEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
      const formData = new FormData();

      if (bio.trim()) {
        formData.append("bio", bio);
      }
      if (avatarFile) {
        formData.append("avatar", avatarFile);
      }

      if(name){
        formData.append("name",name);
      }

      await api.put("/profile", formData);

      toast("Profile updated successfully", {
        style: {
          background: "#4f39f6",
          color: "white",
        },
      });
      close();
    } catch (error) {
      console.error("Profile update error:", error);
      toast("Failed to update profile", {
        style: {
          background: "#4f39f6",
          color: "white",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const fetchProfile = async () => {
      try {
        const { data } = await api.get("/profile");
        setBio(data.user.bio || "");
        setAvatarPreview(data.user.image || "null");
        setName(data.user.name || "");
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      }
    };

    fetchProfile();
  }, [isOpen]);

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

        <form onSubmit={handleProfileSetup} className="space-y-6">
          <div className="mb-6">
            <AvatarUpload
              preview={avatarPreview}
              onFileSelect={(file, preview) => {
                setAvatarFile(file);
                setAvatarPreview(preview);
              }}
            />
          </div>

          <input
            type="text"
            className={inputStyles}
            placeholder="Full Name"
            name="fullname"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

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
              disabled={loading}
              className="flex-1 py-3 rounded-md font-medium text-white
                       bg-linear-to-r from-purple-500 to-indigo-500
                       hover:from-purple-600 hover:to-indigo-600 transition cursor-pointer"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
        {/* avatar upload */}
      </div>
    </div>
  );
}