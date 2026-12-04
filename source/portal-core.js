export function createPortalController(config = window.ASTARI_CONFIG) {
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
    missionStatus: "Connecting missions…",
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
      missionStatus: "Connecting missions…",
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
        refreshBoard(true).catch(() => {});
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
      update({ missionStatus: "Missions offline · showing last loaded board", missionError: true });
      if (firstFailure) notice("Mission refresh failed. Showing the last loaded board; retry from Workspace → Refresh contracts.");
      throw error;
    }).finally(() => { boardRequest = null; });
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
      // The shared board is readable by active players. Private archive drafts never belong here.
      const archive=next.archive??board.archive;
      if(archive){
        if(!Array.isArray(archive.entries)||archive.entries.length>500)throw Error('Invalid public archive.');
        const entries=archive.entries.filter(e=>e&&['Public','Unlocked'].includes(e.visibility));
        const used=new Set(entries.map(e=>e.groupId));const categories=Array.isArray(archive.categories)?archive.categories.slice(0,50):[];
        for(let i=0;i<categories.length;i++)for(const category of categories)if(used.has(category.id))used.add(category.parent);
        payload.archive={version:1,entries,categories:categories.filter(c=>used.has(c.id))};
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
      let message = response.error.message || "Account update failed.";
      try { message = (await response.error.context?.json())?.error || message; } catch {}
      throw Error(message);
    }
    if (!response.data?.ok) throw Error(response.data?.error || "Account update failed.");
    let workspaceWarning = "";
    if (changes.action === "delete" && workspace?.id === item.user_id) {
      clearTimeout(timer);
      workspace = null;
      update({ workspace: null, frameSrc: "about:blank", frameReady: false });
      try { await loadWorkspace(user.id, member.display_name); }
      catch { workspaceWarning = " Your own character workspace could not reload. Refresh before returning to the game."; }
      update({ view: "admin" });
    }
    if (changes.action === "details" && item.user_id === user.id) {
      member.display_name = changes.displayName.trim();
      update({ userDisplay: member.display_name + " · Admin" });
    }
    if (changes.action === "details" && workspace?.id === item.user_id) {
      workspace.display = changes.displayName.trim();
      update({ workspace: { id: workspace.id, display: workspace.display, isOwn: workspace.id === user.id } });
    }
    const message = (response.data.warning || response.data.message || "Account updated.") + workspaceWarning;
    try { await renderAdmin(); } catch { return message + " Refresh the account list to see the latest details."; }
    return message;
  }
  function exportAccount(item) {
    if (!admin) throw Error("Administrator access required.");
    download("Astari-Gemini-account-" + item.user_id + ".json", { exportedAt: new Date().toISOString(), account: item });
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
        notice("Mission refresh failed. Check your connection and retry from Workspace → Refresh contracts. Your last loaded board is still available.");
      }
    },
    notice,
    run: run2
  };
}

