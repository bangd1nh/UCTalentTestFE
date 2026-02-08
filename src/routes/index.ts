import { guestRoutes } from "./GuestRoute";
import { recruiterRoutes } from "./RecruiterRoute";
import { fallbackRoutes } from "./FallbackRoute";

export const routes = [guestRoutes, recruiterRoutes, ...fallbackRoutes];
