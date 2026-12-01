import { useEffect, useRef, useState } from "react";

type Profile = { portrait: string; accent: string };
const defaults: Profile = { portrait: "", accent: "#69e0df" };
const accents = ["#69e0df", "#b397ff", "#ff94bd", "#ffc777", "#8ee3a7"];

async function readPortrait(file: File) {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 16 * 1024 * 1024)
    throw new Error("Choose a PNG, JPEG or WebP under 16 MB.");
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 320;
    const side = Math.min(bitmap.width, bitmap.height);
    canvas.getContext("2d")!.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, 320, 320);
    return canvas.toDataURL("image/webp", 0.88);
  } finally { bitmap.close(); }
}

export default function ProfileEditor({ userId, initials }: { userId: string; initials: string }) {
  const [profile, setProfile] = useState<Profile>(defaults);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const request = useRef(0);
  const key = "astari-account-style:" + userId;
  useEffect(() => {
    ++request.current;
    setBusy(false);
    setProfile(defaults);
    setMessage("");
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "null");
      if (saved) setProfile({ portrait: /^data:image\/(png|jpeg|webp);base64,/.test(saved.portrait) ? saved.portrait : "", accent: accents.includes(saved.accent) ? saved.accent : defaults.accent });
    } catch { /* A fresh profile remains usable when storage is unavailable. */ }
    return () => { ++request.current; };
  }, [key]);
  function save(next: Profile) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setProfile(next);
      setMessage("Profile saved in this browser.");
    } catch { setMessage("Could not save. Free some browser storage and try again."); }
  }
  return <>
    <button className="profile-editor-launch" onClick={() => dialog.current?.showModal()}>
      <span className="account-avatar" style={{ borderColor: profile.accent }}>{profile.portrait ? <img src={profile.portrait} alt="Your profile" /> : initials}</span>
      Customize profile
    </button>
    <dialog className="profile-editor-dialog" ref={dialog} aria-labelledby="profile-editor-title">
      <form method="dialog"><button className="profile-editor-close" aria-label="Close profile editor">✕</button></form>
      <p className="eyebrow">YOUR CAMPAIGN IDENTITY</p>
      <h2 id="profile-editor-title">Make it yours.</h2>
      <p>Your profile picture and signature color. Saved on this device for your account.</p>
      <div className="profile-editor-preview" style={{ borderColor: profile.accent, color: profile.accent }}>{profile.portrait ? <img src={profile.portrait} alt="Profile picture preview" /> : initials}</div>
      <label className="profile-upload">{busy ? "Processing picture…" : "Upload profile picture"}<input disabled={busy} type="file" accept="image/png,image/jpeg,image/webp" onChange={async event => {
        const file = event.target.files?.[0]; event.target.value = "";
        if (!file) return;
        const token = ++request.current;
        setBusy(true);
        try { const portrait = await readPortrait(file); if (token === request.current) save({ ...profile, portrait }); }
        catch (error) { if (token === request.current) setMessage(error instanceof Error ? error.message : "Could not read this image."); }
        finally { if (token === request.current) setBusy(false); }
      }} /></label>
      <p className="hint">Square crop · PNG, JPEG or WebP · Up to 16 MB</p>
      <fieldset disabled={busy}><legend>Signature color</legend><div className="profile-swatches">{accents.map((accent, i) => <button type="button" key={accent} aria-label={["Cyan", "Violet", "Rose", "Amber", "Mint"][i]} aria-pressed={profile.accent === accent} style={{ background: accent }} onClick={() => save({ ...profile, accent })} />)}</div></fieldset>
      <button type="button" disabled={!profile.portrait || busy} onClick={() => save({ ...profile, portrait: "" })}>Remove picture</button>
      <p role="status">{message}</p>
    </dialog>
    <style>{`.account-menu>summary .account-avatar{border-color:${profile.accent}}`}</style>
    {profile.portrait && <style>{`.account-menu>summary .account-avatar{font-size:0;background-image:url("${profile.portrait}");background-size:cover;background-position:center}`}</style>}
  </>;
}
