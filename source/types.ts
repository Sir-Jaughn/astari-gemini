export interface Member {
  user_id: string;
  display_name: string;
  status: "pending" | "active" | "suspended";
}
export interface Save {
  user_id: string;
  revision: number;
  updated_at: string;
}
export interface Mission {
  id: string;
  title: string;
}
export interface PortalState {
  view: "access" | "waiting" | "workspace" | "admin";
  mode: "signin" | "signup" | "recovery" | "reset";
  recoveryReady: boolean;
  session: boolean;
  admin: boolean;
  userDisplay: string;
  authNotice: string;
  notice: string;
  syncStatus: string;
  authBusy: boolean;
  connected: boolean;
  waitingTitle: string;
  waitingText: string;
  frameSrc: string;
  frameReady: boolean;
  workspace: { id: string; display: string; isOwn: boolean } | null;
  reloadAvailable: boolean;
  adminLoading: boolean;
  currentUserId?: string;
  members: Member[];
  saves: Save[];
  acceptances: { user_id: string; mission_id: string; accepted_at: string }[];
  board: { missions: Mission[] };
}
