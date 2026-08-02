import { useAppDispatch } from "@/lib/hooks";
import { fetchUserRegister } from "@/lib/features/FormSlice";
import { useRouter } from "next/navigation";
export default function SignUpForm({ setSignUp, setSnackbar }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData.entries());
      const result = await dispatch(fetchUserRegister({ data })).unwrap();
      localStorage.setItem("token", result.token);
      setSnackbar({
        message: "Account created successfully!",
        severity: "success",
        open: true,
      });
      setTimeout(() => {
        router.push("/projects");
      }, 3000);
    } catch (error) {
      setSnackbar({
        message: error.message||"network error",
        severity: "error",
        open: true,
      });
    }
  };
  return (
    <form
      onSubmit={(e) => {
        handleSignUp(e);
      }}
      className="flex flex-col items-center py-10 px-5 rounded-xl bg-surface"
    >
      <div className="flex items-start  flex-col">
        <h2 className="text-text-secondary">New with us ?</h2>
        <input
          required
          type="text"
          name="userName"
          placeholder="userName"
          className="placeholder:text-gray-300 text-white border border-border p-1 rounded-md my-3 w-72 outline-0"
        />
        
        <input
          required
          type="email"
          name="email"
          className="placeholder:text-gray-300 text-white border border-border p-1 rounded-md my-3 w-72 outline-0"
          placeholder="email"
        />
        <input
          required
          type="password"
          name="password"
          className="placeholder:text-gray-300 text-white border border-border p-1 rounded-md my-3 w-72 outline-0"
          placeholder="password"
        />
      </div>
      <button
        type="submit"
        className="cursor-pointer bg-accent rounded-md p-2 my-3 hover:scale-110 transition-all duration-300 text-primary hover:text-primary-hover"
      >
        Sign up
      </button>
      <p className="text-text-secondary">
        Already have an account?{" "}
        <span
          className="text-primary hover:text-primary-hover cursor-pointer"
          onClick={() => {
            setSignUp(false);
          }}
        >
          sign in
        </span>
      </p>
    </form>
  );
}
