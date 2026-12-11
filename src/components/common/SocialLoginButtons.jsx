import { Button } from "@/components/ui/button";
import { FaGoogle, FaFacebook } from "react-icons/fa";
import { toast } from "sonner";

export const SocialLoginButtons = ({ isLoading }) => (
  <>
    <div className="relative my-5">
      <div className="absolute inset-0 flex items-center">
        <span className="w-full border-t border-border" />
      </div>
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-card px-3 text-muted-foreground font-medium">
          Or continue with
        </span>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-3">
      <Button
        type="button"
        variant="outline"
        className="w-full h-10 rounded-xl"
        disabled={isLoading}
        onClick={() =>
          toast.info("Social sign-in with Google is not enabled on this server")
        }
      >
        <FaGoogle className="size-4 text-rose-500" />
        Google
      </Button>
      <Button
        type="button"
        variant="outline"
        className="w-full h-10 rounded-xl"
        disabled={isLoading}
        onClick={() =>
          toast.info(
            "Social sign-in with Facebook is not enabled on this server"
          )
        }
      >
        <FaFacebook className="size-4 text-blue-600" />
        Facebook
      </Button>
    </div>
  </>
);
