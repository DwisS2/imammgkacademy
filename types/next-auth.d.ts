import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role?: string;
      allowedMenus?: string[];
      studentPermissions?: { aiTutor: boolean };
      accessExpirationDate?: string | Date | null;
    } & DefaultSession["user"];
  }

  interface User {
    id?: string;
    role?: string;
    allowedMenus?: string[];
    studentPermissions?: { aiTutor: boolean };
    accessExpirationDate?: string | Date | null;
    sessionId?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: string;
    allowedMenus?: string[];
    studentPermissions?: { aiTutor: boolean };
    accessExpirationDate?: string | Date | null;
    sessionId?: string;
  }
}
