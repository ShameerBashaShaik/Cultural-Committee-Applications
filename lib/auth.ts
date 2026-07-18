import { type AuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

const ALLOWED_DOMAIN = process.env.ALLOWED_EMAIL_DOMAIN || "iiits.in";

export const authOptions: AuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      authorization: {
        params: {
          // Nudges Google's account chooser toward the institute domain.
          // This is a UX hint only — the real enforcement is the
          // signIn callback below, which cannot be bypassed by picking
          // a different account in the chooser.
          hd: ALLOWED_DOMAIN,
          prompt: "select_account",
        },
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    // Send auth errors (e.g. wrong domain) back to the home page
    // with an ?error= query param instead of NextAuth's default page.
    error: "/",
  },
  callbacks: {
    async signIn({ profile }) {
      const email = profile?.email?.toLowerCase() ?? "";
      const emailVerified = (profile as { email_verified?: boolean } | undefined)
        ?.email_verified;

      if (!email.endsWith(`@${ALLOWED_DOMAIN}`)) {
        return false;
      }
      if (emailVerified === false) {
        return false;
      }
      return true;
    },
    async jwt({ token, profile }) {
      if (profile?.email) {
        token.email = profile.email;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.email) {
        session.user.email = token.email as string;
      }
      return session;
    },
  },
};
