import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * MaJit has no login system on the backend — /api/users just lists the
 * imported dataset. The Discover flow's "who are you hoping to connect
 * with" step doubles as identity selection: pick a gender, then pick which
 * imported profile is "you" for this session. That id drives every
 * recommendation/match call afterward.
 */
export const useStore = create(
  persist(
    (set) => ({
      selfGender: null, // "male" | "female"
      selfId: null, // uuid of the profile the visitor is browsing as
      selfProfile: null, // cached UserOut for the header/profile page

      lastMatchedUserId: null, // most recent candidate shown on the Match Reveal page

      setSelfGender: (gender) => set({ selfGender: gender }),

      setSelf: (user) => set({ selfId: user.id, selfProfile: user }),

      setLastMatched: (userId) => set({ lastMatchedUserId: userId }),

      resetIdentity: () => set({ selfGender: null, selfId: null, selfProfile: null, lastMatchedUserId: null }),
    }),
    { name: "majit-session" }
  )
);

export default useStore;
