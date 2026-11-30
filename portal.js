(() => {
  // release358/source/portal-core.js
  function createPortalController(config = window.ASTARI_CONFIG) {
    const emptySave = () => ({ version: 1, selectedId: "", characters: [] });
    const emptyBoard = () => ({ revision: 0, missions: [], art: {} });
    let db, user = null, member = null, admin = false, workspace = null, board = emptyBoard(), accepted = [];
    let frame = null, timer = null, poll = null, booting = false, initialized = false;
    let recoveryUser = null;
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
      authBusy: false,
      connected: false,
      waitingTitle: "Waiting for campaign access",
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
          update({ mode: "signin", authNotice: "Confirm your email, then sign in. The campaign admin will approve your account." });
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
        const display = String(user.user_metadata?.display_name || user.email?.split("@")[0] || "Player").trim().slice(0, 80) || "Player";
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
        update({ session: true, userDisplay: user.email || "Signed in" });
        member = await register();
        admin = Boolean(result(await db.rpc("astari_is_admin")));
        update({ admin, userDisplay: member.display_name + (admin ? " \xB7 Admin" : "") });
        if (member.status !== "active" && !admin) {
          stopPolling();
          update({
            view: "waiting",
            waitingTitle: member.status === "suspended" ? "Campaign access suspended" : "Awaiting campaign approval",
            waitingText: member.status === "suspended" ? "Ask the campaign admin to restore your access." : "The campaign admin must activate your account before you can open character sheets and missions.",
            syncStatus: ""
          });
          return;
        }
        if (!await refreshBoard(false)) return;
        await loadWorkspace(user.id, member.display_name);
        stopPolling();
        poll = setInterval(() => refreshBoard(true).catch((error) => notice("Could not refresh missions: " + errorText(error))), 3e4);
      } catch (error) {
        update({ view: "waiting", waitingTitle: "Campaign setup or connection required", waitingText: errorText(error), syncStatus: "Disconnected" });
      } finally {
        booting = false;
      }
    }
    async function refreshBoard(updateFrame = true) {
      if (!user) return false;
      if (!result(await db.rpc("astari_is_active"))) {
        member = result(await db.from("astari_members").select("user_id,display_name,status").eq("user_id", user.id).single());
        stopPolling();
        update({ view: "waiting", waitingTitle: "Campaign access suspended", waitingText: "Ask the campaign admin to restore your access.", frameReady: false, frameSrc: "about:blank", syncStatus: "Access suspended" });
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
      if (workspace && workspace.id !== id && !await flush()) throw Error("Save or download your draft before switching players.");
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
          db.from("astari_members").select("user_id,display_name,status,created_at").order("created_at"),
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
      if (recoveryLink) {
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
      loadWorkspace,
      openOwn,
      reloadSave,
      exportDraft,
      importSave,
      attachFrame,
      frameLoaded,
      refreshContracts: async () => {
        if (await refreshBoard(true)) notice("Contracts refreshed.");
      },
      notice,
      run: run2
    };
  }

  // release358/source/portal.jsx
  var controller = createPortalController();
  var { useEffect, useState, useSyncExternalStore } = React;
  var usePortal = () => useSyncExternalStore(controller.subscribe, controller.getSnapshot);
  var run = (action) => controller.run(action);
  function Brand() {
    return /* @__PURE__ */ React.createElement("a", { className: "brand", href: "./", "aria-label": "Astari Gemini home" }, /* @__PURE__ */ React.createElement("img", { src: "logo.svg", alt: "" }), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("strong", null, "Astari Gemini"), /* @__PURE__ */ React.createElement("small", null, "Osiris campaign portal")));
  }
  function Header({ state }) {
    return /* @__PURE__ */ React.createElement("header", { className: "portal-header" }, /* @__PURE__ */ React.createElement(Brand, null), /* @__PURE__ */ React.createElement("div", { className: "user-actions", id: "signed-controls", hidden: !state.session }, /* @__PURE__ */ React.createElement("span", { id: "current-user" }, state.userDisplay), /* @__PURE__ */ React.createElement("span", { id: "sync-status", role: "status" }, state.syncStatus), /* @__PURE__ */ React.createElement("button", { id: "sync-now", onClick: () => run(controller.flush) }, "Save now"), /* @__PURE__ */ React.createElement("button", { id: "open-admin", hidden: !state.admin, onClick: () => run(controller.openAdmin) }, "Admin console"), /* @__PURE__ */ React.createElement("button", { id: "sign-out", onClick: () => run(controller.signOut) }, "Sign out")));
  }
  function Access({ state }) {
    const [email, setEmail] = useState(""), [password, setPassword] = useState(""), [displayName, setDisplayName] = useState("");
    const [showPassword, setShowPassword] = useState(false), [confirm2, setConfirm] = useState(""), [validation, setValidation] = useState("");
    const signup = state.mode === "signup", recovery = state.mode === "recovery", reset = state.mode === "reset";
    useEffect(() => {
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
    return /* @__PURE__ */ React.createElement("section", { className: "access", id: "access", hidden: state.view !== "access" }, /* @__PURE__ */ React.createElement("div", { className: "access-copy" }, /* @__PURE__ */ React.createElement("img", { className: "access-emblem", src: "logo.svg", alt: "Astari Gemini emblem" }), /* @__PURE__ */ React.createElement("p", { className: "eyebrow" }, "ASTARI GEMINI \xB7 OSIRIS"), /* @__PURE__ */ React.createElement("h1", null, "Enter the campaign."), /* @__PURE__ */ React.createElement("p", null, "Access your character sheets, inventory, wallet and mission contracts from your own account."), /* @__PURE__ */ React.createElement("div", { className: "access-features" }, /* @__PURE__ */ React.createElement("span", null, "Character workspace"), /* @__PURE__ */ React.createElement("span", null, "Mission board"), /* @__PURE__ */ React.createElement("span", null, "Cloud saves"))), /* @__PURE__ */ React.createElement("div", { className: "auth-panel" }, /* @__PURE__ */ React.createElement("h2", { id: "auth-heading" }, recovery ? "Choose a new password" : reset ? "Reset your password" : signup ? "Create player account" : "Player sign in"), /* @__PURE__ */ React.createElement("p", { className: "auth-copy" }, recovery ? "Enter and confirm a new password of at least 8 characters." : reset ? "Enter your registered email. We will send a secure password reset link." : signup ? "Register to request access to the campaign." : "Sign in with your registered campaign account."), /* @__PURE__ */ React.createElement("form", { id: "auth-form", onSubmit: submit }, signup && /* @__PURE__ */ React.createElement("label", { id: "name-label" }, "Display name", /* @__PURE__ */ React.createElement("input", { name: "displayName", value: displayName, onChange: (e) => setDisplayName(e.target.value), maxLength: "80", required: true, autoComplete: "nickname" })), !recovery && /* @__PURE__ */ React.createElement("label", null, "Email", /* @__PURE__ */ React.createElement("input", { id: "auth-email", name: "email", type: "email", required: true, value: email, onChange: (e) => setEmail(e.target.value), autoComplete: "email" })), !reset && (!recovery || state.recoveryReady) && /* @__PURE__ */ React.createElement("label", null, recovery ? "New password" : "Password", /* @__PURE__ */ React.createElement("div", { className: "password-field" }, /* @__PURE__ */ React.createElement("input", { name: "password", type: showPassword ? "text" : "password", minLength: "8", required: true, autoComplete: signup || recovery ? "new-password" : "current-password", value: password, onChange: (e) => setPassword(e.target.value) }), /* @__PURE__ */ React.createElement("button", { type: "button", className: "password-toggle", "aria-label": showPassword ? "Hide password" : "Show password", onClick: () => setShowPassword((v) => !v) }, showPassword ? "Hide" : "Show"))), recovery && state.recoveryReady && /* @__PURE__ */ React.createElement("label", null, "Confirm new password", /* @__PURE__ */ React.createElement("input", { name: "confirmPassword", type: showPassword ? "text" : "password", minLength: "8", required: true, autoComplete: "new-password", value: confirm2, onChange: (e) => {
      setConfirm(e.target.value);
      setValidation("");
    } })), validation && /* @__PURE__ */ React.createElement("p", { className: "notice", role: "alert" }, validation), (!recovery || state.recoveryReady) && /* @__PURE__ */ React.createElement("button", { className: "primary", id: "auth-submit", type: "submit", disabled: state.authBusy || !state.connected }, state.authBusy ? "Please wait..." : recovery ? "Update password" : reset ? "Send recovery email" : signup ? "Create account" : "Sign in")), recovery ? /* @__PURE__ */ React.createElement("div", { className: "auth-links" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "text-button", disabled: state.authBusy, onClick: () => run(() => controller.leaveRecovery("reset")) }, "Request another link"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "text-button", disabled: state.authBusy, onClick: () => run(() => controller.leaveRecovery()) }, "Back to sign in")) : /* @__PURE__ */ React.createElement("div", { className: "auth-links" }, /* @__PURE__ */ React.createElement("button", { className: "text-button", id: "auth-mode", type: "button", disabled: state.authBusy, onClick: () => controller.setMode(signup || reset ? "signin" : "signup") }, signup || reset ? "Back to sign in" : "Create an account"), !reset && /* @__PURE__ */ React.createElement("button", { className: "text-button", id: "reset-password", type: "button", disabled: state.authBusy, onClick: () => controller.setMode("reset") }, "Reset password")), /* @__PURE__ */ React.createElement("p", { className: "notice", id: "auth-notice", role: "status" }, state.authNotice)));
  }
  function Waiting({ state }) {
    return /* @__PURE__ */ React.createElement("section", { className: "waiting panel", id: "waiting", hidden: state.view !== "waiting" }, /* @__PURE__ */ React.createElement("p", { className: "eyebrow" }, "CAMPAIGN ACCESS"), /* @__PURE__ */ React.createElement("h2", { id: "waiting-title" }, state.waitingTitle), /* @__PURE__ */ React.createElement("p", { id: "waiting-text" }, state.waitingText), /* @__PURE__ */ React.createElement("button", { id: "check-access", onClick: () => run(controller.bootstrap) }, "Check status"), state.workspace && /* @__PURE__ */ React.createElement("button", { onClick: controller.exportDraft }, "Download save"));
  }
  function Workspace({ state }) {
    return /* @__PURE__ */ React.createElement("section", { className: "workspace", id: "workspace", hidden: state.view !== "workspace" }, /* @__PURE__ */ React.createElement("div", { className: "workspace-bar" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", { id: "workspace-owner" }, state.workspace?.isOwn !== false ? "Your character workspace" : "Editing " + state.workspace.display + "\u2019s character workspace"), /* @__PURE__ */ React.createElement("small", { id: "workspace-info" }, state.workspace?.isOwn !== false ? "Changes are saved to your account." : "Admin edits are saved to this player\u2019s account.")), /* @__PURE__ */ React.createElement("div", { className: "workspace-actions" }, /* @__PURE__ */ React.createElement("button", { id: "my-workspace", hidden: state.workspace?.isOwn !== false, onClick: () => run(controller.openOwn) }, "My characters"), /* @__PURE__ */ React.createElement("button", { id: "refresh-contracts", onClick: () => run(controller.refreshContracts) }, "Refresh contracts"), /* @__PURE__ */ React.createElement("button", { id: "export-draft", onClick: controller.exportDraft }, "Download save"), /* @__PURE__ */ React.createElement("button", { id: "reload-save", hidden: !state.reloadAvailable, onClick: () => run(controller.reloadSave) }, "Reload cloud save"), /* @__PURE__ */ React.createElement("label", { className: "upload-control" }, "Import offline save", /* @__PURE__ */ React.createElement("input", { id: "import-save", type: "file", accept: ".json,application/json", onChange: (e) => {
      const file = e.target.files[0];
      e.target.value = "";
      if (file) run(() => controller.importSave(file));
    } })))), !state.frameReady && /* @__PURE__ */ React.createElement("div", { className: "workspace-loading", role: "status" }, /* @__PURE__ */ React.createElement("span", { className: "loading-ring" }), /* @__PURE__ */ React.createElement("p", null, "Loading character workspace\u2026")), /* @__PURE__ */ React.createElement("iframe", { id: "game", ref: controller.attachFrame, title: "Astari Gemini game interface", src: state.frameSrc, onLoad: controller.frameLoaded, hidden: !state.frameReady }));
  }
  function MemberRow({ member, save, currentUserId }) {
    return /* @__PURE__ */ React.createElement("div", { className: "member-row" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, member.display_name), /* @__PURE__ */ React.createElement("small", null, member.user_id === currentUserId ? "Your admin account" : member.status)), /* @__PURE__ */ React.createElement("div", null, save ? "Saved revision " + save.revision : "No character save", save && /* @__PURE__ */ React.createElement("small", null, new Date(save.updated_at).toLocaleString())), /* @__PURE__ */ React.createElement("select", { "aria-label": "Access for " + member.display_name, value: member.status, disabled: member.user_id === currentUserId, onChange: (e) => {
      const status = e.target.value;
      run(() => controller.changeMemberStatus(member, status));
    } }, /* @__PURE__ */ React.createElement("option", { value: "pending" }, "Pending"), /* @__PURE__ */ React.createElement("option", { value: "active" }, "Active"), /* @__PURE__ */ React.createElement("option", { value: "suspended" }, "Suspended")), /* @__PURE__ */ React.createElement("button", { onClick: () => run(() => controller.loadWorkspace(member.user_id, member.display_name)) }, "Open characters"));
  }
  function AdminPanel({ state }) {
    const [search, setSearch] = useState(""), [filter, setFilter] = useState("all");
    const counts = [["Registered accounts", state.members.length], ["Active players", state.members.filter((m) => m.status === "active").length], ["Pending approvals", state.members.filter((m) => m.status === "pending").length]];
    const visible = state.members.filter((m) => (filter === "all" || m.status === filter) && m.display_name.toLowerCase().includes(search.toLowerCase().trim()));
    return /* @__PURE__ */ React.createElement("section", { id: "admin-panel", className: "admin-panel", hidden: state.view !== "admin" }, /* @__PURE__ */ React.createElement("div", { className: "admin-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("p", { className: "eyebrow" }, "CAMPAIGN MANAGEMENT"), /* @__PURE__ */ React.createElement("h1", null, "Player oversight")), /* @__PURE__ */ React.createElement("button", { id: "close-admin", onClick: controller.closeAdmin }, "Return to game")), /* @__PURE__ */ React.createElement("div", { className: "admin-summary", id: "admin-summary" }, counts.map(([label, count]) => /* @__PURE__ */ React.createElement("div", { className: "metric", key: label }, /* @__PURE__ */ React.createElement("strong", null, count), /* @__PURE__ */ React.createElement("small", null, label)))), /* @__PURE__ */ React.createElement("div", { className: "panel" }, /* @__PURE__ */ React.createElement("div", { className: "panel-heading" }, /* @__PURE__ */ React.createElement("h2", null, "Player accounts"), /* @__PURE__ */ React.createElement("button", { id: "refresh-admin", disabled: state.adminLoading, onClick: () => run(controller.renderAdmin) }, state.adminLoading ? "Refreshing\u2026" : "Refresh")), /* @__PURE__ */ React.createElement("div", { className: "admin-filters" }, /* @__PURE__ */ React.createElement("label", null, "Find player", /* @__PURE__ */ React.createElement("input", { type: "search", value: search, onChange: (e) => setSearch(e.target.value), placeholder: "Display name" })), /* @__PURE__ */ React.createElement("label", null, "Status", /* @__PURE__ */ React.createElement("select", { value: filter, onChange: (e) => setFilter(e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "all" }, "All accounts"), /* @__PURE__ */ React.createElement("option", { value: "active" }, "Active"), /* @__PURE__ */ React.createElement("option", { value: "pending" }, "Pending"), /* @__PURE__ */ React.createElement("option", { value: "suspended" }, "Suspended")))), /* @__PURE__ */ React.createElement("div", { id: "admin-members" }, visible.map((m) => /* @__PURE__ */ React.createElement(MemberRow, { key: m.user_id, member: m, save: state.saves.find((s) => s.user_id === m.user_id), currentUserId: state.currentUserId })), !visible.length && /* @__PURE__ */ React.createElement("p", { className: "acceptance" }, state.adminLoading ? "Loading players\u2026" : "No matching player accounts."))), /* @__PURE__ */ React.createElement("div", { className: "panel" }, /* @__PURE__ */ React.createElement("h2", null, "Mission acceptances"), /* @__PURE__ */ React.createElement("div", { id: "admin-acceptances" }, state.acceptances.length ? state.acceptances.map((a) => /* @__PURE__ */ React.createElement("p", { className: "acceptance", key: a.user_id + "-" + a.mission_id }, state.members.find((m) => m.user_id === a.user_id)?.display_name || "Player", " \xB7 ", state.board.missions.find((m) => m.id === a.mission_id)?.title || a.mission_id, " \xB7 ", new Date(a.accepted_at).toLocaleString())) : /* @__PURE__ */ React.createElement("p", { className: "acceptance" }, "No mission acceptances yet."))));
  }
  function App() {
    const state = usePortal();
    useEffect(() => controller.init(), []);
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Header, { state }), /* @__PURE__ */ React.createElement("main", null, /* @__PURE__ */ React.createElement(Access, { state }), /* @__PURE__ */ React.createElement(Waiting, { state }), /* @__PURE__ */ React.createElement(Workspace, { state }), /* @__PURE__ */ React.createElement(AdminPanel, { state }), /* @__PURE__ */ React.createElement("div", { id: "global-notice", role: "status", className: "global-notice", hidden: !state.notice }, /* @__PURE__ */ React.createElement("span", null, state.notice), /* @__PURE__ */ React.createElement("button", { "aria-label": "Dismiss notification", onClick: () => controller.notice("") }, "\xD7"))));
  }
  ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
})();
