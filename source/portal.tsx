import SessionControls from "./shared/SessionControls";
import BackToTop from "./shared/BackToTop";
import Icon from "./shared/Icon";
import ProfileEditor from "./shared/ProfileEditor";
import * as React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { finishBoot, transitionView } from "./shared/transitions";
import { createPortalController } from "./portal-core.js";
import type { PortalState, Member, Save } from "./types";
import { usePageMotion } from "./shared/motion";
const controller = createPortalController();
const { useEffect, useState, useSyncExternalStore } = React;
function subscribeWithMotion(listener: () => void) {
  let key = controller.getSnapshot().view + ":" + controller.getSnapshot().mode,
    queued = false;
  return controller.subscribe(() => {
    if (queued) return;
    const state = controller.getSnapshot(),
      next = state.view + ":" + state.mode;
    if (next === key) {
      listener();
      return;
    }
    queued = true;
    transitionView(() => {
      queued = false;
      const latest = controller.getSnapshot();
      key = latest.view + ":" + latest.mode;
      flushSync(listener);
    });
  });
}
const usePortal = () =>
  useSyncExternalStore(
    subscribeWithMotion,
    controller.getSnapshot,
  ) as PortalState;
const run = (action: () => unknown) => controller.run(action);

function Brand() {
  return (
    <a className="brand" href="./" aria-label="Astari Gemini home">
      <img src="logo.svg" alt="" />
      <span>
        <strong>Astari Gemini</strong>
        <small>Osiris campaign portal</small>
      </span>
    </a>
  );
}
function WorkspaceActions({ state }: { state: PortalState }) {
  return (
    <div className="workspace-menu-content">
      <div>
        <strong id="workspace-owner">
          {state.workspace?.isOwn !== false
            ? "Your character workspace"
            : "Editing " + state.workspace.display + "’s character workspace"}
        </strong>
        <small id="workspace-info">
          {state.workspace?.isOwn !== false
            ? "Changes are saved to your account."
            : "Admin edits are saved to this user’s account."}
        </small>
        <small
          id="mission-status"
          role="status"
          data-error={state.missionError}
        >
          {state.missionStatus}
        </small>
      </div>
      <div className="workspace-actions">
        <button
          id="my-workspace"
          hidden={state.workspace?.isOwn !== false}
          onClick={() => run(controller.openOwn)}
        >
          My characters
        </button>
        <button
          id="refresh-contracts"
          onClick={() => run(controller.refreshContracts)}
        >
          Refresh contracts
        </button>
        <button id="export-draft" onClick={controller.exportDraft}>
          Download save
        </button>
        <button
          id="reload-save"
          hidden={!state.reloadAvailable}
          onClick={() => run(controller.reloadSave)}
        >
          Reload cloud save
        </button>
        <label className="upload-control">
          Import offline save
          <input
            id="import-save"
            type="file"
            accept=".json,application/json"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) run(() => controller.importSave(file));
            }}
          />
        </label>
      </div>
    </div>
  );
}
function Header({ state }: { state: PortalState }) {
  const name = state.userDisplay.split(" · ")[0] || "Account";
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  return (
    <header className="portal-header">
      <div className="portal-identity" hidden={state.view === "workspace"}>
        <Brand />
      </div>
      <SessionControls />
      <div className="session-context" hidden={state.view !== "workspace"}>
        <span className="session-orbit" aria-hidden="true" />
        <strong>OSIRIS</strong>
        <span className="context-divider" />
        <span>Campaign workspace</span>
      </div>
      <div
        className="user-actions"
        id="signed-controls"
        hidden={!state.session}
      >
        <span
          id="sync-status"
          role="status"
          aria-busy={/saving|loading|syncing/i.test(state.syncStatus)}
        >
          {state.syncStatus}
        </span>
        <span
          className="connection-warning"
          role="status"
          hidden={!state.missionError}
        >
          Missions offline
        </span>
        <button
          id="sync-now"
          className="quiet-action"
          onClick={() => run(controller.flush)}
        >
          <Icon name="save" size={15} />
          <span>Save now</span>
        </button>
        <details
          className="header-menu workspace-tools"
          hidden={state.view !== "workspace"}
        >
          <summary aria-label="Workspace tools">
            <Icon name="settings" size={16} />
            <span>Workspace</span>
            <Icon name="chevron" size={13} />
          </summary>
          <WorkspaceActions state={state} />
        </details>
        <details className="header-menu account-menu">
          <summary aria-label="Account menu">
            <span className="account-avatar">{initials}</span>
            <span className="account-label">{name}</span>
            <Icon name="chevron" size={13} />
          </summary>
          <div className="account-menu-content">
            <span id="current-user">{state.userDisplay}</span>
            <ProfileEditor
              key={state.currentUserId || name}
              userId={state.currentUserId || name}
              initials={initials}
            />
            <button
              id="open-admin"
              hidden={!state.admin}
              onClick={() => run(controller.openAdmin)}
            >
              <Icon name="settings" />
              Admin
            </button>
            <button id="sign-out" onClick={() => run(controller.signOut)}>
              <Icon name="logout" />
              Sign out
            </button>
          </div>
        </details>
      </div>
    </header>
  );
}
function Access({ state }: { state: PortalState }) {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [displayName, setDisplayName] = useState("");
  const [showPassword, setShowPassword] = useState(false),
    [confirm, setConfirm] = useState(""),
    [validation, setValidation] = useState("");
  const signup = state.mode === "signup",
    recovery = state.mode === "recovery",
    reset = state.mode === "reset";
  useEffect(() => {
    setPassword("");
    setConfirm("");
    setValidation("");
    setShowPassword(false);
  }, [state.mode]);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (reset) {
      await controller.resetPassword(email);
      return;
    }
    if (recovery && password !== confirm) {
      setValidation("The passwords do not match.");
      return;
    }
    setValidation("");
    if (await controller.authenticate({ email, password, displayName })) {
      setPassword("");
      setDisplayName("");
    }
  }
  return (
    <section className="access" id="access" hidden={state.view !== "access"}>
      <div className="access-copy">
        <img
          className="access-emblem"
          src="logo.svg"
          alt="Astari Gemini emblem"
        />
        <p className="eyebrow">ASTARI GEMINI · OSIRIS</p>
        <h1>Enter the campaign.</h1>
        <p>
          Access your character sheets, inventory, wallet and mission contracts
          from your own account.
        </p>
        <div className="access-features">
          <span>Character workspace</span>
          <span>Mission board</span>
          <span>Cloud saves</span>
        </div>
      </div>
      <div className="auth-panel">
        <h2 id="auth-heading">
          {recovery
            ? "Choose a new password"
            : reset
              ? "Reset your password"
              : signup
                ? "Create account"
                : "Sign in"}
        </h2>
        <p className="auth-copy">
          {recovery
            ? "Enter and confirm a new password of at least 8 characters."
            : reset
              ? "Enter your registered email. We will send a secure password reset link."
              : signup
                ? "Create an account to request access."
                : "Sign in with your registered account."}
        </p>
        <form id="auth-form" onSubmit={submit} aria-busy={state.authBusy}>
          {signup && (
            <label id="name-label">
              Display name
              <input
                name="displayName"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                maxLength={80}
                required
                autoComplete="nickname"
              />
            </label>
          )}
          {!recovery && (
            <label>
              Email
              <input
                id="auth-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </label>
          )}
          {!reset && (!recovery || state.recoveryReady) && (
            <label>
              {recovery ? "New password" : "Password"}
              <div className="password-field">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  minLength={8}
                  required
                  autoComplete={
                    signup || recovery ? "new-password" : "current-password"
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="password-toggle"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>
          )}
          {recovery && state.recoveryReady && (
            <label>
              Confirm new password
              <input
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                minLength={8}
                required
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => {
                  setConfirm(e.target.value);
                  setValidation("");
                }}
              />
            </label>
          )}
          {validation && (
            <p className="notice" role="alert">
              {validation}
            </p>
          )}
          {(!recovery || state.recoveryReady) && (
            <button
              className="primary"
              id="auth-submit"
              type="submit"
              disabled={state.authBusy || !state.connected}
            >
              {state.authBusy && (
                <span className="busy-spinner" aria-hidden="true" />
              )}
              {state.authBusy
                ? "Please wait..."
                : recovery
                  ? "Update password"
                  : reset
                    ? "Send recovery email"
                    : signup
                      ? "Create account"
                      : "Sign in"}
            </button>
          )}
        </form>
        {recovery ? (
          <div className="auth-links">
            <button
              type="button"
              className="text-button"
              disabled={state.authBusy}
              onClick={() => run(() => controller.leaveRecovery("reset"))}
            >
              Request another link
            </button>
            <button
              type="button"
              className="text-button"
              disabled={state.authBusy}
              onClick={() => run(() => controller.leaveRecovery())}
            >
              Back to sign in
            </button>
          </div>
        ) : (
          <div className="auth-links">
            <button
              className="text-button"
              id="auth-mode"
              type="button"
              disabled={state.authBusy}
              onClick={() =>
                controller.setMode(signup || reset ? "signin" : "signup")
              }
            >
              {signup || reset ? "Back to sign in" : "Create an account"}
            </button>
            {!reset && (
              <button
                className="text-button"
                id="reset-password"
                type="button"
                disabled={state.authBusy}
                onClick={() => controller.setMode("reset")}
              >
                Reset password
              </button>
            )}
          </div>
        )}
        <p className="notice" id="auth-notice" role="status">
          {state.authNotice}
        </p>
      </div>
    </section>
  );
}
function Waiting({ state }: { state: PortalState }) {
  return (
    <section
      className="waiting panel"
      id="waiting"
      hidden={state.view !== "waiting"}
    >
      <p className="eyebrow">ACCOUNT ACCESS</p>
      <h2 id="waiting-title">{state.waitingTitle}</h2>
      <p id="waiting-text">{state.waitingText}</p>
      <button id="check-access" onClick={() => run(controller.bootstrap)}>
        Check status
      </button>
      {state.workspace && (
        <button onClick={controller.exportDraft}>Download save</button>
      )}
    </section>
  );
}
function Workspace({ state }: { state: PortalState }) {
  const [immersive, setImmersive] = useState(false);
  useEffect(() => {
    const listener = (event: MessageEvent) => {
      const frame = document.getElementById("game") as HTMLIFrameElement | null;
      if (
        event.origin !== location.origin ||
        event.source !== frame?.contentWindow ||
        event.data?.kind !== "astari-view-change"
      )
        return;
      const next = event.data.view === "atlas";
      if (
        document.getElementById("workspace")?.classList.contains("is-atlas") !==
        next
      )
        transitionView(() => flushSync(() => setImmersive(next)));
    };
    window.addEventListener("message", listener);
    return () => window.removeEventListener("message", listener);
  }, []);
  return (
    <section
      className={"workspace" + (immersive ? " is-atlas" : "")}
      id="workspace"
      hidden={state.view !== "workspace"}
    >
      {!state.frameReady && (
        <div className="workspace-loading" role="status">
          <span className="uplink-orbit" aria-hidden="true">
            ✦
          </span>
          <div className="uplink-track" aria-hidden="true" />
          <small>CONNECTING TO YOUR CAMPAIGN</small>
          <p>Loading character workspace…</p>
        </div>
      )}
      <iframe
        id="game"
        ref={controller.attachFrame}
        title="Astari Gemini game interface"
        src={state.frameSrc}
        onLoad={controller.frameLoaded}
        hidden={!state.frameReady}
      />
    </section>
  );
}
function MemberRow({
  member,
  save,
  currentUserId,
  onManage,
}: {
  member: Member;
  save?: Save;
  currentUserId?: string;
  onManage: (member: Member) => void;
}) {
  const dateLabel = (value?: string | null) =>
    value ? new Date(value).toLocaleString() : "Not yet";
  return (
    <div className="member-row">
      <div>
        <strong>{member.display_name}</strong>
        <small>
          {member.user_id === currentUserId
            ? "Your admin account"
            : member.status}
        </small>
        <small className="member-email">
          {member.email || "Email unavailable"}
        </small>
        <details className="member-details">
          <summary>Account details</summary>
          <dl>
            <dt>Account ID</dt>
            <dd>{member.user_id}</dd>
            <dt>Created</dt>
            <dd>{dateLabel(member.created_at)}</dd>
            <dt>Last sign-in</dt>
            <dd>{dateLabel(member.last_sign_in_at)}</dd>
            <dt>Email confirmed</dt>
            <dd>{dateLabel(member.email_confirmed_at)}</dd>
            <dt>Role</dt>
            <dd>{member.is_admin ? "Administrator" : "User"}</dd>
            <dt>Sign-in method</dt>
            <dd>{member.sign_in_provider || "Email"}</dd>
            <dt>Characters</dt>
            <dd>{member.character_count ?? 0}</dd>
            <dt>Accepted missions</dt>
            <dd>{member.accepted_missions ?? 0}</dd>
          </dl>
          {member.has_membership === false && (
            <p>Campaign membership is created on the first sign-in.</p>
          )}
          <p>
            Passwords are private. Manage account lets an admin set a
            replacement.
          </p>
        </details>
      </div>
      <div>
        {save ? "Saved revision " + save.revision : "No character save"}
        {save && <small>{new Date(save.updated_at).toLocaleString()}</small>}
      </div>
      <select
        aria-label={"Access for " + member.display_name}
        value={member.status}
        disabled={
          member.user_id === currentUserId || member.has_membership === false
        }
        onChange={(e) => {
          const status = e.target.value;
          run(() => controller.changeMemberStatus(member, status));
        }}
      >
        <option value="pending">Pending</option>
        <option value="active">Active</option>
        <option value="suspended">Suspended</option>
      </select>
      <div className="member-actions">
        <button
          disabled={member.has_membership === false}
          onClick={() =>
            run(() =>
              controller.loadWorkspace(member.user_id, member.display_name),
            )
          }
        >
          Open characters
        </button>
        <button onClick={() => onManage(member)}>Manage account</button>
      </div>
    </div>
  );
}
function AccountManager({
  member,
  currentUserId,
  onClose,
}: {
  member: Member;
  currentUserId?: string;
  onClose: () => void;
}) {
  const dialog = React.useRef<HTMLDialogElement>(null);
  const [displayName, setDisplayName] = useState(member.display_name);
  const [email, setEmail] = useState(member.email || "");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const canDelete = member.user_id !== currentUserId && !member.is_admin;
  const canEdit = !member.is_admin || member.user_id === currentUserId;
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  async function submit(action: "details" | "password" | "delete") {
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
      const changes =
        action === "details"
          ? { action, displayName, email }
          : action === "password"
            ? { action, password }
            : { action, confirmation };
      const message = await controller.manageAccount(member, changes);
      setPassword("");
      setConfirmPassword("");
      if (action === "delete") {
        controller.notice(message);
        onClose();
      } else setMessage(message);
    } catch (error) {
      setFailed(true);
      setMessage(
        error instanceof Error ? error.message : "Account update failed.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <dialog
      className="account-manager"
      ref={dialog}
      aria-labelledby="account-manager-title"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
    >
      <div className="panel-heading">
        <div>
          <p className="eyebrow">ACCOUNT MANAGEMENT</p>
          <h2 id="account-manager-title">{member.display_name}</h2>
        </div>
        <button type="button" disabled={busy} onClick={onClose}>
          Close
        </button>
      </div>
      <p className="account-manager-id">{member.user_id}</p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void submit("details");
        }}
      >
        <fieldset disabled={busy || !canEdit}>
          <legend>Account details</legend>
          <label>
            Display name
            <input
              required
              maxLength={80}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              autoComplete="off"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              required
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="off"
            />
          </label>
          <p>Email changes update the sign-in address immediately.</p>
          <button className="primary" type="submit">
            Save account details
          </button>
        </fieldset>
      </form>
      <button
        type="button"
        disabled={busy}
        onClick={() => controller.exportAccount(member)}
      >
        Download account details
      </button>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void submit("password");
        }}
      >
        <fieldset disabled={busy || !canEdit}>
          <legend>Set a new password</legend>
          <p>
            Existing passwords cannot be viewed. This sets a replacement
            directly, without sending an email.
          </p>
          <label>
            New password
            <input
              type="password"
              required
              minLength={8}
              maxLength={128}
              value={password}
              autoComplete="new-password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <label>
            Confirm new password
            <input
              type="password"
              required
              minLength={8}
              maxLength={128}
              value={confirmPassword}
              autoComplete="new-password"
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </label>
          <button type="submit">Update password</button>
        </fieldset>
      </form>
      {canDelete ? (
        <div className="account-delete-zone">
          <button
            type="button"
            className="danger-action"
            disabled={busy}
            onClick={() => {
              setDeleting((v) => !v);
              setConfirmation("");
            }}
          >
            Delete account
          </button>
          {deleting && (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void submit("delete");
              }}
            >
              <p>
                This permanently deletes this account, all its character saves,
                and its mission acceptances. Download any needed character save
                from Open characters first.
              </p>
              <label>
                Type {member.email || member.user_id} to confirm
                <input
                  required
                  value={confirmation}
                  autoComplete="off"
                  onChange={(e) => setConfirmation(e.target.value)}
                  disabled={busy}
                />
              </label>
              <button
                className="danger-action"
                type="submit"
                disabled={
                  busy || confirmation !== (member.email || member.user_id)
                }
              >
                Permanently delete account
              </button>
            </form>
          )}
        </div>
      ) : (
        <p>Administrator accounts are protected from deletion.</p>
      )}
      {!canEdit && <p>Other administrator accounts cannot be edited here.</p>}
      <p
        className="notice"
        role={failed ? "alert" : "status"}
        aria-live="polite"
      >
        {busy ? "Saving account changes…" : message}
      </p>
    </dialog>
  );
}
function AdminPanel({ state }: { state: PortalState }) {
  const [managing, setManaging] = useState<Member | null>(null);
  useEffect(() => {
    if (state.view !== "admin") setManaging(null);
  }, [state.view]);
  const [search, setSearch] = useState(""),
    [filter, setFilter] = useState("all");
  const counts = [
    ["Registered accounts", state.members.length],
    ["Active users", state.members.filter((m) => m.status === "active").length],
    [
      "Pending approvals",
      state.members.filter((m) => m.status === "pending").length,
    ],
  ];
  const visible = state.members.filter(
    (m) =>
      (filter === "all" || m.status === filter) &&
      `${m.display_name} ${m.email || ""}`
        .toLowerCase()
        .includes(search.toLowerCase().trim()),
  );
  return (
    <section
      id="admin-panel"
      className="admin-panel"
      hidden={state.view !== "admin"}
    >
      <div className="admin-head">
        <div>
          <p className="eyebrow">ADMINISTRATION</p>
          <h1>User management</h1>
        </div>
        <button id="close-admin" onClick={controller.closeAdmin}>
          Return to game
        </button>
      </div>
      <div className="admin-summary" id="admin-summary">
        {counts.map(([label, count]) => (
          <div className="metric" key={label}>
            <strong>{count}</strong>
            <small>{label}</small>
          </div>
        ))}
      </div>
      <div className="panel">
        <div className="panel-heading">
          <h2>User accounts</h2>
          <button
            id="refresh-admin"
            disabled={state.adminLoading}
            onClick={() => run(controller.renderAdmin)}
          >
            {state.adminLoading ? "Refreshing…" : "Refresh"}
          </button>
        </div>
        <div className="admin-filters">
          <label>
            Find user
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Display name or email"
            />
          </label>
          <label>
            Status
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All accounts</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
            </select>
          </label>
        </div>
        {state.adminLoading && !state.members.length && (
          <div
            className="skeleton-list"
            role="status"
            aria-label="Loading accounts"
          >
            <span />
            <span />
            <span />
          </div>
        )}
        <div id="admin-members">
          {visible.map((m) => (
            <MemberRow
              key={m.user_id}
              member={m}
              save={state.saves.find((s) => s.user_id === m.user_id)}
              currentUserId={state.currentUserId}
              onManage={setManaging}
            />
          ))}
          {!visible.length && (
            <p className="acceptance">
              {state.adminLoading
                ? "Loading users…"
                : "No matching user accounts."}
            </p>
          )}
        </div>
      </div>
      <div className="panel">
        <h2>Mission acceptances</h2>
        <div id="admin-acceptances">
          {state.acceptances.length ? (
            state.acceptances.map((a) => (
              <p className="acceptance" key={a.user_id + "-" + a.mission_id}>
                {state.members.find((m) => m.user_id === a.user_id)
                  ?.display_name || "User"}{" "}
                ·{" "}
                {state.board.missions.find((m) => m.id === a.mission_id)
                  ?.title || a.mission_id}{" "}
                · {new Date(a.accepted_at).toLocaleString()}
              </p>
            ))
          ) : (
            <p className="acceptance">No mission acceptances yet.</p>
          )}
        </div>
      </div>
      {managing && state.view === "admin" && (
        <AccountManager
          key={managing.user_id}
          member={
            state.members.find((m) => m.user_id === managing.user_id) ||
            managing
          }
          currentUserId={state.currentUserId}
          onClose={() => setManaging(null)}
        />
      )}
    </section>
  );
}
function App() {
  usePageMotion();
  const state = usePortal();
  useEffect(() => {
    finishBoot();
    controller.init();
    const closeMenus = (event: Event) => {
      for (const menu of document.querySelectorAll<HTMLDetailsElement>(
        ".header-menu[open]",
      )) {
        if (
          event.type === "keydown" &&
          (event as KeyboardEvent).key === "Escape"
        ) {
          menu.open = false;
          menu.querySelector("summary")?.focus();
        } else if (
          event.type === "pointerdown" &&
          !menu.contains(event.target as Node)
        )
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
  return (
    <>
      <a className="skip" href="#portal-main">Skip to content</a>
      <Header state={state} />
      <main id="portal-main" tabIndex={-1}>
        <Access state={state} />
        <Waiting state={state} />
        <Workspace state={state} />
        <AdminPanel state={state} />
        <div
          id="global-notice"
          role="status"
          className="global-notice"
          hidden={!state.notice}
        >
          <span>{state.notice}</span>
          <button
            aria-label="Dismiss notification"
            onClick={() => controller.notice("")}
          >
            ×
          </button>
        </div>
      </main>
      <BackToTop />
    </>
  );
}
document.body.classList.add("portal-shell");
createRoot(document.getElementById("root")!).render(<App />);
