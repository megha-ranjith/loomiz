import { createFileRoute } from "@tanstack/react-router";
import {
  getUserByEmail,
  sendOtpToEmail,
  updateUserProfile,
  verifyOtp,
} from "../../luh/api/auth";

type AuthAction = "send-otp" | "verify-otp" | "update-profile" | "get-user";

type AuthRequestBody = {
  email?: string;
  name?: string;
  otp?: string;
  userId?: string;
};

type JsonValue =
  | boolean
  | null
  | number
  | string
  | JsonValue[]
  | { [key: string]: JsonValue | undefined };

const jsonResponse = (data: JsonValue, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      POST: async ({ params, request }) => {
        try {
          const action = params._splat as AuthAction | undefined;
          const { email, name, otp, userId } =
            (await request.json()) as AuthRequestBody;

          switch (action) {
            case "send-otp": {
              if (!email) {
                return jsonResponse(
                  { success: false, message: "Email is required" },
                  400,
                );
              }

              return jsonResponse(await sendOtpToEmail(email));
            }

            case "verify-otp": {
              if (!email || !otp) {
                return jsonResponse(
                  { success: false, message: "Email and OTP are required" },
                  400,
                );
              }

              return jsonResponse(await verifyOtp(email, otp));
            }

            case "update-profile": {
              if (!userId || !name) {
                return jsonResponse(
                  { success: false, message: "User ID and name are required" },
                  400,
                );
              }

              return jsonResponse(await updateUserProfile(userId, { name }));
            }

            case "get-user": {
              if (!email) {
                return jsonResponse(
                  { success: false, message: "Email is required" },
                  400,
                );
              }

              const user = await getUserByEmail(email);
              return jsonResponse({ success: true, user });
            }

            default:
              return jsonResponse(
                { success: false, message: "Invalid action" },
                400,
              );
          }
        } catch (error) {
          console.error("Auth API error:", error);
          return jsonResponse(
            { success: false, message: "Internal server error" },
            500,
          );
        }
      },
    },
  },
});
