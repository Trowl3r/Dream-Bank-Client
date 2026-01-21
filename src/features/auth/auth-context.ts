import { createContext } from "react";
import type { AuthContextValue } from "@/types";

export default createContext<AuthContextValue | undefined>(
  undefined,
);
