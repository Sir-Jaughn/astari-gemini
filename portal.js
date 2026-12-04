import {
  BackToTop,
  Icon,
  SessionControls
} from "./assets/chunks/chunk-D6SWGIRZ.js";
import {
  finishBoot,
  require_client,
  require_jsx_runtime,
  require_react,
  require_react_dom,
  transitionView,
  usePageMotion
} from "./assets/chunks/chunk-5XQINEFU.js";
import {
  __toESM
} from "./assets/chunks/chunk-NWFXF4UX.js";

// source/shared/ProfileEditor.tsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var defaults = { portrait: "", accent: "#69e0df" };
var accents = ["#69e0df", "#b397ff", "#ff94bd", "#ffc777", "#8ee3a7"];
async function readPortrait(file) {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 16 * 1024 * 1024)
    throw new Error("Choose a PNG, JPEG or WebP under 16 MB.");
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 320;
    const side = Math.min(bitmap.width, bitmap.height);
    canvas.getContext("2d").drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, 320, 320);
    return canvas.toDataURL("image/webp", 0.88);
  } finally {
    bitmap.close();
  }
}
function ProfileEditor({ userId, initials }) {
  const [profile, setProfile] = (0, import_react.useState)(defaults);
  const [message, setMessage] = (0, import_react.useState)("");
  const [busy, setBusy] = (0, import_react.useState)(false);
  const dialog = (0, import_react.useRef)(null);
  const request = (0, import_react.useRef)(0);
  const key = "astari-account-style:" + userId;
  (0, import_react.useEffect)(() => {
    ++request.current;
    setBusy(false);
    setProfile(defaults);
    setMessage("");
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "null");
      if (saved) setProfile({ portrait: /^data:image\/(png|jpeg|webp);base64,/.test(saved.portrait) ? saved.portrait : "", accent: accents.includes(saved.accent) ? saved.accent : defaults.accent });
    } catch {
    }
    return () => {
      ++request.current;
    };
  }, [key]);
  function save(next) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setProfile(next);
      setMessage("Profile saved in this browser.");
    } catch {
      setMessage("Could not save. Free some browser storage and try again.");
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { className: "profile-editor-launch", onClick: () => dialog.current?.showModal(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "account-avatar", style: { borderColor: profile.accent }, children: profile.portrait ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: profile.portrait, alt: "Your profile" }) : initials }),
      "Customize profile"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dialog", { className: "profile-editor-dialog", ref: dialog, "aria-labelledby": "profile-editor-title", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", { method: "dialog", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "profile-editor-close", "aria-label": "Close profile editor", children: "\u2715" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "eyebrow", children: "YOUR CAMPAIGN IDENTITY" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { id: "profile-editor-title", children: "Make it yours." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Your profile picture and signature color. Saved on this device for your account." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "profile-editor-preview", style: { borderColor: profile.accent, color: profile.accent }, children: profile.portrait ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: profile.portrait, alt: "Profile picture preview" }) : initials }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "profile-upload", children: [
        busy ? "Processing picture\u2026" : "Upload profile picture",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { disabled: busy, type: "file", accept: "image/png,image/jpeg,image/webp", onChange: async (event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (!file) return;
          const token = ++request.current;
          setBusy(true);
          try {
            const portrait = await readPortrait(file);
            if (token === request.current) save({ ...profile, portrait });
          } catch (error) {
            if (token === request.current) setMessage(error instanceof Error ? error.message : "Could not read this image.");
          } finally {
            if (token === request.current) setBusy(false);
          }
        } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "hint", children: "Square crop \xB7 PNG, JPEG or WebP \xB7 Up to 16 MB" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { disabled: busy, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: "Signature color" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "profile-swatches", children: accents.map((accent, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", "aria-label": ["Cyan", "Violet", "Rose", "Amber", "Mint"][i], "aria-pressed": profile.accent === accent, style: { background: accent }, onClick: () => save({ ...profile, accent }) }, accent)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", disabled: !profile.portrait || busy, onClick: () => save({ ...profile, portrait: "" }), children: "Remove picture" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { role: "status", children: message })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `.account-menu>summary .account-avatar{border-color:${profile.accent}}` }),
    profile.portrait && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `.account-menu>summary .account-avatar{font-size:0;background-image:url("${profile.portrait}");background-size:cover;background-position:center}` })
  ] });
}

// source/portal.tsx
var React = __toESM(require_react(), 1);
var import_client = __toESM(require_client(), 1);
var import_react_dom = __toESM(require_react_dom(), 1);

// source/portal-core.js
function createPortalController(config = window.ASTARI_CONFIG) {
  const emptySave = () => ({ version: 1, selectedId: "", characters: [] });
  const emptyBoard = () => ({ revision: 0, missions: [], art: {} });
  let db, user = null, member = null, admin = false, workspace = null, board = emptyBoard(), accepted = [];
  let frame = null, timer = null, poll = null, booting = false, initialized = false;
  let recoveryUser = null;
  let boardRequest = null;
  let revision = {
    view: "access",
    mode: "signin",
    recoveryReady: false,
    session: false,
    admin: false,
    userDisplay: "",
    authNotice: "",
    notice: "",
    syncStatus: "",
    missionStatus: "Connecting missions\u2026",
    missionError: false,
    authBusy: false,
    connected: false,
    waitingTitle: "Waiting for account access",
    waitingText: "",
    frameSrc: "about:blank",
    frameReady: false,
    workspace: null,
    reloadAvailable: false,
    adminLoading: false,
    members: [],
    saves: [],
    acceptances: [],
    board: emptyBoard()
  };
  const listeners = /* @__PURE__ */ new Set();
  const getSnapshot = () => revision;
  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  function update(changes) {
    revision = { ...revision, ...changes };
    for (const listener of listeners) listener();
  }
  const errorText = (error) => error?.message || String(error);
  const notice = (message) => update({ notice: message });
  const syncStatus = (message) => update({ syncStatus: message });
  function result(response) {
    if (response.error) throw response.error;
    return response.data;
  }
  function stopPolling() {
    if (poll) clearInterval(poll);
    poll = null;
  }
  function download(name, object) {
    const url = URL.createObjectURL(new Blob([JSON.stringify(object, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  const redirect = () => location.origin + location.pathname;
  const recoveryRedirect = () => redirect() + "?recovery=1";
  function clearRecoveryUrl() {
    const url = new URL(location.href);
    url.searchParams.delete("recovery");
    url.searchParams.delete("code");
    url.searchParams.delete("error");
    url.searchParams.delete("error_code");
    url.searchParams.delete("error_description");
    url.hash = "";
    history.replaceState(null, "", url.pathname + url.search);
  }
  function setMode(mode) {
    if (revision.authBusy || revision.mode === "recovery") return;
    update({ mode, authNotice: "" });
  }
  async function resetPassword(email) {
    if (!db || revision.authBusy) return;
    update({ authBusy: true, authNotice: "" });
    try {
      result(await db.auth.resetPasswordForEmail(email.trim(), { redirectTo: recoveryRedirect() }));
      update({ authNotice: "If your account exists, a recovery link has been requested. Check your inbox and spam folder. Open the newest link to choose a new password." });
    } catch (error) {
      update({ authNotice: error?.status === 429 ? "Too many requests. Please wait before requesting another link." : "Could not send the recovery email. " + errorText(error) });
    } finally {
      update({ authBusy: false });
    }
  }
  async function leaveRecovery(mode = "signin") {
    if (revision.authBusy) return;
    update({ authBusy: true });
    try {
      if (recoveryUser) result(await db.auth.signOut({ scope: "local" }));
      recoveryUser = null;
      clearRecoveryUrl();
      dropSession();
      update({ mode, recoveryReady: false });
    } catch (error) {
      update({ authNotice: errorText(error) });
    } finally {
      update({ authBusy: false });
    }
  }
  async function authenticate({ email = "", password, displayName = "" }) {
    if (!db || revision.authBusy) return false;
    update({ authBusy: true, authNotice: "" });
    try {
      if (revision.mode === "recovery") {
        if (!revision.recoveryReady || !recoveryUser) throw Error("Request a new password reset link first.");
        const current = result(await db.auth.getUser()).user;
        if (current?.id !== recoveryUser) throw Error("Your recovery session changed. Request a new link.");
        if (password.length < 8) throw Error("Use at least 8 characters.");
        result(await db.auth.updateUser({ password }));
        result(await db.auth.signOut({ scope: "local" }));
        recoveryUser = null;
        clearRecoveryUrl();
        dropSession("Password updated. Sign in with your new password.");
        return true;
      }
      const response = revision.mode === "signup" ? await db.auth.signUp({ email: email.trim(), password, options: { data: { display_name: displayName.trim() }, emailRedirectTo: redirect() } }) : await db.auth.signInWithPassword({ email: email.trim(), password });
      const data = result(response);
      if (!data.session) {
        update({ mode: "signin", authNotice: "Confirm your email, then sign in. The admin will approve your account." });
      } else await bootstrap();
      return true;
    } catch (error) {
      update({ authNotice: errorText(error) });
      return false;
    } finally {
      update({ authBusy: false });
    }
  }
  async function register() {
    let row = result(await db.from("astari_members").select("user_id,display_name,status").eq("user_id", user.id).maybeSingle());
    if (!row) {
      const display = String(user.user_metadata?.display_name || user.email?.split("@")[0] || "User").trim().slice(0, 80) || "User";
      const response = await db.from("astari_members").insert({ user_id: user.id, display_name: display }).select("user_id,display_name,status").single();
      row = response.error?.code === "23505" ? result(await db.from("astari_members").select("user_id,display_name,status").eq("user_id", user.id).single()) : result(response);
    }
    return row;
  }
  function dropSession(authNotice = "") {
    clearTimeout(timer);
    stopPolling();
    workspace = null;
    user = null;
    member = null;
    admin = false;
    accepted = [];
    board = emptyBoard();
    update({
      view: "access",
      session: false,
      admin: false,
      userDisplay: "",
      mode: "signin",
      recoveryReady: false,
      authNotice,
      notice: "",
      syncStatus: "",
      missionStatus: "Connecting missions\u2026",
      missionError: false,
      workspace: null,
      frameSrc: "about:blank",
      frameReady: false,
      reloadAvailable: false,
      members: [],
      saves: [],
      acceptances: [],
      board: emptyBoard()
    });
  }
  async function bootstrap() {
    if (!db || booting || revision.mode === "recovery") return;
    booting = true;
    try {
      const session = result(await db.auth.getSession()).session;
      if (revision.mode === "recovery") return;
      if (!session) {
        if (user) dropSession();
        else update({ view: "access", session: false });
        return;
      }
      const actual = result(await db.auth.getUser()).user;
      if (revision.mode === "recovery") return;
      if (!actual) throw Error("Your login expired. Sign in again.");
      if (user?.id === actual.id && workspace && member?.status === "active" && revision.view !== "waiting") return;
      if (user && user.id !== actual.id) dropSession();
      user = actual;
      update({ session: true, currentUserId: user.id, userDisplay: user.email || "Signed in" });
      member = await register();
      admin = Boolean(result(await db.rpc("astari_is_admin")));
      update({ admin, userDisplay: member.display_name + (admin ? " \xB7 Admin" : " \xB7 User") });
      if (member.status !== "active" && !admin) {
        stopPolling();
        update({
          view: "waiting",
          waitingTitle: member.status === "suspended" ? "Account access suspended" : "Awaiting admin approval",
          waitingText: member.status === "suspended" ? "Ask the admin to restore your access." : "The admin must activate your account before you can open character sheets and missions.",
          syncStatus: ""
        });
        return;
      }
      if (!await refreshBoard(false)) return;
      await loadWorkspace(user.id, member.display_name);
      stopPolling();
      poll = setInterval(() => {
        if (typeof document !== "undefined" && document.hidden) return;
        refreshBoard(true).catch(() => {
        });
      }, 3e4);
    } catch (error) {
      update({ view: "waiting", waitingTitle: "Account setup or connection required", waitingText: errorText(error), syncStatus: "Disconnected" });
    } finally {
      booting = false;
    }
  }
  function refreshBoard(updateFrame = true) {
    if (boardRequest) return boardRequest;
    boardRequest = readBoard(updateFrame).then((loaded) => {
      if (loaded) {
        if (revision.missionError) notice("Mission connection restored.");
        update({ missionStatus: "Missions connected", missionError: false });
      }
      return loaded;
    }).catch((error) => {
      const firstFailure = !revision.missionError;
      update({ missionStatus: "Missions offline \xB7 showing last loaded board", missionError: true });
      if (firstFailure) notice("Mission refresh failed. Showing the last loaded board; retry from Workspace \u2192 Refresh contracts.");
      throw error;
    }).finally(() => {
      boardRequest = null;
    });
    return boardRequest;
  }
  async function readBoard(updateFrame = true) {
    if (!user) return false;
    if (!result(await db.rpc("astari_is_active"))) {
      member = result(await db.from("astari_members").select("user_id,display_name,status").eq("user_id", user.id).single());
      stopPolling();
      update({ view: "waiting", waitingTitle: "Account access suspended", waitingText: "Ask the admin to restore your access.", frameReady: false, frameSrc: "about:blank", syncStatus: "Access suspended" });
      return false;
    }
    const row = result(await db.from("astari_contract_board").select("revision,payload").eq("id", 1).single()), previous = board.revision;
    board = { ...row.payload, revision: Number(row.revision) };
    accepted = result(await db.from("astari_contract_acceptances").select("mission_id").eq("user_id", user.id)).map((v) => v.mission_id);
    update({ board: structuredClone(board) });
    if (updateFrame && revision.frameReady && frame?.contentWindow) frame.contentWindow.dispatchEvent(new Event("astari-cloud-refresh"));
    if (updateFrame && previous !== board.revision) notice("Mission board updated.");
    return true;
  }
  window.AstariOnline = {
    get isAdmin() {
      return admin;
    },
    get canPublish() {
      return Boolean(admin && workspace?.id === user?.id);
    },
    get board() {
      return structuredClone(board);
    },
    get accepted() {
      return [...accepted];
    },
    get profileStorage() {
      const target = workspace;
      return {
        getItem() {
          return workspace === target ? target?.text ?? null : null;
        },
        setItem(_key, value) {
          if (!target || workspace !== target) throw Error("This account workspace is closed.");
          const next = String(value);
          if (next === target.text) return;
          target.text = next;
          target.dirty = true;
          syncStatus("Unsaved changes");
          queueFlush();
        }
      };
    },
    async publishBoard(next, expected) {
      if (!this.canPublish) throw Error("Admin publishing is unavailable in this workspace.");
      if (board.revision !== expected) throw Error("Mission board changed. Refresh and try again.");
      const nextRevision = expected + 1, payload = { ...next, revision: nextRevision };
      const archive = next.archive ?? board.archive;
      if (archive) {
        if (!Array.isArray(archive.entries) || archive.entries.length > 500) throw Error("Invalid public archive.");
        const entries = archive.entries.filter((e) => e && ["Public", "Unlocked"].includes(e.visibility));
        const used = new Set(entries.map((e) => e.groupId));
        const categories = Array.isArray(archive.categories) ? archive.categories.slice(0, 50) : [];
        for (let i = 0; i < categories.length; i++) for (const category of categories) if (used.has(category.id)) used.add(category.parent);
        payload.archive = { version: 1, entries, categories: categories.filter((c) => used.has(c.id)) };
      }
      const data = result(await db.from("astari_contract_board").update({ revision: nextRevision, payload, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", 1).eq("revision", expected).select("revision,payload"));
      if (data.length !== 1) throw Error("Mission board changed. Refresh before publishing.");
      board = { ...data[0].payload, revision: Number(data[0].revision) };
      update({ board: structuredClone(board) });
      return structuredClone(board);
    },
    async setAcceptance(missionId, on) {
      if (!user || !workspace) throw Error("Sign in first.");
      if (on) {
        const response = await db.from("astari_contract_acceptances").insert({ user_id: user.id, mission_id: missionId });
        if (response.error?.code !== "23505") result(response);
      } else result(await db.from("astari_contract_acceptances").delete().eq("user_id", user.id).eq("mission_id", missionId));
      accepted = on ? [.../* @__PURE__ */ new Set([...accepted, missionId])] : accepted.filter((id) => id !== missionId);
    }
  };
  function queueFlush() {
    clearTimeout(timer);
    if (workspace?.blocked) return;
    timer = setTimeout(() => flush(), 500);
  }
  async function flush() {
    const target = workspace;
    if (!target) return true;
    if (target.inFlight) return target.inFlight;
    if (!target.dirty) return true;
    if (target.blocked) {
      syncStatus("Save conflict \xB7 download or reload");
      return false;
    }
    target.inFlight = (async () => {
      try {
        while (target.dirty) {
          const captured = target.text, payload = JSON.parse(captured), nextRevision = target.revision + 1;
          if (payload.version !== 1 || !Array.isArray(payload.characters)) throw Error("The character save is invalid.");
          syncStatus("Saving\u2026");
          let response;
          if (target.exists) response = await db.from("astari_player_saves").update({ revision: nextRevision, payload, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("user_id", target.id).eq("revision", target.revision).select("revision");
          else response = await db.from("astari_player_saves").insert({ user_id: target.id, revision: nextRevision, payload }).select("revision");
          if (response.error?.code === "23505") {
            target.blocked = true;
            throw Error("Another session created a save. Download your local draft or reload the cloud copy.");
          }
          const rows = result(response);
          if (rows.length !== 1) {
            target.blocked = true;
            throw Error("The cloud save changed or access was revoked. Download your draft or reload.");
          }
          target.exists = true;
          target.revision = Number(rows[0].revision);
          target.dirty = target.text !== captured;
        }
        if (workspace === target) update({ syncStatus: "Saved to cloud", reloadAvailable: false });
        return true;
      } catch (error) {
        if (workspace === target) update({ syncStatus: target.blocked ? "Save conflict" : "Save failed \xB7 retry", reloadAvailable: true, notice: errorText(error) });
        return false;
      }
    })();
    try {
      return await target.inFlight;
    } finally {
      target.inFlight = null;
    }
  }
  async function loadWorkspace(id, display) {
    if (!user) throw Error("Sign in first.");
    if (id !== user.id && !admin) throw Error("Administrator access required.");
    if (workspace && workspace.id !== id && !await flush()) throw Error("Save or download your draft before switching users.");
    const row = result(await db.from("astari_player_saves").select("revision,payload").eq("user_id", id).maybeSingle());
    clearTimeout(timer);
    workspace = { id, display, text: JSON.stringify(row?.payload || emptySave()), revision: Number(row?.revision || 0), exists: !!row, dirty: false, blocked: false, inFlight: null };
    const route = "game.html?workspace=" + crypto.randomUUID() + "#rulebook";
    update({ view: "workspace", workspace: { id, display, isOwn: id === user.id }, frameReady: false, frameSrc: route, reloadAvailable: false, syncStatus: "Cloud save loaded" });
  }
  function attachFrame(node) {
    frame = node;
  }
  function frameLoaded() {
    if (!frame || !workspace || revision.frameSrc === "about:blank") return;
    try {
      if (frame.contentWindow.location.href === new URL(revision.frameSrc, location.href).href) update({ frameReady: true });
    } catch {
    }
  }
  function openOwn() {
    return loadWorkspace(user.id, member.display_name);
  }
  async function reloadSave() {
    if (!workspace) return;
    if (workspace.dirty && !confirm("Discard your unsaved changes and reload the cloud copy? Download the draft first if needed.")) return;
    await loadWorkspace(workspace.id, workspace.display);
  }
  function exportDraft() {
    if (workspace) download("Astari-Gemini-" + workspace.display + "-save.json", JSON.parse(workspace.text));
  }
  async function importSave(file) {
    if (!file || !workspace) return;
    const target = workspace;
    const data = JSON.parse(await file.text());
    if (data.version !== 1 || !Array.isArray(data.characters) || data.characters.some((c) => !c || typeof c !== "object" || typeof c.name !== "string")) throw Error("Choose a valid Astari Gemini character export.");
    if (!confirm("Replace the characters in " + target.display + "\u2019s workspace with this imported export?")) return;
    if (workspace !== target || !await flush()) throw Error("Resolve the current save before importing.");
    target.text = JSON.stringify({ version: 1, characters: data.characters, selectedId: data.selectedId || data.characters[0]?.id || "" });
    target.dirty = true;
    if (!await flush()) return;
    await loadWorkspace(target.id, target.display);
    notice("Offline characters imported into the account.");
  }
  async function signOut() {
    if (workspace && !await flush()) {
      if (!confirm("The latest changes have not saved. Sign out and discard the unsaved draft? You can download it first.")) return;
    }
    const response = await db.auth.signOut();
    if (response.error) throw response.error;
    dropSession();
  }
  async function openAdmin() {
    if (!admin) return;
    if (!await flush()) {
      notice("Resolve the unsaved character changes first.");
      return;
    }
    update({ view: "admin" });
    await renderAdmin();
  }
  async function renderAdmin() {
    if (!admin) return;
    update({ adminLoading: true });
    try {
      const [members, saves, acceptances] = await Promise.all([
        db.rpc("astari_admin_accounts"),
        db.from("astari_player_saves").select("user_id,revision,updated_at"),
        db.from("astari_contract_acceptances").select("user_id,mission_id,accepted_at").order("accepted_at", { ascending: false })
      ]).then((responses) => responses.map(result));
      update({ members, saves, acceptances, currentUserId: user.id });
    } finally {
      update({ adminLoading: false });
    }
  }
  async function changeMemberStatus(item, status) {
    if (!admin || item.user_id === user.id) throw Error("This account cannot be changed here.");
    const rows = result(await db.from("astari_members").update({ status }).eq("user_id", item.user_id).select("user_id"));
    if (rows.length !== 1) throw Error("Access update was denied.");
    await renderAdmin();
    notice("Updated access for " + item.display_name + ".");
  }
  async function manageAccount(item, changes) {
    if (!admin || !user) throw Error("Administrator access required.");
    if (changes.action === "delete" && (item.user_id === user.id || item.is_admin)) throw Error("Administrator accounts cannot be deleted here.");
    if (changes.action === "delete" && workspace?.id === item.user_id) {
      if (!await flush()) throw Error("Save or download this account's unsaved character changes before deleting it.");
    }
    const response = await db.functions.invoke("admin-accounts", { body: { ...changes, userId: item.user_id } });
    if (response.error) {
      let message2 = response.error.message || "Account update failed.";
      try {
        message2 = (await response.error.context?.json())?.error || message2;
      } catch {
      }
      throw Error(message2);
    }
    if (!response.data?.ok) throw Error(response.data?.error || "Account update failed.");
    let workspaceWarning = "";
    if (changes.action === "delete" && workspace?.id === item.user_id) {
      clearTimeout(timer);
      workspace = null;
      update({ workspace: null, frameSrc: "about:blank", frameReady: false });
      try {
        await loadWorkspace(user.id, member.display_name);
      } catch {
        workspaceWarning = " Your own character workspace could not reload. Refresh before returning to the game.";
      }
      update({ view: "admin" });
    }
    if (changes.action === "details" && item.user_id === user.id) {
      member.display_name = changes.displayName.trim();
      update({ userDisplay: member.display_name + " \xB7 Admin" });
    }
    if (changes.action === "details" && workspace?.id === item.user_id) {
      workspace.display = changes.displayName.trim();
      update({ workspace: { id: workspace.id, display: workspace.display, isOwn: workspace.id === user.id } });
    }
    const message = (response.data.warning || response.data.message || "Account updated.") + workspaceWarning;
    try {
      await renderAdmin();
    } catch {
      return message + " Refresh the account list to see the latest details.";
    }
    return message;
  }
  function exportAccount(item) {
    if (!admin) throw Error("Administrator access required.");
    download("Astari-Gemini-account-" + item.user_id + ".json", { exportedAt: (/* @__PURE__ */ new Date()).toISOString(), account: item });
  }
  function closeAdmin() {
    update({ view: "workspace" });
  }
  function init() {
    if (initialized) return;
    initialized = true;
    if (!config?.url || !config?.publishableKey || !window.supabase) {
      update({ authNotice: "The Supabase client or public configuration could not load." });
      return;
    }
    const url = new URL(location.href), fragment = new URLSearchParams(url.hash.slice(1));
    const recoveryLink = url.searchParams.get("recovery") === "1" || fragment.get("type") === "recovery";
    const recoveryToken = fragment.get("type") === "recovery" ? fragment.get("access_token") : null;
    const recoveryFailure = fragment.get("error_code") || url.searchParams.get("error_code") || fragment.get("error") || url.searchParams.get("error");
    if (recoveryLink) update({ mode: "recovery", authNotice: "Checking your recovery link...", recoveryReady: false });
    db = window.supabase.createClient(config.url, config.publishableKey);
    update({ connected: true });
    function enableRecovery(session) {
      if (!session?.user?.id) return;
      recoveryUser = session.user.id;
      clearTimeout(timer);
      stopPolling();
      update({ mode: "recovery", view: "access", session: false, recoveryReady: true, authNotice: "" });
    }
    db.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        enableRecovery(session);
        return;
      }
      setTimeout(() => {
        if (event === "SIGNED_IN" && !user && revision.mode !== "recovery") bootstrap();
        else if (event === "SIGNED_OUT" && revision.mode === "recovery" && recoveryUser && !revision.authBusy) {
          recoveryUser = null;
          update({ recoveryReady: false, authNotice: "Your recovery session ended. Request another link." });
        } else if (event === "SIGNED_OUT" && user) dropSession(workspace?.dirty ? "Session ended before changes could save. Sign in again." : "Session ended. Sign in again.");
      }, 0);
    });
    window.addEventListener("beforeunload", (event) => {
      if (workspace?.dirty) {
        event.preventDefault();
        event.returnValue = "";
      }
    });
    if (recoveryFailure) {
      clearRecoveryUrl();
      update({ mode: "reset", view: "access", recoveryReady: false, authNotice: "This reset link has expired, was already used, or is invalid. Request a new email from this page and open only the newest link." });
    } else if (recoveryLink) {
      db.auth.getSession().then((response) => {
        if (revision.mode !== "recovery" || revision.recoveryReady) return;
        const session = response.data?.session;
        if (!response.error && recoveryToken && session?.access_token === recoveryToken) enableRecovery(session);
        else update({ authNotice: "This recovery link could not be verified. It may have expired or already been used. Request a new link." });
      }).catch(() => {
        if (revision.mode === "recovery" && !revision.recoveryReady) update({ authNotice: "Could not verify the recovery link. Request a new link." });
      });
    } else bootstrap();
  }
  function run2(action) {
    return Promise.resolve().then(action).catch((error) => notice(errorText(error)));
  }
  return {
    getSnapshot,
    subscribe,
    init,
    setMode,
    authenticate,
    resetPassword,
    leaveRecovery,
    bootstrap,
    flush,
    signOut,
    openAdmin,
    closeAdmin,
    renderAdmin,
    changeMemberStatus,
    manageAccount,
    exportAccount,
    loadWorkspace,
    openOwn,
    reloadSave,
    exportDraft,
    importSave,
    attachFrame,
    frameLoaded,
    refreshContracts: async () => {
      try {
        if (await refreshBoard(true)) notice("Contracts refreshed.");
      } catch {
        notice("Mission refresh failed. Check your connection and retry from Workspace \u2192 Refresh contracts. Your last loaded board is still available.");
      }
    },
    notice,
    run: run2
  };
}

// source/portal.tsx
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var controller = createPortalController();
var { useEffect: useEffect2, useState: useState2, useSyncExternalStore } = React;
function subscribeWithMotion(listener) {
  let key = controller.getSnapshot().view + ":" + controller.getSnapshot().mode, queued = false;
  return controller.subscribe(() => {
    if (queued) return;
    const state = controller.getSnapshot(), next = state.view + ":" + state.mode;
    if (next === key) {
      listener();
      return;
    }
    queued = true;
    transitionView(() => {
      queued = false;
      const latest = controller.getSnapshot();
      key = latest.view + ":" + latest.mode;
      (0, import_react_dom.flushSync)(listener);
    });
  });
}
var usePortal = () => useSyncExternalStore(
  subscribeWithMotion,
  controller.getSnapshot
);
var run = (action) => controller.run(action);
function Brand() {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { className: "brand", href: "./", "aria-label": "Astari Gemini home", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: "logo.svg", alt: "" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "Astari Gemini" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: "Osiris campaign portal" })
    ] })
  ] });
}
function WorkspaceActions({ state }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "workspace-menu-content", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { id: "workspace-owner", children: state.workspace?.isOwn !== false ? "Your character workspace" : "Editing " + state.workspace.display + "\u2019s character workspace" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { id: "workspace-info", children: state.workspace?.isOwn !== false ? "Changes are saved to your account." : "Admin edits are saved to this user\u2019s account." }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "small",
        {
          id: "mission-status",
          role: "status",
          "data-error": state.missionError,
          children: state.missionStatus
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "workspace-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          id: "my-workspace",
          hidden: state.workspace?.isOwn !== false,
          onClick: () => run(controller.openOwn),
          children: "My characters"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          id: "refresh-contracts",
          onClick: () => run(controller.refreshContracts),
          children: "Refresh contracts"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { id: "export-draft", onClick: controller.exportDraft, children: "Download save" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          id: "reload-save",
          hidden: !state.reloadAvailable,
          onClick: () => run(controller.reloadSave),
          children: "Reload cloud save"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "upload-control", children: [
        "Import offline save",
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "input",
          {
            id: "import-save",
            type: "file",
            accept: ".json,application/json",
            onChange: (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) run(() => controller.importSave(file));
            }
          }
        )
      ] })
    ] })
  ] });
}
function Header({ state }) {
  const name = state.userDisplay.split(" \xB7 ")[0] || "Account";
  const initials = name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "portal-header", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "portal-identity", hidden: state.view === "workspace", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Brand, {}) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SessionControls, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "session-context", hidden: state.view !== "workspace", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "session-orbit", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "OSIRIS" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "context-divider" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Campaign workspace" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "div",
      {
        className: "user-actions",
        id: "signed-controls",
        hidden: !state.session,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "span",
            {
              id: "sync-status",
              role: "status",
              "aria-busy": /saving|loading|syncing/i.test(state.syncStatus),
              children: state.syncStatus
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "span",
            {
              className: "connection-warning",
              role: "status",
              hidden: !state.missionError,
              children: "Missions offline"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "button",
            {
              id: "sync-now",
              className: "quiet-action",
              onClick: () => run(controller.flush),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Icon, { name: "save", size: 15 }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Save now" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "details",
            {
              className: "header-menu workspace-tools",
              hidden: state.view !== "workspace",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("summary", { "aria-label": "Workspace tools", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Icon, { name: "settings", size: 16 }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Workspace" }),
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Icon, { name: "chevron", size: 13 })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(WorkspaceActions, { state })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("details", { className: "header-menu account-menu", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("summary", { "aria-label": "Account menu", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "account-avatar", children: initials }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "account-label", children: name }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Icon, { name: "chevron", size: 13 })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "account-menu-content", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { id: "current-user", children: state.userDisplay }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                ProfileEditor,
                {
                  userId: state.currentUserId || name,
                  initials
                },
                state.currentUserId || name
              ),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                "button",
                {
                  id: "open-admin",
                  hidden: !state.admin,
                  onClick: () => run(controller.openAdmin),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Icon, { name: "settings" }),
                    "Admin"
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { id: "sign-out", onClick: () => run(controller.signOut), children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Icon, { name: "logout" }),
                "Sign out"
              ] })
            ] })
          ] })
        ]
      }
    )
  ] });
}
function Access({ state }) {
  const [email, setEmail] = useState2(""), [password, setPassword] = useState2(""), [displayName, setDisplayName] = useState2("");
  const [showPassword, setShowPassword] = useState2(false), [confirm2, setConfirm] = useState2(""), [validation, setValidation] = useState2("");
  const signup = state.mode === "signup", recovery = state.mode === "recovery", reset = state.mode === "reset";
  useEffect2(() => {
    setPassword("");
    setConfirm("");
    setValidation("");
    setShowPassword(false);
  }, [state.mode]);
  async function submit(event) {
    event.preventDefault();
    if (reset) {
      await controller.resetPassword(email);
      return;
    }
    if (recovery && password !== confirm2) {
      setValidation("The passwords do not match.");
      return;
    }
    setValidation("");
    if (await controller.authenticate({ email, password, displayName })) {
      setPassword("");
      setDisplayName("");
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "access", id: "access", hidden: state.view !== "access", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "access-copy", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "img",
        {
          className: "access-emblem",
          src: "logo.svg",
          alt: "Astari Gemini emblem"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "eyebrow", children: "ASTARI GEMINI \xB7 OSIRIS" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { children: "Enter the campaign." }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: "Access your character sheets, inventory, wallet and mission contracts from your own account." }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "access-features", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Character workspace" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Mission board" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Cloud saves" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "auth-panel", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: "auth-heading", children: recovery ? "Choose a new password" : reset ? "Reset your password" : signup ? "Create account" : "Sign in" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "auth-copy", children: recovery ? "Enter and confirm a new password of at least 8 characters." : reset ? "Enter your registered email. We will send a secure password reset link." : signup ? "Create an account to request access." : "Sign in with your registered account." }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("form", { id: "auth-form", onSubmit: submit, "aria-busy": state.authBusy, children: [
        signup && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { id: "name-label", children: [
          "Display name",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              name: "displayName",
              value: displayName,
              onChange: (e) => setDisplayName(e.target.value),
              maxLength: 80,
              required: true,
              autoComplete: "nickname"
            }
          )
        ] }),
        !recovery && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
          "Email",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              id: "auth-email",
              name: "email",
              type: "email",
              required: true,
              value: email,
              onChange: (e) => setEmail(e.target.value),
              autoComplete: "email"
            }
          )
        ] }),
        !reset && (!recovery || state.recoveryReady) && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
          recovery ? "New password" : "Password",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "password-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "input",
              {
                name: "password",
                type: showPassword ? "text" : "password",
                minLength: 8,
                required: true,
                autoComplete: signup || recovery ? "new-password" : "current-password",
                value: password,
                onChange: (e) => setPassword(e.target.value)
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                type: "button",
                className: "password-toggle",
                "aria-label": showPassword ? "Hide password" : "Show password",
                onClick: () => setShowPassword((v) => !v),
                children: showPassword ? "Hide" : "Show"
              }
            )
          ] })
        ] }),
        recovery && state.recoveryReady && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
          "Confirm new password",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              name: "confirmPassword",
              type: showPassword ? "text" : "password",
              minLength: 8,
              required: true,
              autoComplete: "new-password",
              value: confirm2,
              onChange: (e) => {
                setConfirm(e.target.value);
                setValidation("");
              }
            }
          )
        ] }),
        validation && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "notice", role: "alert", children: validation }),
        (!recovery || state.recoveryReady) && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "button",
          {
            className: "primary",
            id: "auth-submit",
            type: "submit",
            disabled: state.authBusy || !state.connected,
            children: [
              state.authBusy && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "busy-spinner", "aria-hidden": "true" }),
              state.authBusy ? "Please wait..." : recovery ? "Update password" : reset ? "Send recovery email" : signup ? "Create account" : "Sign in"
            ]
          }
        )
      ] }),
      recovery ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "auth-links", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "text-button",
            disabled: state.authBusy,
            onClick: () => run(() => controller.leaveRecovery("reset")),
            children: "Request another link"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "text-button",
            disabled: state.authBusy,
            onClick: () => run(() => controller.leaveRecovery()),
            children: "Back to sign in"
          }
        )
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "auth-links", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            className: "text-button",
            id: "auth-mode",
            type: "button",
            disabled: state.authBusy,
            onClick: () => controller.setMode(signup || reset ? "signin" : "signup"),
            children: signup || reset ? "Back to sign in" : "Create an account"
          }
        ),
        !reset && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            className: "text-button",
            id: "reset-password",
            type: "button",
            disabled: state.authBusy,
            onClick: () => controller.setMode("reset"),
            children: "Reset password"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "notice", id: "auth-notice", role: "status", children: state.authNotice })
    ] })
  ] });
}
function Waiting({ state }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "section",
    {
      className: "waiting panel",
      id: "waiting",
      hidden: state.view !== "waiting",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "eyebrow", children: "ACCOUNT ACCESS" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: "waiting-title", children: state.waitingTitle }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { id: "waiting-text", children: state.waitingText }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { id: "check-access", onClick: () => run(controller.bootstrap), children: "Check status" }),
        state.workspace && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { onClick: controller.exportDraft, children: "Download save" })
      ]
    }
  );
}
function Workspace({ state }) {
  const [immersive, setImmersive] = useState2(false);
  useEffect2(() => {
    const listener = (event) => {
      const frame = document.getElementById("game");
      if (event.origin !== location.origin || event.source !== frame?.contentWindow || event.data?.kind !== "astari-view-change")
        return;
      const next = event.data.view === "atlas";
      if (document.getElementById("workspace")?.classList.contains("is-atlas") !== next)
        transitionView(() => (0, import_react_dom.flushSync)(() => setImmersive(next)));
    };
    window.addEventListener("message", listener);
    return () => window.removeEventListener("message", listener);
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "section",
    {
      className: "workspace" + (immersive ? " is-atlas" : ""),
      id: "workspace",
      hidden: state.view !== "workspace",
      children: [
        !state.frameReady && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "workspace-loading", role: "status", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "uplink-orbit", "aria-hidden": "true", children: "\u2726" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "uplink-track", "aria-hidden": "true" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: "CONNECTING TO YOUR CAMPAIGN" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: "Loading character workspace\u2026" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "iframe",
          {
            id: "game",
            ref: controller.attachFrame,
            title: "Astari Gemini game interface",
            src: state.frameSrc,
            onLoad: controller.frameLoaded,
            hidden: !state.frameReady
          }
        )
      ]
    }
  );
}
function MemberRow({
  member,
  save,
  currentUserId,
  onManage
}) {
  const dateLabel = (value) => value ? new Date(value).toLocaleString() : "Not yet";
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "member-row", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: member.display_name }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: member.user_id === currentUserId ? "Your admin account" : member.status }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { className: "member-email", children: member.email || "Email unavailable" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("details", { className: "member-details", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("summary", { children: "Account details" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("dl", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "Account ID" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: member.user_id }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "Created" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: dateLabel(member.created_at) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "Last sign-in" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: dateLabel(member.last_sign_in_at) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "Email confirmed" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: dateLabel(member.email_confirmed_at) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "Role" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: member.is_admin ? "Administrator" : "User" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "Sign-in method" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: member.sign_in_provider || "Email" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "Characters" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: member.character_count ?? 0 }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: "Accepted missions" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: member.accepted_missions ?? 0 })
        ] }),
        member.has_membership === false && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: "Campaign membership is created on the first sign-in." }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: "Passwords are private. Manage account lets an admin set a replacement." })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
      save ? "Saved revision " + save.revision : "No character save",
      save && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: new Date(save.updated_at).toLocaleString() })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "select",
      {
        "aria-label": "Access for " + member.display_name,
        value: member.status,
        disabled: member.user_id === currentUserId || member.has_membership === false,
        onChange: (e) => {
          const status = e.target.value;
          run(() => controller.changeMemberStatus(member, status));
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "pending", children: "Pending" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "active", children: "Active" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "suspended", children: "Suspended" })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "member-actions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          disabled: member.has_membership === false,
          onClick: () => run(
            () => controller.loadWorkspace(member.user_id, member.display_name)
          ),
          children: "Open characters"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { onClick: () => onManage(member), children: "Manage account" })
    ] })
  ] });
}
function AccountManager({
  member,
  currentUserId,
  onClose
}) {
  const dialog = React.useRef(null);
  const [displayName, setDisplayName] = useState2(member.display_name);
  const [email, setEmail] = useState2(member.email || "");
  const [password, setPassword] = useState2("");
  const [confirmation, setConfirmation] = useState2("");
  const [confirmPassword, setConfirmPassword] = useState2("");
  const [busy, setBusy] = useState2(false);
  const [message, setMessage] = useState2("");
  const [failed, setFailed] = useState2(false);
  const [deleting, setDeleting] = useState2(false);
  const canDelete = member.user_id !== currentUserId && !member.is_admin;
  const canEdit = !member.is_admin || member.user_id === currentUserId;
  useEffect2(() => {
    dialog.current?.showModal();
  }, []);
  async function submit(action) {
    if (busy) return;
    if (action === "password" && password !== confirmPassword) {
      setFailed(true);
      setMessage("The new passwords do not match.");
      return;
    }
    setBusy(true);
    setFailed(false);
    setMessage("");
    try {
      const changes = action === "details" ? { action, displayName, email } : action === "password" ? { action, password } : { action, confirmation };
      const message2 = await controller.manageAccount(member, changes);
      setPassword("");
      setConfirmPassword("");
      if (action === "delete") {
        controller.notice(message2);
        onClose();
      } else setMessage(message2);
    } catch (error) {
      setFailed(true);
      setMessage(
        error instanceof Error ? error.message : "Account update failed."
      );
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "dialog",
    {
      className: "account-manager",
      ref: dialog,
      "aria-labelledby": "account-manager-title",
      onCancel: (event) => {
        event.preventDefault();
        if (!busy) onClose();
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "panel-heading", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "eyebrow", children: "ACCOUNT MANAGEMENT" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { id: "account-manager-title", children: member.display_name })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", disabled: busy, onClick: onClose, children: "Close" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "account-manager-id", children: member.user_id }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "form",
          {
            onSubmit: (event) => {
              event.preventDefault();
              void submit("details");
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("fieldset", { disabled: busy || !canEdit, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("legend", { children: "Account details" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
                "Display name",
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    required: true,
                    maxLength: 80,
                    value: displayName,
                    onChange: (e) => setDisplayName(e.target.value),
                    autoComplete: "off"
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
                "Email",
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    type: "email",
                    required: true,
                    maxLength: 254,
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    autoComplete: "off"
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: "Email changes update the sign-in address immediately." }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "primary", type: "submit", children: "Save account details" })
            ] })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            disabled: busy,
            onClick: () => controller.exportAccount(member),
            children: "Download account details"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "form",
          {
            onSubmit: (event) => {
              event.preventDefault();
              void submit("password");
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("fieldset", { disabled: busy || !canEdit, children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("legend", { children: "Set a new password" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: "Existing passwords cannot be viewed. This sets a replacement directly, without sending an email." }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
                "New password",
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    type: "password",
                    required: true,
                    minLength: 8,
                    maxLength: 128,
                    value: password,
                    autoComplete: "new-password",
                    onChange: (e) => setPassword(e.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
                "Confirm new password",
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "input",
                  {
                    type: "password",
                    required: true,
                    minLength: 8,
                    maxLength: 128,
                    value: confirmPassword,
                    autoComplete: "new-password",
                    onChange: (e) => setConfirmPassword(e.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "submit", children: "Update password" })
            ] })
          }
        ),
        canDelete ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "account-delete-zone", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "danger-action",
              disabled: busy,
              onClick: () => {
                setDeleting((v) => !v);
                setConfirmation("");
              },
              children: "Delete account"
            }
          ),
          deleting && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "form",
            {
              onSubmit: (event) => {
                event.preventDefault();
                void submit("delete");
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: "This permanently deletes this account, all its character saves, and its mission acceptances. Download any needed character save from Open characters first." }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
                  "Type ",
                  member.email || member.user_id,
                  " to confirm",
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                    "input",
                    {
                      required: true,
                      value: confirmation,
                      autoComplete: "off",
                      onChange: (e) => setConfirmation(e.target.value),
                      disabled: busy
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "button",
                  {
                    className: "danger-action",
                    type: "submit",
                    disabled: busy || confirmation !== (member.email || member.user_id),
                    children: "Permanently delete account"
                  }
                )
              ]
            }
          )
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: "Administrator accounts are protected from deletion." }),
        !canEdit && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: "Other administrator accounts cannot be edited here." }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "p",
          {
            className: "notice",
            role: failed ? "alert" : "status",
            "aria-live": "polite",
            children: busy ? "Saving account changes\u2026" : message
          }
        )
      ]
    }
  );
}
function AdminPanel({ state }) {
  const [managing, setManaging] = useState2(null);
  useEffect2(() => {
    if (state.view !== "admin") setManaging(null);
  }, [state.view]);
  const [search, setSearch] = useState2(""), [filter, setFilter] = useState2("all");
  const counts = [
    ["Registered accounts", state.members.length],
    ["Active users", state.members.filter((m) => m.status === "active").length],
    [
      "Pending approvals",
      state.members.filter((m) => m.status === "pending").length
    ]
  ];
  const visible = state.members.filter(
    (m) => (filter === "all" || m.status === filter) && `${m.display_name} ${m.email || ""}`.toLowerCase().includes(search.toLowerCase().trim())
  );
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "section",
    {
      id: "admin-panel",
      className: "admin-panel",
      hidden: state.view !== "admin",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "admin-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "eyebrow", children: "ADMINISTRATION" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { children: "User management" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { id: "close-admin", onClick: controller.closeAdmin, children: "Return to game" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "admin-summary", id: "admin-summary", children: counts.map(([label, count]) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "metric", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: count }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: label })
        ] }, label)) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "panel", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "panel-heading", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { children: "User accounts" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                id: "refresh-admin",
                disabled: state.adminLoading,
                onClick: () => run(controller.renderAdmin),
                children: state.adminLoading ? "Refreshing\u2026" : "Refresh"
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "admin-filters", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
              "Find user",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "input",
                {
                  type: "search",
                  value: search,
                  onChange: (e) => setSearch(e.target.value),
                  placeholder: "Display name or email"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { children: [
              "Status",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("select", { value: filter, onChange: (e) => setFilter(e.target.value), children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "all", children: "All accounts" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "active", children: "Active" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "pending", children: "Pending" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "suspended", children: "Suspended" })
              ] })
            ] })
          ] }),
          state.adminLoading && !state.members.length && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "div",
            {
              className: "skeleton-list",
              role: "status",
              "aria-label": "Loading accounts",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {}),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {}),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {})
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { id: "admin-members", children: [
            visible.map((m) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              MemberRow,
              {
                member: m,
                save: state.saves.find((s) => s.user_id === m.user_id),
                currentUserId: state.currentUserId,
                onManage: setManaging
              },
              m.user_id
            )),
            !visible.length && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "acceptance", children: state.adminLoading ? "Loading users\u2026" : "No matching user accounts." })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "panel", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { children: "Mission acceptances" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { id: "admin-acceptances", children: state.acceptances.length ? state.acceptances.map((a) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "acceptance", children: [
            state.members.find((m) => m.user_id === a.user_id)?.display_name || "User",
            " ",
            "\xB7",
            " ",
            state.board.missions.find((m) => m.id === a.mission_id)?.title || a.mission_id,
            " ",
            "\xB7 ",
            new Date(a.accepted_at).toLocaleString()
          ] }, a.user_id + "-" + a.mission_id)) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "acceptance", children: "No mission acceptances yet." }) })
        ] }),
        managing && state.view === "admin" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          AccountManager,
          {
            member: state.members.find((m) => m.user_id === managing.user_id) || managing,
            currentUserId: state.currentUserId,
            onClose: () => setManaging(null)
          },
          managing.user_id
        )
      ]
    }
  );
}
function App() {
  usePageMotion();
  const state = usePortal();
  useEffect2(() => {
    finishBoot();
    controller.init();
    const closeMenus = (event) => {
      for (const menu of document.querySelectorAll(
        ".header-menu[open]"
      )) {
        if (event.type === "keydown" && event.key === "Escape") {
          menu.open = false;
          menu.querySelector("summary")?.focus();
        } else if (event.type === "pointerdown" && !menu.contains(event.target))
          menu.open = false;
      }
    };
    document.addEventListener("pointerdown", closeMenus);
    document.addEventListener("keydown", closeMenus);
    return () => {
      document.removeEventListener("pointerdown", closeMenus);
      document.removeEventListener("keydown", closeMenus);
    };
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { className: "skip", href: "#portal-main", children: "Skip to content" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Header, { state }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("main", { id: "portal-main", tabIndex: -1, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Access, { state }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Waiting, { state }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Workspace, { state }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AdminPanel, { state }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "div",
        {
          id: "global-notice",
          role: "status",
          className: "global-notice",
          hidden: !state.notice,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: state.notice }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "button",
              {
                "aria-label": "Dismiss notification",
                onClick: () => controller.notice(""),
                children: "\xD7"
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BackToTop, {})
  ] });
}
document.body.classList.add("portal-shell");
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App, {}));
