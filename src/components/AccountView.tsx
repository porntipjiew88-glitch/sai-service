import React, { useRef, useState } from 'react';
import { TranslationDict } from '../i18n';
import { AccountProfile, LangCode } from '../types';
import { BrandLogo } from './BrandLogo';

interface AccountViewProps {
  lang: LangCode;
  onChangeLang: (lang: LangCode) => void;
  dict: TranslationDict;
  profile: AccountProfile;
  onSaveProfile: (profile: AccountProfile) => void;
  onExportJson: () => void;
  onImportJson: (jsonText: string) => boolean;
  onResetDemo: () => void;
}

export function AccountView({
  lang,
  onChangeLang,
  dict,
  profile,
  onSaveProfile,
  onExportJson,
  onImportJson,
  onResetDemo,
}: AccountViewProps) {
  const [draft, setDraft] = useState<AccountProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);
  const [importError, setImportError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(draft);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleThemeSelect = (theme: 'light' | 'dark') => {
    const next = { ...draft, theme };
    setDraft(next);
    onSaveProfile(next);
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJson(String(reader.result || ''));
      if (!ok) {
        setImportError('Invalid JSON backup file');
      } else {
        setImportError('');
        setSavedNotice(true);
        window.setTimeout(() => setSavedNotice(false), 2000);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="font-headline text-[22px] sm:text-2xl font-bold text-light-on-surface dark:text-dark-on-surface">
          {dict.accountTitle}
        </h2>
        <p className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {dict.accountSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Profile Form */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-4 shadow-sm flex flex-col gap-3"
        >
          <div className="flex items-center gap-3 pb-3 border-b border-light-surface-container dark:border-dark-outline-variant">
            <BrandLogo className="w-12 h-12 rounded-full object-cover border-2 border-brand-gold shrink-0" />
            <div className="min-w-0">
              <h3 className="font-title text-base font-bold text-light-on-surface dark:text-dark-on-surface truncate">
                {profile.companyNameTh}
              </h3>
              <p className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {profile.displayName} · {profile.email}
              </p>
            </div>
          </div>

          <h4 className="font-title text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
            {dict.profileSection}
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {dict.displayNameLabel}
              </span>
              <input
                type="text"
                value={draft.displayName}
                onChange={(e) => setDraft({ ...draft, displayName: e.target.value })}
                className="min-h-[42px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 text-sm text-light-on-surface dark:text-dark-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {dict.emailLabel}
              </span>
              <input
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                className="min-h-[42px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 text-sm text-light-on-surface dark:text-dark-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {dict.companyPhoneLabel}
              </span>
              <input
                type="text"
                value={draft.companyPhone}
                onChange={(e) => setDraft({ ...draft, companyPhone: e.target.value })}
                className="min-h-[42px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 text-sm text-light-on-surface dark:text-dark-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                {dict.taxIdLabel}
              </span>
              <input
                type="text"
                value={draft.taxId}
                onChange={(e) => setDraft({ ...draft, taxId: e.target.value })}
                className="min-h-[42px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 font-mono text-sm text-light-on-surface dark:text-dark-on-surface"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              {dict.companyAddressLabel}
            </span>
            <input
              type="text"
              value={draft.companyAddress}
              onChange={(e) => setDraft({ ...draft, companyAddress: e.target.value })}
              className="min-h-[42px] rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-3 py-2 text-sm text-light-on-surface dark:text-dark-on-surface"
            />
          </label>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 rounded-xl bg-light-primary hover:bg-light-primary-container text-light-on-primary font-label text-sm font-semibold transition-colors cursor-pointer"
            >
              {dict.saveProfile}
            </button>
            {savedNotice && (
              <span className="font-label text-xs font-semibold text-income dark:text-emerald-400">
                {dict.savedNotice}
              </span>
            )}
          </div>
        </form>

        {/* Preferences & Data Backup */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-4 shadow-sm flex flex-col gap-3">
            <h4 className="font-title text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
              {dict.appearanceSection}
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleThemeSelect('light')}
                className={`min-h-[44px] px-3 py-2 rounded-xl border font-label text-xs font-semibold transition-colors cursor-pointer ${
                  draft.theme === 'light'
                    ? 'border-light-primary bg-light-primary text-light-on-primary'
                    : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                }`}
              >
                {dict.lightMode}
              </button>
              <button
                type="button"
                onClick={() => handleThemeSelect('dark')}
                className={`min-h-[44px] px-3 py-2 rounded-xl border font-label text-xs font-semibold transition-colors cursor-pointer ${
                  draft.theme === 'dark'
                    ? 'border-dark-primary bg-light-primary text-light-on-primary'
                    : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                }`}
              >
                {dict.darkMode}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              {(
                [
                  { id: 'th', label: 'ภาษาไทย' },
                  { id: 'en', label: 'English' },
                  { id: 'mm', label: 'မြန်မာ' },
                ] as const
              ).map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => onChangeLang(l.id)}
                  className={`min-h-[40px] px-2 py-1.5 rounded-xl border font-label text-xs font-semibold transition-colors cursor-pointer ${
                    lang === l.id
                      ? 'border-light-secondary-container bg-light-secondary-container text-light-on-secondary-container'
                      : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </section>

          <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-4 shadow-sm flex flex-col gap-2.5">
            <h4 className="font-title text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
              {dict.dataBackupSection}
            </h4>
            <button
              type="button"
              onClick={onExportJson}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary font-label text-xs font-semibold text-left flex items-center justify-between cursor-pointer"
            >
              <span>{dict.exportBackup}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                download
              </span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary font-label text-xs font-semibold text-left flex items-center justify-between cursor-pointer"
            >
              <span>{dict.importBackup}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                upload
              </span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleFileImport}
              className="hidden"
            />
            {importError && <p className="text-xs text-expense">{importError}</p>}

            <button
              type="button"
              onClick={onResetDemo}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-expense/40 text-expense dark:text-rose-400 hover:bg-expense-container/40 font-label text-xs font-semibold text-left flex items-center justify-between cursor-pointer mt-1"
            >
              <span>{dict.resetDemo}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                restart_alt
              </span>
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
