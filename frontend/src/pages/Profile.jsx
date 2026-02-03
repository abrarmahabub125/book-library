import { useAuth } from "../hooks/useAuth";
import { toast } from "react-toastify";
const Profile = ({ setIsProfileOpen }) => {
  const { logout } = useAuth();

  const handelLogout = () => {
    logout();
    toast.success("Logout successful.");
  };

  return (
    <div
      onClick={() => setIsProfileOpen(false)}
      className="bg-main border-secondaryBg absolute top-24 right-1/6 flex h-fit w-xs flex-col items-center rounded-lg border p-4"
    >
      <div className="bg-primary border-secondary size-24 overflow-hidden rounded-full border-2">
        <img
          className="h-full w-full object-cover"
          src="https://i.postimg.cc/ZYQmJYf1/Gemini_Generated_Image_4gg5bx4gg5bx4gg5.png"
          alt="profile-img"
        />
      </div>

      <div className="mt-4">
        <h2 className="text-primary text-lg font-medium">Abrar Mahabub</h2>
        <p className="text-secondary text-center text-sm">abrar@gmail.com</p>
      </div>
      <div className="mt-4 flex w-full flex-1 items-center justify-between gap-2">
        <button className="bg-brand w-full cursor-pointer rounded-md py-2 text-sm font-medium text-white opacity-90 outline-0 transition-all hover:opacity-100 active:scale-95">
          Edit Profile
        </button>
        <button
          onClick={handelLogout}
          className="bg-brand w-full cursor-pointer rounded-md py-2 text-sm font-medium text-white opacity-90 outline-0 transition-all hover:opacity-100 active:scale-95"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
