"use client";

import { useState } from "react";
import { Rocket, Globe, LayoutTemplate, Plus, Trash2, Eye, ArrowUp, ArrowDown, BrainCircuit, Link2, ExternalLink, Upload } from "lucide-react";
import { getSettings, saveSettings, type SiteSettings, type HeaderSettings, type FooterSettings, type LaunchSettings, type AiSettings, type PortalSettings } from "@/lib/settingsData";

export default function AdminSettings() {
  const [settings, setSettings] = useState<SiteSettings>(() => getSettings());

  const updateLaunch = (updates: Partial<LaunchSettings>) => {
    const updated = { ...settings, launch: { ...settings.launch, ...updates } };
    setSettings(updated); saveSettings(updated);
  };

  const updateHeader = (updates: Partial<HeaderSettings>) => {
    const updated = { ...settings, header: { ...settings.header, ...updates } };
    setSettings(updated); saveSettings(updated);
  };

  const updateFooter = (updates: Partial<FooterSettings>) => {
    const updated = { ...settings, footer: { ...settings.footer, ...updates } };
    setSettings(updated); saveSettings(updated);
  };

  const updateAi = (updates: Partial<AiSettings>) => {
    const updated = { ...settings, ai: { ...settings.ai, ...updates } };
    setSettings(updated); saveSettings(updated);
  };

  const updatePortal = (updates: Partial<PortalSettings>) => {
    const updated = { ...settings, portal: { ...settings.portal, ...updates } };
    setSettings(updated); saveSettings(updated);
  };

  const inputCls = "mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none";
  const textareaCls = "mt-1 w-full rounded-lg border border-[#E8DCC8] bg-white px-3 py-2 text-sm text-[#0A1A2F] placeholder:text-slate-400 focus:border-[#00B8A9] focus:outline-none resize-none";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-[#0A1A2F]">Settings</h2>
        <p className="text-sm text-slate-500">Configure launch control, header, footer, and website preferences.</p>
      </div>

      {/* Launch Control */}
      <div className="rounded-xl border border-[#E8DCC8] bg-white p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Rocket size={18} className="text-[#00B8A9]" />
          <h3 className="text-sm font-semibold text-[#0A1A2F]">Launch Control</h3>
        </div>
        <p className="text-xs text-slate-500">Enable a coming soon landing page. When active, visitors will see a branded launch page instead of the main website.</p>
        <div className="flex items-center gap-3 rounded-lg bg-[#F6F4EF]/50 p-3">
          <label className="relative inline-flex cursor-pointer items-center">
            <input type="checkbox" checked={settings.launch.enabled} onChange={(e) => updateLaunch({ enabled: e.target.checked })} className="peer sr-only" />
            <div className="h-6 w-11 rounded-full bg-slate-300 transition-colors peer-checked:bg-[#00B8A9]" />
            <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
          </label>
          <span className="text-sm font-medium text-[#0A1A2F]">{settings.launch.enabled ? "Coming Soon page is ACTIVE" : "Coming Soon page is OFF"}</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-medium text-slate-600">Title</label><input type="text" value={settings.launch.title} onChange={(e) => updateLaunch({ title: e.target.value })} className={inputCls} /></div>
          <div><label className="block text-xs font-medium text-slate-600">Notify Email</label><input type="email" value={settings.launch.notifyEmail} onChange={(e) => updateLaunch({ notifyEmail: e.target.value })} className={inputCls} /></div>
        </div>
        <div><label className="block text-xs font-medium text-slate-600">Subtitle</label><textarea rows={2} value={settings.launch.subtitle} onChange={(e) => updateLaunch({ subtitle: e.target.value })} className={textareaCls} /></div>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" checked={settings.launch.showCountdown} onChange={(e) => updateLaunch({ showCountdown: e.target.checked })} className="h-4 w-4 rounded border-[#E8DCC8] text-[#00B8A9] focus:ring-[#00B8A9]" />
            Show countdown timer
          </label>
          {settings.launch.showCountdown && (
            <div><label className="block text-xs font-medium text-slate-600">Launch Date</label><input type="datetime-local" value={settings.launch.launchDate} onChange={(e) => updateLaunch({ launchDate: e.target.value })} className={inputCls} /></div>
          )}
        </div>
        <div className="flex justify-end">
          <a href="/coming-soon" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-[#00B8A9]/10 px-3 py-1.5 text-xs font-medium text-[#00B8A9] hover:bg-[#00B8A9]/20 transition-colors">
            <Eye size={14} /> Preview Coming Soon Page
          </a>
        </div>
      </div>

      {/* Header */}
      <div className="rounded-xl border border-[#E8DCC8] bg-white p-5 space-y-4">
        <div className="flex items-center gap-2">
          <LayoutTemplate size={18} className="text-[#00B8A9]" />
          <h3 className="text-sm font-semibold text-[#0A1A2F]">Header</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-medium text-slate-600">Logo Text</label><input type="text" value={settings.header.logoText} onChange={(e) => updateHeader({ logoText: e.target.value })} className={inputCls} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block text-xs font-medium text-slate-600">CTA Label</label><input type="text" value={settings.header.ctaLabel} onChange={(e) => updateHeader({ ctaLabel: e.target.value })} className={inputCls} /></div>
            <div><label className="block text-xs font-medium text-slate-600">CTA Link</label><input type="text" value={settings.header.ctaHref} onChange={(e) => updateHeader({ ctaHref: e.target.value })} className={inputCls} /></div>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-600">Logo Image</label>
            <div className="mt-1 flex items-center gap-3">
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#E8DCC8] bg-white px-4 py-2 text-sm text-[#0A1A2F] hover:bg-[#F6F4EF] transition-colors">
                <Upload size={16} className="text-[#00B8A9]" />
                {settings.header.logoImage ? "Change Logo" : "Upload Logo"}
                <input type="file" accept="image/*" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onloadend = () => updateHeader({ logoImage: reader.result as string }); reader.readAsDataURL(file); }} />
              </label>
              {settings.header.logoImage && (
                <><img src={settings.header.logoImage} alt="Logo preview" className="h-8 w-8 rounded-lg object-cover border border-[#E8DCC8]" /><button onClick={() => updateHeader({ logoImage: "" })} className="text-xs text-red-500 hover:text-red-600">Remove</button></>
              )}
            </div>
            <p className="mt-1 text-[10px] text-slate-400">Replaces the grid icon when set. Text logo is kept.</p>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600">Favicon</label>
            <div className="mt-1 flex items-center gap-3">
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#E8DCC8] bg-white px-4 py-2 text-sm text-[#0A1A2F] hover:bg-[#F6F4EF] transition-colors">
                <Upload size={16} className="text-[#00B8A9]" />
                {settings.header.favicon ? "Change Favicon" : "Upload Favicon"}
                <input type="file" accept="image/*" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onloadend = () => updateHeader({ favicon: reader.result as string }); reader.readAsDataURL(file); }} />
              </label>
              {settings.header.favicon && (
                <><img src={settings.header.favicon} alt="Favicon preview" className="h-6 w-6 rounded object-cover border border-[#E8DCC8]" /><button onClick={() => updateHeader({ favicon: "" })} className="text-xs text-red-500 hover:text-red-600">Remove</button></>
              )}
            </div>
            <p className="mt-1 text-[10px] text-slate-400">Shown in the browser tab.</p>
          </div>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-medium text-slate-600">Navigation Links</label>
            <button onClick={() => updateHeader({ navLinks: [...settings.header.navLinks, { label: "New Link", href: "/" }] })} className="inline-flex items-center gap-1 rounded-lg bg-[#00B8A9]/10 px-2 py-1 text-xs font-medium text-[#00B8A9] hover:bg-[#00B8A9]/20"><Plus size={12} /> Add</button>
          </div>
          <div className="space-y-2">{settings.header.navLinks.map((link, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="flex flex-col gap-0.5">
                <button onClick={() => { if (i === 0) return; const arr = [...settings.header.navLinks]; [arr[i-1], arr[i]] = [arr[i], arr[i-1]]; updateHeader({ navLinks: arr }); }} className="rounded p-0.5 text-slate-400 hover:bg-[#F6F4EF] hover:text-[#0A1A2F]" title="Move up"><ArrowUp size={12} /></button>
                <button onClick={() => { if (i === settings.header.navLinks.length - 1) return; const arr = [...settings.header.navLinks]; [arr[i], arr[i+1]] = [arr[i+1], arr[i]]; updateHeader({ navLinks: arr }); }} className="rounded p-0.5 text-slate-400 hover:bg-[#F6F4EF] hover:text-[#0A1A2F]" title="Move down"><ArrowDown size={12} /></button>
              </div>
              <input type="text" value={link.label} onChange={(e) => { const arr = [...settings.header.navLinks]; arr[i] = { ...arr[i], label: e.target.value }; updateHeader({ navLinks: arr }); }} placeholder="Label" className="flex-1 rounded-md border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" />
              <input type="text" value={link.href} onChange={(e) => { const arr = [...settings.header.navLinks]; arr[i] = { ...arr[i], href: e.target.value }; updateHeader({ navLinks: arr }); }} placeholder="URL" className="flex-1 rounded-md border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" />
              <button onClick={() => updateHeader({ navLinks: settings.header.navLinks.filter((_, idx) => idx !== i) })} className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500"><Trash2 size={14} /></button>
            </div>
          ))}</div>
        </div>
      </div>

      {/* Footer */}
      <div className="rounded-xl border border-[#E8DCC8] bg-white p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Globe size={18} className="text-[#00B8A9]" />
          <h3 className="text-sm font-semibold text-[#0A1A2F]">Footer</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-medium text-slate-600">Tagline</label><input type="text" value={settings.footer.tagline} onChange={(e) => updateFooter({ tagline: e.target.value })} className={inputCls} /></div>
          <div><label className="block text-xs font-medium text-slate-600">Copyright</label><input type="text" value={settings.footer.copyright} onChange={(e) => updateFooter({ copyright: e.target.value })} className={inputCls} /></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-medium text-slate-600">Email</label><input type="text" value={settings.footer.email} onChange={(e) => updateFooter({ email: e.target.value })} className={inputCls} /></div>
          <div><label className="block text-xs font-medium text-slate-600">Phone</label><input type="text" value={settings.footer.phone} onChange={(e) => updateFooter({ phone: e.target.value })} className={inputCls} /></div>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-medium text-slate-600">Social Links</label>
            <button onClick={() => updateFooter({ socials: [...settings.footer.socials, { platform: "Twitter", url: "" }] })} className="inline-flex items-center gap-1 rounded-lg bg-[#00B8A9]/10 px-2 py-1 text-xs font-medium text-[#00B8A9] hover:bg-[#00B8A9]/20"><Plus size={12} /> Add</button>
          </div>
          <div className="space-y-2">{settings.footer.socials.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <input type="text" value={s.platform} onChange={(e) => { const arr = [...settings.footer.socials]; arr[i] = { ...arr[i], platform: e.target.value }; updateFooter({ socials: arr }); }} placeholder="Platform" className="w-32 rounded-md border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" />
              <input type="text" value={s.url} onChange={(e) => { const arr = [...settings.footer.socials]; arr[i] = { ...arr[i], url: e.target.value }; updateFooter({ socials: arr }); }} placeholder="URL" className="flex-1 rounded-md border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" />
              <button onClick={() => updateFooter({ socials: settings.footer.socials.filter((_, idx) => idx !== i) })} className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500"><Trash2 size={14} /></button>
            </div>
          ))}</div>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-medium text-slate-600">Footer Links</label>
            <button onClick={() => updateFooter({ links: [...settings.footer.links, { label: "New Link", href: "/" }] })} className="inline-flex items-center gap-1 rounded-lg bg-[#00B8A9]/10 px-2 py-1 text-xs font-medium text-[#00B8A9] hover:bg-[#00B8A9]/20"><Plus size={12} /> Add</button>
          </div>
          <div className="space-y-2">{settings.footer.links.map((link, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="flex flex-col gap-0.5">
                <button onClick={() => { if (i === 0) return; const arr = [...settings.footer.links]; [arr[i-1], arr[i]] = [arr[i], arr[i-1]]; updateFooter({ links: arr }); }} className="rounded p-0.5 text-slate-400 hover:bg-[#F6F4EF] hover:text-[#0A1A2F]" title="Move up"><ArrowUp size={12} /></button>
                <button onClick={() => { if (i === settings.footer.links.length - 1) return; const arr = [...settings.footer.links]; [arr[i], arr[i+1]] = [arr[i+1], arr[i]]; updateFooter({ links: arr }); }} className="rounded p-0.5 text-slate-400 hover:bg-[#F6F4EF] hover:text-[#0A1A2F]" title="Move down"><ArrowDown size={12} /></button>
              </div>
              <input type="text" value={link.label} onChange={(e) => { const arr = [...settings.footer.links]; arr[i] = { ...arr[i], label: e.target.value }; updateFooter({ links: arr }); }} placeholder="Label" className="flex-1 rounded-md border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" />
              <input type="text" value={link.href} onChange={(e) => { const arr = [...settings.footer.links]; arr[i] = { ...arr[i], href: e.target.value }; updateFooter({ links: arr }); }} placeholder="URL" className="flex-1 rounded-md border border-[#E8DCC8] bg-white px-3 py-1.5 text-xs text-[#0A1A2F] focus:border-[#00B8A9] focus:outline-none" />
              <button onClick={() => updateFooter({ links: settings.footer.links.filter((_, idx) => idx !== i) })} className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500"><Trash2 size={14} /></button>
            </div>
          ))}</div>
        </div>
      </div>

      {/* AI Keys */}
      <div className="rounded-xl border border-[#E8DCC8] bg-white p-5 space-y-4">
        <div className="flex items-center gap-2">
          <BrainCircuit size={18} className="text-[#00B8A9]" />
          <h3 className="text-sm font-semibold text-[#0A1A2F]">AI Configuration</h3>
        </div>
        <p className="text-xs text-slate-500">Add API keys for AI-powered content generation and insights. Keys are stored locally in your browser.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-medium text-slate-600">OpenAI API Key</label><input type="password" value={settings.ai.openAiKey} onChange={(e) => updateAi({ openAiKey: e.target.value })} placeholder="sk-..." className={inputCls} /></div>
          <div><label className="block text-xs font-medium text-slate-600">Anthropic API Key</label><input type="password" value={settings.ai.anthropicKey} onChange={(e) => updateAi({ anthropicKey: e.target.value })} placeholder="sk-ant-..." className={inputCls} /></div>
          <div><label className="block text-xs font-medium text-slate-600">Gemini API Key</label><input type="password" value={settings.ai.geminiKey} onChange={(e) => updateAi({ geminiKey: e.target.value })} placeholder="AI..." className={inputCls} /></div>
          <div><label className="block text-xs font-medium text-slate-600">Preferred Provider</label><select value={settings.ai.preferredProvider} onChange={(e) => updateAi({ preferredProvider: e.target.value as AiSettings["preferredProvider"] })} className={`${inputCls} bg-white`}><option value="openai">OpenAI</option><option value="anthropic">Anthropic</option><option value="gemini">Gemini</option></select></div>
        </div>
      </div>

      {/* Portal Link */}
      <div className="rounded-xl border border-[#E8DCC8] bg-white p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Link2 size={18} className="text-[#00B8A9]" />
          <h3 className="text-sm font-semibold text-[#0A1A2F]">Pocket Size Portal</h3>
        </div>
        <p className="text-xs text-slate-500">Link this website to your main Pocket Size portal for user account sync and cross-navigation.</p>
        <div className="flex items-center gap-3 rounded-lg bg-[#F6F4EF]/50 p-3">
          <label className="relative inline-flex cursor-pointer items-center">
            <input type="checkbox" checked={settings.portal.enablePortalLink} onChange={(e) => updatePortal({ enablePortalLink: e.target.checked })} className="peer sr-only" />
            <div className="h-6 w-11 rounded-full bg-slate-300 transition-colors peer-checked:bg-[#00B8A9]" />
            <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
          </label>
          <span className="text-sm font-medium text-[#0A1A2F]">{settings.portal.enablePortalLink ? "Portal link is ACTIVE" : "Portal link is OFF"}</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="block text-xs font-medium text-slate-600">Portal URL</label><input type="text" value={settings.portal.portalUrl} onChange={(e) => updatePortal({ portalUrl: e.target.value })} placeholder="https://app.pocketsize.ng" className={inputCls} /></div>
          <div><label className="block text-xs font-medium text-slate-600">Portal API Key</label><input type="password" value={settings.portal.portalApiKey} onChange={(e) => updatePortal({ portalApiKey: e.target.value })} placeholder="For cross-site authentication" className={inputCls} /></div>
        </div>
        {settings.portal.enablePortalLink && settings.portal.portalUrl && (
          <a href={settings.portal.portalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-[#00B8A9]/10 px-3 py-1.5 text-xs font-medium text-[#00B8A9] hover:bg-[#00B8A9]/20 transition-colors">
            <ExternalLink size={12} /> Open Portal
          </a>
        )}
      </div>
    </div>
  );
}
