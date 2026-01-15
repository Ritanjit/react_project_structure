import Icons from "@/assets/icons";
import useAppStore from "@/lib/hooks/useAppStore";
import { Button } from "@/widgets/ui/button";

const HomePage = () => {
  const { isLoggedIn, setIsLoggedIn, isLoggedInLoading } = useAppStore();

  return (
    <>
      <div className="h-svh flex flex-col items-center justify-center bg-gray-100">
        <h1 className="mb-8">
          <span className="text-5xl font-bold text-gray-900">Welcome to</span>
          <br />
          <span className="text-5xl font-bold text-blue-600">React + Vite + Tailwind CSS & shadcn/ui</span>
          <br />
          <span className="text-2xl font-semibold text-gray-700">with TypeScript</span>
          <br />
        </h1>

        <Button
          className="flex items-center justify-center gap-2 min-w-48 cursor-pointer mt-4 px-4 py-6 bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={() => setIsLoggedIn(!isLoggedIn)}
        >
          {isLoggedIn ? "Logout" : "Login"}

          {isLoggedIn ? (
            <Icons.LogoutIcon className="w-6 h-6 text-white" />
          ) : (
            <Icons.LoginIcon className="w-6 h-6 text-white" />
          )}
        </Button>
        <div className="mt-4">
          {isLoggedInLoading ? (
            <Icons.LoaderSVGIcon className="w-6 h-6 text-blue-600" />
          ) : (
            <p className="text-gray-700">
              User is <strong>{isLoggedIn ? "Logged in" : "Logged out"}</strong>
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default HomePage;
