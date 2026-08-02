import { useAppDispatch } from "@/lib/hooks";
import { fetchUserLogin } from "@/lib/features/FormSlice";
import { useRouter } from "next/navigation";
export default function SignInForm({ setSnackbar }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData.entries());
      const result = await dispatch(fetchUserLogin({ data })).unwrap();
      localStorage.setItem("token", result.token);
      setSnackbar({
        message: "login succeeded",
        severity: "success",
        open: true,
      });
      setTimeout(() => {
        router.push("/projects");
      }, 3000);
    } catch (error) {
      setSnackbar({
        message: error.message || "network error",
        severity: "error",
        open: true,
      });
    }
  };
  return (
    <form
      onSubmit={(e) => {
        handleSignIn(e);
      }}
      className="flex flex-col items-center py-10 px-5 rounded-xl bg-surface"
    >
      <input
        required
        type="email"
        name="email"
        className="border text-white border-border p-1 rounded-md my-3 w-72 outline-0"
        placeholder="email"
      />
      <input
        required
        type="password"
        name="password"
        className="border text-white border-border p-1 rounded-md my-3 w-72 outline-0"
        placeholder="password"
      />
      <button
        type="submit"
        className="cursor-pointer text-primary bg-accent rounded-md p-2 mt-3 hover:scale-110 transition-all duration-300"
      >
        Sign in
      </button>
    </form>
  );
}
