import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Stethoscope,
  Briefcase,
  Building2,
  Award,
  Camera,
  Users,
  Plus,
  Edit3,
  Trash2,
  ArrowUp,
  ArrowDown,
  Save,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Search,
  Upload,
  X,
  ZoomIn,
  Globe2,
  ShieldCheck,
  Handshake,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  siteCmsStore,
  CmsCredibilityConfig,
  CMS_UPDATED_EVENT,
  DEFAULT_CMS_STATE,
  ExecutiveLeaderRecord,
  EcosystemSubsidiaryRecord,
} from '../../../lib/siteCmsStore';
import {
  CongressReport,
  ProjectRecord,
  TrustedClient,
  ClientCategory,
  OfficialLicense,
  InstitutionalSeal,
  GalleryPhoto,
  ExecutiveStat,
} from '../../../content/credibility';
import { DocumentLightboxModal, LightboxItem } from '../../trust/DocumentLightboxModal';

interface CredibilityCmsEditorProps {
  onNavigate?: (path: string) => void;
}

type CredibilitySubTab =
  | 'scientific_events'
  | 'projects'
  | 'clients'
  | 'licenses'
  | 'gallery'
  | 'overview';

type ProjectSubGroup = 'international' | 'national' | 'ongoing';

const CLIENT_CATEGORY_LABELS: Record<Exclude<ClientCategory, 'all'>, string> = {
  health: 'سلامت و کلینیک‌ها',
  brands: 'پلتفرم‌ها و برندهای ملی',
  home_industry: 'صنعت و دکوراسیون',
};

const LICENSE_CATEGORIES: OfficialLicense['category'][] = [
  'تجاری و صادراتی',
  'دیپلماتیک و دولتی',
  'صنفی و گردشگری',
  'بانکی و بیمه‌ای',
];

async function readCompressedImageFile(
  file: File,
  maxDim = 1100,
  preservePng = false
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('خطا در خواندن فایل تصویر'));
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width || maxDim, img.height || maxDim));
        if (scale === 1 && file.size < 180 * 1024) {
          resolve(dataUrl);
          return;
        }
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        const ctx = canvas.getContext('2d');
        canvas.height = Math.max(1, Math.round(img.height * scale));
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const isPng = preservePng || file.type === 'image/png';
        const output = isPng
          ? canvas.toDataURL('image/png')
          : canvas.toDataURL('image/jpeg', 0.82);
        resolve(output);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

const nowFa = () => new Date().toLocaleDateString('fa-IR');

function reorderArray<T>(list: T[], index: number, direction: 'up' | 'down'): T[] {
  const target = direction === 'up' ? index - 1 : index + 1;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  const temp = copy[index];
  copy[index] = copy[target];
  copy[target] = temp;
  return copy;
}

function reorderVisibleArray<T extends { isDeleted?: boolean }>(
  fullList: T[],
  visibleIndex: number,
  direction: 'up' | 'down'
): T[] {
  const visible = fullList.filter((item) => !item.isDeleted);
  const deleted = fullList.filter((item) => item.isDeleted);
  return [...reorderArray(visible, visibleIndex, direction), ...deleted];
}

interface ImageFieldInputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  maxDim?: number;
  preservePng?: boolean;
  containPreview?: boolean;
}

const ImageFieldInput: React.FC<ImageFieldInputProps> = ({
  label,
  value,
  onChange,
  placeholder = '/mahaam-assets/...',
  maxDim = 1100,
  preservePng = false,
  containPreview = false,
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const encoded = await readCompressedImageFile(file, maxDim, preservePng);
      onChange(encoded);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold text-[#0C2340]">{label}</label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          dir="ltr"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 px-3 py-2 text-xs font-mono border border-slate-300 rounded-xl bg-white focus:outline-none focus:border-[#3658B6]"
        />
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0C2340] text-xs font-semibold border border-slate-300 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
        >
          <Upload className="w-3.5 h-3.5 text-[#3658B6]" />
          <span>{uploading ? 'در حال پردازش...' : 'آپلود تصویر'}</span>
        </button>
      </div>
      {value && (
        <div className="h-24 w-40 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center p-1">
          <img
            src={value}
            alt="پیش‌نمایش تصویر"
            className={
              containPreview
                ? 'max-h-full max-w-full object-contain'
                : 'w-full h-full object-cover rounded-lg'
            }
          />
        </div>
      )}
    </div>
  );
};

export const CredibilityCmsEditor: React.FC<CredibilityCmsEditorProps> = ({ onNavigate }) => {
  const [credibility, setCredibility] = useState<CmsCredibilityConfig>(() =>
    siteCmsStore.getCredibility()
  );
  const [subTab, setSubTab] = useState<CredibilitySubTab>('scientific_events');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Lightbox preview inside CMS
  const [previewItems, setPreviewItems] = useState<LightboxItem[]>([]);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  // Inline delete confirmation key (e.g. "event:cong-spine")
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);

  // 1. Scientific Events state
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [eventForm, setEventForm] = useState<CongressReport>({
    id: '',
    edition: '',
    title: '',
    organizer: '',
    venue: '',
    summary: '',
    image: '',
  });
  const [formError, setFormError] = useState<string | null>(null);

  // 2. Projects state
  const [projectGroup, setProjectGroup] = useState<ProjectSubGroup>('international');
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [projectModalTarget, setProjectModalTarget] = useState<'international' | 'national'>('international');
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState<ProjectRecord>({
    id: '',
    title: '',
    date: '',
    participants: '',
    location: '',
    scope: '',
  });
  const [newPartnerInput, setNewPartnerInput] = useState('');
  const [newActiveCountryInput, setNewActiveCountryInput] = useState('');
  const [newNegotiatingRegionInput, setNewNegotiatingRegionInput] = useState('');

  // 3. Trusted Clients state
  const [clientSearch, setClientSearch] = useState('');
  const [clientCatFilter, setClientCatFilter] = useState<ClientCategory>('all');
  const [clientModalOpen, setClientModalOpen] = useState(false);
  const [editingClientId, setEditingClientId] = useState<string | null>(null);
  const [clientForm, setClientForm] = useState<TrustedClient>({
    id: '',
    name: '',
    category: 'health',
    categoryLabel: CLIENT_CATEGORY_LABELS.health,
    image: '',
  });

  // 4. Licenses & Seals state
  const [licenseCatFilter, setLicenseCatFilter] = useState<'همه' | OfficialLicense['category']>('همه');
  const [licenseModalOpen, setLicenseModalOpen] = useState(false);
  const [editingLicenseId, setEditingLicenseId] = useState<string | null>(null);
  const [licenseForm, setLicenseForm] = useState<OfficialLicense>({
    id: '',
    title: '',
    authority: '',
    category: 'تجاری و صادراتی',
    context: '',
    image: '',
  });
  const [sealModalOpen, setSealModalOpen] = useState(false);
  const [editingSealId, setEditingSealId] = useState<string | null>(null);
  const [sealForm, setSealForm] = useState<InstitutionalSeal>({
    id: '',
    title: '',
    subtitle: '',
    image: '',
  });

  // 5. Delegation Gallery state
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [galleryForm, setGalleryForm] = useState<GalleryPhoto>({
    id: '',
    title: '',
    region: '',
    image: '',
  });

  // 6. Overview (Stats / Leadership / Subsidiaries) state
  const [statModalOpen, setStatModalOpen] = useState(false);
  const [editingStatIdx, setEditingStatIdx] = useState<number | null>(null);
  const [statForm, setStatForm] = useState<ExecutiveStat>({ value: '', label: '', sublabel: '' });

  const [leaderModalOpen, setLeaderModalOpen] = useState(false);
  const [editingLeaderIdx, setEditingLeaderIdx] = useState<number | null>(null);
  const [leaderForm, setLeaderForm] = useState<ExecutiveLeaderRecord>({ name: '', role: '', bio: '' });

  const [subModalOpen, setSubModalOpen] = useState(false);
  const [editingSubIdx, setEditingSubIdx] = useState<number | null>(null);
  const [subForm, setSubForm] = useState<EcosystemSubsidiaryRecord>({ title: '', authority: '', desc: '' });

  useEffect(() => {
    const sync = () => setCredibility(siteCmsStore.getCredibility());
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4000);
  };

  const commitCredibility = (next: CmsCredibilityConfig, successMsg = 'تغییرات با موفقیت ذخیره و در سایت اعمال شد.') => {
    setCredibility(next);
    const res = siteCmsStore.updateCredibility(next);
    if (!res.ok && res.error) {
      showToast('error', res.error);
    } else {
      showToast('success', successMsg);
    }
    setConfirmDeleteKey(null);
  };

  const handleResetCredibilitySection = () => {
    const defaults: CmsCredibilityConfig = JSON.parse(JSON.stringify(DEFAULT_CMS_STATE.credibility));
    commitCredibility(defaults, 'تمامی بخش‌های اعتبارسنجی، رویدادها، پروژه‌ها و مشتریان به حالت پیش‌فرض بازنشانی شد.');
    setConfirmReset(false);
  };

  const anchorByTab: Record<CredibilitySubTab, string> = {
    scientific_events: '/about#scientific-events',
    projects: '/about#projects-archive',
    clients: '/about#trusted-clients',
    licenses: '/about#official-licenses',
    gallery: '/about#delegation-gallery',
    overview: '/about',
  };

  const toggleHiddenString = (
    group: 'ongoingPartnerships' | 'activeContracts' | 'negotiatingRegions',
    value: string
  ) => {
    const key = `${group}::${value}`;
    const current = credibility.hiddenStrings || [];
    const exists = current.includes(key);
    const nextHidden = exists ? current.filter((k) => k !== key) : [...current, key];
    commitCredibility(
      { ...credibility, hiddenStrings: nextHidden },
      exists ? 'مورد دوباره در سایت نمایش داده می‌شود.' : 'مورد در سایت مخفی شد.'
    );
  };

  const softDeleteString = (
    group: 'ongoingPartnerships' | 'activeContracts' | 'negotiatingRegions',
    value: string,
    idx: number
  ) => {
    const trashedEntry = {
      id: `str_${Date.now()}_${idx}`,
      group,
      value,
      deletedAt: nowFa(),
    };
    const nextTrashed = [...(credibility.trashedStrings || []), trashedEntry];
    const nextHidden = (credibility.hiddenStrings || []).filter((k) => k !== `${group}::${value}`);
    if (group === 'ongoingPartnerships') {
      commitCredibility(
        {
          ...credibility,
          ongoingPartnerships: credibility.ongoingPartnerships.filter((_, i) => i !== idx),
          hiddenStrings: nextHidden,
          trashedStrings: nextTrashed,
        },
        'به سطل آشغال منتقل شد و قابل بازیابی است.'
      );
    } else if (group === 'activeContracts') {
      commitCredibility(
        {
          ...credibility,
          internationalCommitments: {
            ...credibility.internationalCommitments,
            activeContracts: credibility.internationalCommitments.activeContracts.filter((_, i) => i !== idx),
          },
          hiddenStrings: nextHidden,
          trashedStrings: nextTrashed,
        },
        'به سطل آشغال منتقل شد و قابل بازیابی است.'
      );
    } else {
      commitCredibility(
        {
          ...credibility,
          internationalCommitments: {
            ...credibility.internationalCommitments,
            negotiatingRegions: credibility.internationalCommitments.negotiatingRegions.filter(
              (_, i) => i !== idx
            ),
          },
          hiddenStrings: nextHidden,
          trashedStrings: nextTrashed,
        },
        'به سطل آشغال منتقل شد و قابل بازیابی است.'
      );
    }
  };

  // Visible active collections (excluding soft-deleted items)
  const visibleEvents = useMemo(
    () => credibility.scientificEvents.filter((e) => !e.isDeleted),
    [credibility.scientificEvents]
  );
  const visibleIntlProjects = useMemo(
    () => credibility.completedInternationalProjects.filter((p) => !p.isDeleted),
    [credibility.completedInternationalProjects]
  );
  const visibleNatProjects = useMemo(
    () => credibility.completedNationalProjects.filter((p) => !p.isDeleted),
    [credibility.completedNationalProjects]
  );
  const visibleClientsAll = useMemo(
    () => credibility.trustedClients.filter((c) => !c.isDeleted),
    [credibility.trustedClients]
  );
  const visibleLicensesAll = useMemo(
    () => credibility.officialLicenses.filter((l) => !l.isDeleted),
    [credibility.officialLicenses]
  );
  const visibleSeals = useMemo(
    () => credibility.institutionalSeals.filter((s) => !s.isDeleted),
    [credibility.institutionalSeals]
  );
  const visibleGallery = useMemo(
    () => credibility.delegationGallery.filter((g) => !g.isDeleted),
    [credibility.delegationGallery]
  );
  const visibleStats = useMemo(
    () => credibility.executiveStats.filter((s) => !s.isDeleted),
    [credibility.executiveStats]
  );
  const visibleSubsidiaries = useMemo(
    () => credibility.ecosystemSubsidiaries.filter((s) => !s.isDeleted),
    [credibility.ecosystemSubsidiaries]
  );
  const visibleLeadership = useMemo(
    () => credibility.executiveLeadership.filter((l) => !l.isDeleted),
    [credibility.executiveLeadership]
  );

  // Filtered lists
  const filteredClients = useMemo(() => {
    const q = clientSearch.trim().toLowerCase();
    return visibleClientsAll.filter((c) => {
      const matchCat = clientCatFilter === 'all' || c.category === clientCatFilter;
      const matchSearch =
        !q || c.name.toLowerCase().includes(q) || c.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [visibleClientsAll, clientSearch, clientCatFilter]);

  const filteredLicenses = useMemo(() => {
    if (licenseCatFilter === 'همه') return visibleLicensesAll;
    return visibleLicensesAll.filter((l) => l.category === licenseCatFilter);
  }, [visibleLicensesAll, licenseCatFilter]);

  // -------------------------------------------------------------------------
  // HANDLERS: 1. SCIENTIFIC EVENTS
  // -------------------------------------------------------------------------
  const openAddEvent = () => {
    setEditingEventId(null);
    setFormError(null);
    setEventForm({
      id: `cong-${Date.now()}`,
      edition: '',
      title: '',
      organizer: '',
      venue: '',
      summary: '',
      image: '/mahaam-assets/gallery/congress-01.jpg',
    });
    setEventModalOpen(true);
  };

  const openEditEvent = (ev: CongressReport) => {
    setEditingEventId(ev.id);
    setFormError(null);
    setEventForm({ ...ev });
    setEventModalOpen(true);
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventForm.title.trim() || !eventForm.edition.trim()) {
      setFormError('لطفاً دوره برگزاری و عنوان رویداد علمی را وارد نمایید.');
      return;
    }
    const clean: CongressReport = {
      ...eventForm,
      id: editingEventId || eventForm.id || `cong-${Date.now()}`,
      edition: eventForm.edition.trim(),
      title: eventForm.title.trim(),
      organizer: eventForm.organizer.trim(),
      venue: eventForm.venue.trim(),
      summary: eventForm.summary.trim(),
      image: eventForm.image.trim() || '/mahaam-assets/gallery/congress-01.jpg',
    };
    const nextList = editingEventId
      ? credibility.scientificEvents.map((item) => (item.id === editingEventId ? clean : item))
      : [clean, ...credibility.scientificEvents];
    commitCredibility({ ...credibility, scientificEvents: nextList });
    setEventModalOpen(false);
  };

  // -------------------------------------------------------------------------
  // HANDLERS: 2. PROJECTS & ONGOING MOUs
  // -------------------------------------------------------------------------
  const openAddProject = (target: 'international' | 'national') => {
    setProjectModalTarget(target);
    setEditingProjectId(null);
    setFormError(null);
    setProjectForm({
      id: `${target === 'international' ? 'intl' : 'nat'}-${Date.now()}`,
      title: '',
      date: '',
      participants: '',
      location: '',
      scope: '',
    });
    setProjectModalOpen(true);
  };

  const openEditProject = (target: 'international' | 'national', proj: ProjectRecord) => {
    setProjectModalTarget(target);
    setEditingProjectId(proj.id);
    setFormError(null);
    setProjectForm({ ...proj });
    setProjectModalOpen(true);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title.trim()) {
      setFormError('لطفاً عنوان پروژه را وارد کنید.');
      return;
    }
    const clean: ProjectRecord = {
      ...projectForm,
      id: editingProjectId || projectForm.id || `proj-${Date.now()}`,
      title: projectForm.title.trim(),
      date: projectForm.date.trim(),
      participants: projectForm.participants.trim(),
      location: projectForm.location.trim(),
      scope: projectForm.scope.trim(),
    };
    const field =
      projectModalTarget === 'international'
        ? 'completedInternationalProjects'
        : 'completedNationalProjects';
    const currentList = credibility[field];
    const nextList = editingProjectId
      ? currentList.map((p) => (p.id === editingProjectId ? clean : p))
      : [clean, ...currentList];
    commitCredibility({ ...credibility, [field]: nextList });
    setProjectModalOpen(false);
  };

  // -------------------------------------------------------------------------
  // HANDLERS: 3. TRUSTED CLIENTS
  // -------------------------------------------------------------------------
  const openAddClient = () => {
    setEditingClientId(null);
    setFormError(null);
    setClientForm({
      id: `client-${Date.now()}`,
      name: '',
      category: 'health',
      categoryLabel: CLIENT_CATEGORY_LABELS.health,
      image: '/site_logo.png',
    });
    setClientModalOpen(true);
  };

  const openEditClient = (client: TrustedClient) => {
    setEditingClientId(client.id);
    setFormError(null);
    setClientForm({ ...client });
    setClientModalOpen(true);
  };

  const handleSaveClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientForm.name.trim()) {
      setFormError('لطفاً نام سازمان یا مرکز طرف قرارداد را وارد نمایید.');
      return;
    }
    const clean: TrustedClient = {
      ...clientForm,
      id: editingClientId || clientForm.id || `client-${Date.now()}`,
      name: clientForm.name.trim(),
      categoryLabel: clientForm.categoryLabel.trim() || CLIENT_CATEGORY_LABELS[clientForm.category],
      image: clientForm.image.trim() || '/site_logo.png',
    };
    const nextList = editingClientId
      ? credibility.trustedClients.map((c) => (c.id === editingClientId ? clean : c))
      : [clean, ...credibility.trustedClients];
    commitCredibility({ ...credibility, trustedClients: nextList });
    setClientModalOpen(false);
  };

  // -------------------------------------------------------------------------
  // HANDLERS: 4. LICENSES & SEALS
  // -------------------------------------------------------------------------
  const openAddLicense = () => {
    setEditingLicenseId(null);
    setFormError(null);
    setLicenseForm({
      id: `lic-${Date.now()}`,
      title: '',
      authority: '',
      category: 'تجاری و صادراتی',
      context: '',
      image: '/mahaam-assets/licenses/lic-tpo-general.jpg',
    });
    setLicenseModalOpen(true);
  };

  const openEditLicense = (lic: OfficialLicense) => {
    setEditingLicenseId(lic.id);
    setFormError(null);
    setLicenseForm({ ...lic });
    setLicenseModalOpen(true);
  };

  const handleSaveLicense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!licenseForm.title.trim() || !licenseForm.authority.trim()) {
      setFormError('لطفاً عنوان مجوز و نهاد صادرکننده را وارد نمایید.');
      return;
    }
    const clean: OfficialLicense = {
      ...licenseForm,
      id: editingLicenseId || licenseForm.id || `lic-${Date.now()}`,
      title: licenseForm.title.trim(),
      authority: licenseForm.authority.trim(),
      context: licenseForm.context.trim(),
      image: licenseForm.image.trim() || '/mahaam-assets/licenses/lic-tpo-general.jpg',
    };
    const nextList = editingLicenseId
      ? credibility.officialLicenses.map((l) => (l.id === editingLicenseId ? clean : l))
      : [clean, ...credibility.officialLicenses];
    commitCredibility({ ...credibility, officialLicenses: nextList });
    setLicenseModalOpen(false);
  };

  const openAddSeal = () => {
    setEditingSealId(null);
    setFormError(null);
    setSealForm({
      id: `seal-${Date.now()}`,
      title: '',
      subtitle: '',
      image: '/mahaam-assets/seals/seal-ministry-tourism.png',
      href: '/about#official-licenses',
    });
    setSealModalOpen(true);
  };

  const openEditSeal = (seal: InstitutionalSeal) => {
    setEditingSealId(seal.id);
    setFormError(null);
    setSealForm({ ...seal, href: seal.href || '/about#official-licenses' });
    setSealModalOpen(true);
  };

  const handleSaveSeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sealForm.title.trim()) {
      setFormError('لطفاً عنوان نشان یا نماد رسمی را وارد کنید.');
      return;
    }
    const clean: InstitutionalSeal = {
      ...sealForm,
      id: editingSealId || sealForm.id || `seal-${Date.now()}`,
      title: sealForm.title.trim(),
      subtitle: sealForm.subtitle.trim(),
      image: sealForm.image.trim() || '/mahaam-assets/seals/seal-enamad.png',
      href: sealForm.href?.trim() || '/about#official-licenses',
    };
    const nextList = editingSealId
      ? credibility.institutionalSeals.map((s) => (s.id === editingSealId ? clean : s))
      : [...credibility.institutionalSeals, clean];
    commitCredibility({ ...credibility, institutionalSeals: nextList });
    setSealModalOpen(false);
  };

  // -------------------------------------------------------------------------
  // HANDLERS: 5. DELEGATION GALLERY
  // -------------------------------------------------------------------------
  const openAddGallery = () => {
    setEditingGalleryId(null);
    setFormError(null);
    setGalleryForm({
      id: `gal-${Date.now()}`,
      title: '',
      region: '',
      image: '/mahaam-assets/gallery/delegation-01.jpg',
    });
    setGalleryModalOpen(true);
  };

  const openEditGallery = (photo: GalleryPhoto) => {
    setEditingGalleryId(photo.id);
    setFormError(null);
    setGalleryForm({ ...photo });
    setGalleryModalOpen(true);
  };

  const handleSaveGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.title.trim() || !galleryForm.region.trim()) {
      setFormError('لطفاً عنوان تصویر و شهر/کشور مأموریت را وارد کنید.');
      return;
    }
    const clean: GalleryPhoto = {
      ...galleryForm,
      id: editingGalleryId || galleryForm.id || `gal-${Date.now()}`,
      title: galleryForm.title.trim(),
      region: galleryForm.region.trim(),
      image: galleryForm.image.trim() || '/mahaam-assets/gallery/delegation-01.jpg',
    };
    const nextList = editingGalleryId
      ? credibility.delegationGallery.map((g) => (g.id === editingGalleryId ? clean : g))
      : [clean, ...credibility.delegationGallery];
    commitCredibility({ ...credibility, delegationGallery: nextList });
    setGalleryModalOpen(false);
  };

  // -------------------------------------------------------------------------
  // SUB-TAB METADATA
  // -------------------------------------------------------------------------
  const subTabs: { id: CredibilitySubTab; label: string; count: number; icon: React.ReactNode }[] = [
    {
      id: 'scientific_events',
      label: 'حضور مستند در رویدادهای علمی',
      count: visibleEvents.length,
      icon: <Stethoscope className="w-4 h-4 text-emerald-600" />,
    },
    {
      id: 'projects',
      label: 'برخی از پروژه‌های انجام‌شده',
      count: visibleIntlProjects.length + visibleNatProjects.length,
      icon: <Briefcase className="w-4 h-4 text-[#3658B6]" />,
    },
    {
      id: 'clients',
      label: 'شبکه مراکز و سازمان‌های طرف قرارداد',
      count: visibleClientsAll.length,
      icon: <Building2 className="w-4 h-4 text-sky-600" />,
    },
    {
      id: 'licenses',
      label: 'مجوزها و تأییدیه‌ها',
      count: visibleLicensesAll.length + visibleSeals.length,
      icon: <Award className="w-4 h-4 text-amber-600" />,
    },
    {
      id: 'gallery',
      label: 'گزارش تصویری مأموریت‌های بین‌المللی',
      count: visibleGallery.length,
      icon: <Camera className="w-4 h-4 text-purple-600" />,
    },
    {
      id: 'overview',
      label: 'آمارها، تیم مدیریتی و زیرمجموعه‌ها',
      count: visibleStats.length + visibleLeadership.length + visibleSubsidiaries.length,
      icon: <Users className="w-4 h-4 text-slate-600" />,
    },
  ];

  const renderConfirmDelete = (key: string, onConfirm: () => void) => {
    if (confirmDeleteKey === key) {
      return (
        <div className="inline-flex items-center gap-1 bg-red-50 border border-red-200 rounded-lg px-2 py-1">
          <button
            type="button"
            onClick={onConfirm}
            className="text-[11px] font-bold text-red-700 hover:underline cursor-pointer whitespace-nowrap"
          >
            تأیید حذف
          </button>
          <span className="text-slate-300">|</span>
          <button
            type="button"
            onClick={() => setConfirmDeleteKey(null)}
            className="text-[11px] text-slate-600 hover:underline cursor-pointer whitespace-nowrap"
          >
            انصراف
          </button>
        </div>
      );
    }
    return (
      <button
        type="button"
        onClick={() => setConfirmDeleteKey(key)}
        title="حذف"
        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    );
  };

  return (
    <div className="space-y-6 text-right">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-[#BAC3CE]/50 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-[#0C2340]">
            مدیریت بخش‌های اعتبارسنجی، رویدادهای علمی، پروژه‌ها و مشتریان
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            تمامی تغییرات در نوار رویدادهای صفحه اصلی، بخش کارنامه، صفحه درباره گروه مهام، صفحه تجربه‌ها و نمادهای فوتر به‌صورت آنی اعمال و در پشتیبان JSON سامانه ذخیره می‌شود.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate(anchorByTab[subTab])}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F8F6F1] hover:bg-slate-200 text-[#0C2340] border border-[#BAC3CE] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#3658B6]" />
              <span>مشاهده این بخش در سایت</span>
            </button>
          )}

          {confirmReset ? (
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-300 text-xs">
              <span className="font-semibold text-amber-900">بازنشانی این داده‌ها؟</span>
              <button
                type="button"
                onClick={handleResetCredibilitySection}
                className="font-bold text-red-700 hover:underline cursor-pointer"
              >
                بله، بازنشانی
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-slate-600 hover:underline cursor-pointer"
              >
                لغو
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-amber-50 text-slate-700 border border-[#BAC3CE] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-600" />
              <span>بازنشانی پیش‌فرض بخش</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => commitCredibility({ ...credibility }, 'وضعیت فعلی مجدداً ذخیره و همگام‌سازی شد.')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6DA616] hover:bg-[#5c8d12] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            <Save className="w-3.5 h-3.5" />
            <span>ذخیره و همگام‌سازی</span>
          </button>
        </div>
      </div>

      {/* Live Notification Toast */}
      {toast && (
        <div
          className={`rounded-2xl p-4 border flex items-center justify-between gap-3 text-xs font-semibold ${
            toast.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-900'
          }`}
        >
          <div className="flex items-center gap-2">
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="p-1 rounded-lg hover:bg-black/5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Sub-Section Navigation Strip */}
      <div className="flex flex-wrap gap-2">
        {subTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setSubTab(t.id);
              setConfirmDeleteKey(null);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border ${
              subTab === t.id
                ? 'bg-[#0C2340] text-white border-[#0C2340] shadow-sm'
                : 'bg-white text-slate-700 border-[#BAC3CE]/60 hover:border-[#3658B6]'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                subTab === t.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {/* =================================================================== */}
      {/* SUB-TAB 1: حضور مستند در رویدادهای علمی                            */}
      {/* =================================================================== */}
      {subTab === 'scientific_events' && (
        <div className="bg-white rounded-3xl p-6 border border-[#BAC3CE]/50 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#0C2340]">
                فهرست کنگره‌ها و رویدادهای علمی حمایت‌شده ({visibleEvents.length})
              </h3>
              <p className="text-xs text-slate-500">
                این موارد هم در نوار متحرک صفحه اصلی و هم در بخش «حضور مستند در رویدادهای علمی» صفحات درباره گروه مهام و تجربه‌ها نمایش داده می‌شوند.
              </p>
            </div>
            <button
              type="button"
              onClick={openAddEvent}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3658B6] hover:bg-[#2B4696] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>افزودن رویداد علمی جدید</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleEvents.map((ev, idx) => (
              <div
                key={ev.id}
                className={`rounded-2xl border p-4 flex flex-col sm:flex-row gap-4 justify-between transition-opacity ${
                  ev.isHidden
                    ? 'border-amber-300 bg-amber-50/40 opacity-75'
                    : 'border-slate-200 bg-[#F8F6F1]'
                }`}
              >
                <div className="flex gap-3.5 items-start flex-1">
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewItems(
                        visibleEvents.map((c) => ({
                          id: c.id,
                          title: `${c.edition} ${c.title}`,
                          subtitle: `${c.organizer} · ${c.venue}`,
                          description: c.summary,
                          image: c.image,
                        }))
                      );
                      setPreviewIndex(idx);
                    }}
                    className="w-24 h-24 rounded-xl bg-[#081525] overflow-hidden shrink-0 border border-slate-200 cursor-pointer group relative"
                  >
                    <img src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
                    <span className="absolute inset-0 bg-black/0 group-hover:bg-black/30 flex items-center justify-center transition-colors">
                      <ZoomIn className="w-4 h-4 text-white opacity-0 group-hover:opacity-100" />
                    </span>
                  </button>
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold text-[#0D5A63]">{ev.edition}</span>
                      {ev.isHidden && (
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-100 border border-amber-300 px-1.5 py-0.5 rounded-md">
                          پنهان در سایت
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-[#0C2340] leading-snug">{ev.title}</h4>
                    <div className="text-[11px] text-slate-600">{ev.organizer}</div>
                    <div className="text-[11px] text-slate-500">{ev.venue}</div>
                    <p className="text-xs text-slate-600 line-clamp-2 pt-1">{ev.summary}</p>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center justify-end gap-1 shrink-0 border-t sm:border-t-0 sm:border-r border-slate-200 pt-2 sm:pt-0 sm:pr-2">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() =>
                      commitCredibility({
                        ...credibility,
                        scientificEvents: reorderVisibleArray(credibility.scientificEvents, idx, 'up'),
                      })
                    }
                    className="p-1.5 rounded-lg text-slate-600 hover:bg-white disabled:opacity-30 cursor-pointer"
                    title="انتقال به بالا"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === visibleEvents.length - 1}
                    onClick={() =>
                      commitCredibility({
                        ...credibility,
                        scientificEvents: reorderVisibleArray(credibility.scientificEvents, idx, 'down'),
                      })
                    }
                    className="p-1.5 rounded-lg text-slate-600 hover:bg-white disabled:opacity-30 cursor-pointer"
                    title="انتقال به پایین"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      commitCredibility({
                        ...credibility,
                        scientificEvents: credibility.scientificEvents.map((item) =>
                          item.id === ev.id ? { ...item, isHidden: !item.isHidden } : item
                        ),
                      })
                    }
                    className={`p-1.5 rounded-lg hover:bg-white cursor-pointer ${
                      ev.isHidden ? 'text-amber-600' : 'text-slate-600'
                    }`}
                    title={ev.isHidden ? 'نمایش در سایت' : 'مخفی کردن در سایت'}
                  >
                    {ev.isHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditEvent(ev)}
                    className="p-1.5 rounded-lg text-[#3658B6] hover:bg-white cursor-pointer"
                    title="ویرایش"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  {renderConfirmDelete(`event:${ev.id}`, () =>
                    commitCredibility(
                      {
                        ...credibility,
                        scientificEvents: credibility.scientificEvents.map((item) =>
                          item.id === ev.id ? { ...item, isDeleted: true, deletedAt: nowFa() } : item
                        ),
                      },
                      'رویداد به سطل آشغال منتقل شد و قابل بازیابی است.'
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 2: برخی از پروژه‌های انجام‌شده                             */}
      {/* =================================================================== */}
      {subTab === 'projects' && (
        <div className="bg-white rounded-3xl p-6 border border-[#BAC3CE]/50 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setProjectGroup('international')}
                className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer border whitespace-nowrap ${
                  projectGroup === 'international'
                    ? 'bg-[#3658B6] text-white border-[#3658B6]'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                پروژه‌های بین‌المللی ({visibleIntlProjects.length})
              </button>
              <button
                type="button"
                onClick={() => setProjectGroup('national')}
                className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer border whitespace-nowrap ${
                  projectGroup === 'national'
                    ? 'bg-[#3658B6] text-white border-[#3658B6]'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                پروژه‌های ملی و فناوری ({visibleNatProjects.length})
              </button>
              <button
                type="button"
                onClick={() => setProjectGroup('ongoing')}
                className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer border whitespace-nowrap ${
                  projectGroup === 'ongoing'
                    ? 'bg-[#3658B6] text-white border-[#3658B6]'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                تفاهم‌نامه‌های جاری و تعهدات بین‌الملل
              </button>
            </div>

            {projectGroup !== 'ongoing' && (
              <button
                type="button"
                onClick={() => openAddProject(projectGroup)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0C2340] hover:bg-[#081525] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {projectGroup === 'international'
                    ? 'افزودن پروژه بین‌المللی'
                    : 'افزودن پروژه ملی'}
                </span>
              </button>
            )}
          </div>

          {(projectGroup === 'international' || projectGroup === 'national') && (
            <div className="space-y-3">
              {(projectGroup === 'international' ? visibleIntlProjects : visibleNatProjects).map(
                (proj, idx, visibleList) => {
                  const field =
                    projectGroup === 'international'
                      ? 'completedInternationalProjects'
                      : 'completedNationalProjects';
                  const rawList = credibility[field];
                  return (
                    <div
                      key={proj.id}
                      className={`rounded-2xl border p-4 flex flex-col sm:flex-row items-start justify-between gap-4 transition-opacity ${
                        proj.isHidden
                          ? 'border-amber-300 bg-amber-50/40 opacity-75'
                          : 'border-slate-200 bg-[#F8F6F1]'
                      }`}
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold">
                          <span className="text-[#3658B6]">{proj.date}</span>
                          <span className="text-[#0D5A63]">{proj.location}</span>
                          <span className="text-slate-600">{proj.participants}</span>
                          {proj.isHidden && (
                            <span className="text-[10px] font-bold text-amber-800 bg-amber-100 border border-amber-300 px-1.5 py-0.5 rounded-md">
                              پنهان در سایت
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm font-bold text-[#0C2340]">{proj.title}</h4>
                        <p className="text-xs text-slate-600 leading-relaxed">{proj.scope}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() =>
                            commitCredibility({
                              ...credibility,
                              [field]: reorderVisibleArray(rawList, idx, 'up'),
                            })
                          }
                          className="p-1.5 rounded-lg text-slate-600 hover:bg-white disabled:opacity-30 cursor-pointer"
                          title="انتقال به بالا"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === visibleList.length - 1}
                          onClick={() =>
                            commitCredibility({
                              ...credibility,
                              [field]: reorderVisibleArray(rawList, idx, 'down'),
                            })
                          }
                          className="p-1.5 rounded-lg text-slate-600 hover:bg-white disabled:opacity-30 cursor-pointer"
                          title="انتقال به پایین"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            commitCredibility({
                              ...credibility,
                              [field]: rawList.map((p) =>
                                p.id === proj.id ? { ...p, isHidden: !p.isHidden } : p
                              ),
                            })
                          }
                          className={`p-1.5 rounded-lg hover:bg-white cursor-pointer ${
                            proj.isHidden ? 'text-amber-600' : 'text-slate-600'
                          }`}
                          title={proj.isHidden ? 'نمایش در سایت' : 'مخفی کردن در سایت'}
                        >
                          {proj.isHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditProject(projectGroup, proj)}
                          className="p-1.5 rounded-lg text-[#3658B6] hover:bg-white cursor-pointer"
                          title="ویرایش"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {renderConfirmDelete(`proj:${proj.id}`, () =>
                          commitCredibility(
                            {
                              ...credibility,
                              [field]: rawList.map((p) =>
                                p.id === proj.id ? { ...p, isDeleted: true, deletedAt: nowFa() } : p
                              ),
                            },
                            'پروژه به سطل آشغال منتقل شد و قابل بازیابی است.'
                          )
                        )}
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          )}

          {projectGroup === 'ongoing' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Ongoing Partnerships */}
              <div className="lg:col-span-7 space-y-4 bg-[#F8F6F1] rounded-2xl p-5 border border-slate-200">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0C2340]">
                  <Handshake className="w-4 h-4 text-[#3658B6]" />
                  <span>سازمان‌ها و نهادهای دارای تفاهم‌نامه فعال</span>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newPartnerInput}
                    onChange={(e) => setNewPartnerInput(e.target.value)}
                    placeholder="افزودن عنوان نهاد یا تفاهم‌نامه جدید..."
                    className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white focus:outline-none focus:border-[#3658B6]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newPartnerInput.trim()) return;
                      commitCredibility({
                        ...credibility,
                        ongoingPartnerships: [
                          ...credibility.ongoingPartnerships,
                          newPartnerInput.trim(),
                        ],
                      });
                      setNewPartnerInput('');
                    }}
                    className="px-4 py-2 rounded-xl bg-[#3658B6] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    افزودن
                  </button>
                </div>

                <div className="space-y-2">
                  {credibility.ongoingPartnerships.map((partner, idx) => {
                    const isHidden = (credibility.hiddenStrings || []).includes(
                      `ongoingPartnerships::${partner}`
                    );
                    return (
                      <div
                        key={idx}
                        className={`rounded-xl p-2.5 border flex items-center justify-between gap-2 ${
                          isHidden ? 'bg-amber-50/70 border-amber-300 opacity-75' : 'bg-white border-slate-200'
                        }`}
                      >
                        <input
                          type="text"
                          value={partner}
                          onChange={(e) => {
                            const next = [...credibility.ongoingPartnerships];
                            next[idx] = e.target.value;
                            setCredibility({ ...credibility, ongoingPartnerships: next });
                          }}
                          onBlur={() => commitCredibility(credibility)}
                          className="flex-1 text-xs text-slate-800 bg-transparent focus:outline-none"
                        />
                        {isHidden && (
                          <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded-md whitespace-nowrap">
                            پنهان
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleHiddenString('ongoingPartnerships', partner)}
                          className={`p-1 rounded-lg hover:bg-slate-100 cursor-pointer ${
                            isHidden ? 'text-amber-600' : 'text-slate-500'
                          }`}
                          title={isHidden ? 'نمایش' : 'مخفی کردن'}
                        >
                          {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                        {renderConfirmDelete(`partner:${idx}`, () =>
                          softDeleteString('ongoingPartnerships', partner, idx)
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* International Commitments */}
              <div className="lg:col-span-5 space-y-5 bg-[#F8F6F1] rounded-2xl p-5 border border-slate-200">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0C2340]">
                  <Globe2 className="w-4 h-4 text-[#6DA616]" />
                  <span>شبکه تعهدات و شرکای بین‌المللی</span>
                </div>

                {/* Active Contracts Countries */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#0C2340] block">
                    طرف‌های دارای قرارداد اجرایی فعال:
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newActiveCountryInput}
                      onChange={(e) => setNewActiveCountryInput(e.target.value)}
                      placeholder="نام کشور یا شریک..."
                      className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newActiveCountryInput.trim()) return;
                        commitCredibility({
                          ...credibility,
                          internationalCommitments: {
                            ...credibility.internationalCommitments,
                            activeContracts: [
                              ...credibility.internationalCommitments.activeContracts,
                              newActiveCountryInput.trim(),
                            ],
                          },
                        });
                        setNewActiveCountryInput('');
                      }}
                      className="px-3 py-2 rounded-xl bg-[#0C2340] text-white text-xs font-bold cursor-pointer"
                    >
                      افزودن
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {credibility.internationalCommitments.activeContracts.map((item, i) => {
                      const isHidden = (credibility.hiddenStrings || []).includes(
                        `activeContracts::${item}`
                      );
                      return (
                        <span
                          key={i}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs ${
                            isHidden
                              ? 'bg-amber-50 border-amber-300 text-amber-900 opacity-75'
                              : 'bg-white border-slate-200 text-slate-800'
                          }`}
                        >
                          <span>{item}</span>
                          <button
                            type="button"
                            onClick={() => toggleHiddenString('activeContracts', item)}
                            className={`cursor-pointer ${isHidden ? 'text-amber-600' : 'text-slate-400 hover:text-slate-700'}`}
                            title={isHidden ? 'نمایش' : 'مخفی کردن'}
                          >
                            {isHidden ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => softDeleteString('activeContracts', item, i)}
                            className="text-red-500 hover:text-red-700 cursor-pointer"
                            title="انتقال به سطل آشغال"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Negotiating Regions */}
                <div className="space-y-2 pt-3 border-t border-slate-200">
                  <label className="text-xs font-bold text-[#0C2340] block">
                    کشورها و حوزه‌های هدف در حال تعامل:
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newNegotiatingRegionInput}
                      onChange={(e) => setNewNegotiatingRegionInput(e.target.value)}
                      placeholder="نام کشور یا منطقه..."
                      className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newNegotiatingRegionInput.trim()) return;
                        commitCredibility({
                          ...credibility,
                          internationalCommitments: {
                            ...credibility.internationalCommitments,
                            negotiatingRegions: [
                              ...credibility.internationalCommitments.negotiatingRegions,
                              newNegotiatingRegionInput.trim(),
                            ],
                          },
                        });
                        setNewNegotiatingRegionInput('');
                      }}
                      className="px-3 py-2 rounded-xl bg-[#3658B6] text-white text-xs font-bold cursor-pointer"
                    >
                      افزودن
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {credibility.internationalCommitments.negotiatingRegions.map((item, i) => {
                      const isHidden = (credibility.hiddenStrings || []).includes(
                        `negotiatingRegions::${item}`
                      );
                      return (
                        <span
                          key={i}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs ${
                            isHidden
                              ? 'bg-amber-50 border-amber-300 text-amber-900 opacity-75'
                              : 'bg-white border-slate-200 text-slate-800'
                          }`}
                        >
                          <span>{item}</span>
                          <button
                            type="button"
                            onClick={() => toggleHiddenString('negotiatingRegions', item)}
                            className={`cursor-pointer ${isHidden ? 'text-amber-600' : 'text-slate-400 hover:text-slate-700'}`}
                            title={isHidden ? 'نمایش' : 'مخفی کردن'}
                          >
                            {isHidden ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => softDeleteString('negotiatingRegions', item, i)}
                            className="text-red-500 hover:text-red-700 cursor-pointer"
                            title="انتقال به سطل آشغال"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 3: شبکه مراکز و سازمان‌های طرف قرارداد                      */}
      {/* =================================================================== */}
      {subTab === 'clients' && (
        <div className="bg-white rounded-3xl p-6 border border-[#BAC3CE]/50 shadow-sm space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center gap-2 flex-1">
              <div className="relative min-w-[220px] flex-1 max-w-xs">
                <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={clientSearch}
                  onChange={(e) => setClientSearch(e.target.value)}
                  placeholder="جستجو در نام کلینیک، سازمان یا برند..."
                  className="w-full pr-9 pl-3 py-2 text-xs border border-slate-300 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:border-[#3658B6]"
                />
              </div>

              {(
                [
                  { id: 'all', label: `همه (${visibleClientsAll.length})` },
                  { id: 'health', label: 'سلامت و کلینیک‌ها' },
                  { id: 'brands', label: 'برندهای ملی' },
                  { id: 'home_industry', label: 'صنعت و دکوراسیون' },
                ] as { id: ClientCategory; label: string }[]
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setClientCatFilter(cat.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer whitespace-nowrap ${
                    clientCatFilter === cat.id
                      ? 'bg-[#0C2340] text-white border-[#0C2340]'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={openAddClient}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3658B6] hover:bg-[#2B4696] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>افزودن مرکز یا برند جدید</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {filteredClients.map((client, idx) => (
              <div
                key={client.id}
                className={`rounded-2xl border p-3.5 flex items-center gap-3 justify-between transition-opacity ${
                  client.isHidden
                    ? 'border-amber-300 bg-amber-50/40 opacity-75'
                    : 'border-slate-200 bg-[#F8F6F1]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 p-1.5 shrink-0 flex items-center justify-center">
                    <img
                      src={client.image}
                      alt={client.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0C2340] truncate flex items-center gap-1.5">
                      <span className="truncate">{client.name}</span>
                      {client.isHidden && (
                        <span className="text-[9px] font-bold text-amber-800 bg-amber-100 px-1 py-0.5 rounded shrink-0">
                          پنهان
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#0D5A63] truncate">{client.categoryLabel}</div>
                  </div>
                </div>

                <div className="flex items-center gap-0.5 shrink-0">
                  {!clientSearch && clientCatFilter === 'all' && (
                    <>
                      <button
                        type="button"
                        disabled={idx <= 0}
                        onClick={() =>
                          commitCredibility({
                            ...credibility,
                            trustedClients: reorderVisibleArray(credibility.trustedClients, idx, 'up'),
                          })
                        }
                        className="p-1 rounded-lg text-slate-500 hover:bg-white disabled:opacity-30 cursor-pointer"
                        title="جلوتر"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === visibleClientsAll.length - 1}
                        onClick={() =>
                          commitCredibility({
                            ...credibility,
                            trustedClients: reorderVisibleArray(credibility.trustedClients, idx, 'down'),
                          })
                        }
                        className="p-1 rounded-lg text-slate-500 hover:bg-white disabled:opacity-30 cursor-pointer"
                        title="عقب‌تر"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      commitCredibility({
                        ...credibility,
                        trustedClients: credibility.trustedClients.map((item) =>
                          item.id === client.id ? { ...item, isHidden: !item.isHidden } : item
                        ),
                      })
                    }
                    className={`p-1 rounded-lg hover:bg-white cursor-pointer ${
                      client.isHidden ? 'text-amber-600' : 'text-slate-600'
                    }`}
                    title={client.isHidden ? 'نمایش در سایت' : 'مخفی کردن در سایت'}
                  >
                    {client.isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditClient(client)}
                    className="p-1 rounded-lg text-[#3658B6] hover:bg-white cursor-pointer"
                    title="ویرایش"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  {renderConfirmDelete(`client:${client.id}`, () =>
                    commitCredibility(
                      {
                        ...credibility,
                        trustedClients: credibility.trustedClients.map((item) =>
                          item.id === client.id ? { ...item, isDeleted: true, deletedAt: nowFa() } : item
                        ),
                      },
                      'مشتری به سطل آشغال منتقل شد و قابل بازیابی است.'
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 4: مجوزها و تأییدیه‌ها + نمادهای نظارت                     */}
      {/* =================================================================== */}
      {subTab === 'licenses' && (
        <div className="space-y-6">
          {/* Official Licenses */}
          <div className="bg-white rounded-3xl p-6 border border-[#BAC3CE]/50 shadow-sm space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLicenseCatFilter('همه')}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer whitespace-nowrap ${
                    licenseCatFilter === 'همه'
                      ? 'bg-[#0C2340] text-white border-[#0C2340]'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  همه مجوزها ({visibleLicensesAll.length})
                </button>
                {LICENSE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setLicenseCatFilter(cat)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer whitespace-nowrap ${
                      licenseCatFilter === cat
                        ? 'bg-[#0C2340] text-white border-[#0C2340]'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={openAddLicense}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3658B6] hover:bg-[#2B4696] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>افزودن مجوز یا تأییدیه جدید</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredLicenses.map((lic, idx) => (
                <div
                  key={lic.id}
                  className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-opacity ${
                    lic.isHidden
                      ? 'border-amber-300 bg-amber-50/40 opacity-75'
                      : 'border-slate-200 bg-[#F8F6F1]'
                  }`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewItems(
                          filteredLicenses.map((item) => ({
                            id: item.id,
                            title: item.title,
                            subtitle: `${item.authority} · ${item.category}`,
                            description: item.context,
                            image: item.image,
                          }))
                        );
                        setPreviewIndex(idx);
                      }}
                      className="relative h-40 w-full bg-slate-100 border-b border-slate-200 overflow-hidden block cursor-pointer group"
                    >
                      <img
                        src={lic.image}
                        alt={lic.title}
                        className="w-full h-full object-cover object-top"
                      />
                      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/30 flex items-center justify-center transition-colors">
                        <ZoomIn className="w-5 h-5 text-white opacity-0 group-hover:opacity-100" />
                      </span>
                    </button>
                    <div className="p-4 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#0D5A63]">
                        <span>{lic.authority}</span>
                        <div className="flex items-center gap-1.5">
                          {lic.isHidden && (
                            <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">
                              پنهان
                            </span>
                          )}
                          <span className="text-slate-500">{lic.category}</span>
                        </div>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#0C2340] leading-snug">
                        {lic.title}
                      </h4>
                      <p className="text-[11px] text-slate-600 line-clamp-2">{lic.context}</p>
                    </div>
                  </div>

                  <div className="px-4 py-2.5 bg-white border-t border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {licenseCatFilter === 'همه' && (
                        <>
                          <button
                            type="button"
                            disabled={idx <= 0}
                            onClick={() =>
                              commitCredibility({
                                ...credibility,
                                officialLicenses: reorderVisibleArray(
                                  credibility.officialLicenses,
                                  idx,
                                  'up'
                                ),
                              })
                            }
                            className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === visibleLicensesAll.length - 1}
                            onClick={() =>
                              commitCredibility({
                                ...credibility,
                                officialLicenses: reorderVisibleArray(
                                  credibility.officialLicenses,
                                  idx,
                                  'down'
                                ),
                              })
                            }
                            className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          commitCredibility({
                            ...credibility,
                            officialLicenses: credibility.officialLicenses.map((item) =>
                              item.id === lic.id ? { ...item, isHidden: !item.isHidden } : item
                            ),
                          })
                        }
                        className={`p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer ${
                          lic.isHidden ? 'text-amber-600' : 'text-slate-600'
                        }`}
                        title={lic.isHidden ? 'نمایش در سایت' : 'مخفی کردن در سایت'}
                      >
                        {lic.isHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditLicense(lic)}
                        className="p-1.5 rounded-lg text-[#3658B6] hover:bg-blue-50 cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      {renderConfirmDelete(`lic:${lic.id}`, () =>
                        commitCredibility(
                          {
                            ...credibility,
                            officialLicenses: credibility.officialLicenses.map((item) =>
                              item.id === lic.id ? { ...item, isDeleted: true, deletedAt: nowFa() } : item
                            ),
                          },
                          'مجوز به سطل آشغال منتقل شد و قابل بازیابی است.'
                        )
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Institutional Seals */}
          <div className="bg-white rounded-3xl p-6 border border-[#BAC3CE]/50 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#6DA616]" />
                <div>
                  <h3 className="text-base font-bold text-[#0C2340]">
                    نشان‌ها و نمادهای رسمی ثبت و نظارت ({visibleSeals.length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    در بخش «مجوزها و تأییدیه‌ها» و همچنین در نوار نمادهای فوتر سایت نمایش داده می‌شوند.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={openAddSeal}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0C2340] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>افزودن نماد جدید</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleSeals.map((seal, idx) => (
                <div
                  key={seal.id}
                  className={`p-4 rounded-2xl border flex items-center justify-between gap-3 transition-opacity ${
                    seal.isHidden
                      ? 'border-amber-300 bg-amber-50/40 opacity-75'
                      : 'border-slate-200 bg-[#F8F6F1]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-14 h-14 rounded-xl bg-white border border-slate-200 p-2 shrink-0 flex items-center justify-center">
                      <img
                        src={seal.image}
                        alt={seal.title}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#0C2340] flex items-center gap-1.5">
                        <span className="truncate">{seal.title}</span>
                        {seal.isHidden && (
                          <span className="text-[9px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded shrink-0">
                            پنهان
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-600">{seal.subtitle}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        commitCredibility({
                          ...credibility,
                          institutionalSeals: reorderVisibleArray(
                            credibility.institutionalSeals,
                            idx,
                            'up'
                          ),
                        })
                      }
                      className="p-1.5 rounded-lg text-slate-600 hover:bg-white disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === visibleSeals.length - 1}
                      onClick={() =>
                        commitCredibility({
                          ...credibility,
                          institutionalSeals: reorderVisibleArray(
                            credibility.institutionalSeals,
                            idx,
                            'down'
                          ),
                        })
                      }
                      className="p-1.5 rounded-lg text-slate-600 hover:bg-white disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        commitCredibility({
                          ...credibility,
                          institutionalSeals: credibility.institutionalSeals.map((item) =>
                            item.id === seal.id ? { ...item, isHidden: !item.isHidden } : item
                          ),
                        })
                      }
                      className={`p-1.5 rounded-lg hover:bg-white cursor-pointer ${
                        seal.isHidden ? 'text-amber-600' : 'text-slate-600'
                      }`}
                      title={seal.isHidden ? 'نمایش در سایت' : 'مخفی کردن در سایت'}
                    >
                      {seal.isHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditSeal(seal)}
                      className="p-1.5 rounded-lg text-[#3658B6] hover:bg-white cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    {renderConfirmDelete(`seal:${seal.id}`, () =>
                      commitCredibility(
                        {
                          ...credibility,
                          institutionalSeals: credibility.institutionalSeals.map((item) =>
                            item.id === seal.id ? { ...item, isDeleted: true, deletedAt: nowFa() } : item
                          ),
                        },
                        'نماد رسمی به سطل آشغال منتقل شد و قابل بازیابی است.'
                      )
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 5: گزارش تصویری مأموریت‌های بین‌المللی                     */}
      {/* =================================================================== */}
      {subTab === 'gallery' && (
        <div className="bg-white rounded-3xl p-6 border border-[#BAC3CE]/50 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold text-[#0C2340]">
                گزارش تصویری مأموریت‌های بین‌المللی ({visibleGallery.length})
              </h3>
              <p className="text-xs text-slate-500">
                تصاویر اعزام‌ها و بازدیدهای تخصصی در صفحات درباره گروه مهام و تجربه‌ها.
              </p>
            </div>
            <button
              type="button"
              onClick={openAddGallery}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3658B6] hover:bg-[#2B4696] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>افزودن تصویر مأموریت</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleGallery.map((photo, idx) => (
              <div
                key={photo.id}
                className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-opacity ${
                  photo.isHidden
                    ? 'border-amber-300 bg-amber-50/40 opacity-75'
                    : 'border-slate-200 bg-[#F8F6F1]'
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewItems(
                        visibleGallery.map((g) => ({
                          id: g.id,
                          title: g.title,
                          subtitle: g.region,
                          description: 'تصویر مستند از اعزام هیأت‌های گروه بین‌المللی مهام.',
                          image: g.image,
                        }))
                      );
                      setPreviewIndex(idx);
                    }}
                    className="relative h-44 w-full bg-[#081525] overflow-hidden block cursor-pointer group"
                  >
                    <img
                      src={photo.image}
                      alt={photo.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute inset-0 bg-black/0 group-hover:bg-black/30 flex items-center justify-center transition-colors">
                      <ZoomIn className="w-5 h-5 text-white opacity-0 group-hover:opacity-100" />
                    </span>
                  </button>
                  <div className="p-3.5 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[#0D5A63]">{photo.region}</span>
                      {photo.isHidden && (
                        <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">
                          پنهان
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-bold text-[#0C2340] leading-snug line-clamp-2">
                      {photo.title}
                    </h4>
                  </div>
                </div>

                <div className="px-3.5 py-2 bg-white border-t border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        commitCredibility({
                          ...credibility,
                          delegationGallery: reorderVisibleArray(
                            credibility.delegationGallery,
                            idx,
                            'up'
                          ),
                        })
                      }
                      className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === visibleGallery.length - 1}
                      onClick={() =>
                        commitCredibility({
                          ...credibility,
                          delegationGallery: reorderVisibleArray(
                            credibility.delegationGallery,
                            idx,
                            'down'
                          ),
                        })
                      }
                      className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        commitCredibility({
                          ...credibility,
                          delegationGallery: credibility.delegationGallery.map((item) =>
                            item.id === photo.id ? { ...item, isHidden: !item.isHidden } : item
                          ),
                        })
                      }
                      className={`p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer ${
                        photo.isHidden ? 'text-amber-600' : 'text-slate-600'
                      }`}
                      title={photo.isHidden ? 'نمایش در سایت' : 'مخفی کردن در سایت'}
                    >
                      {photo.isHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditGallery(photo)}
                      className="p-1.5 rounded-lg text-[#3658B6] hover:bg-blue-50 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    {renderConfirmDelete(`gal:${photo.id}`, () =>
                      commitCredibility(
                        {
                          ...credibility,
                          delegationGallery: credibility.delegationGallery.map((item) =>
                            item.id === photo.id ? { ...item, isDeleted: true, deletedAt: nowFa() } : item
                          ),
                        },
                        'تصویر به سطل آشغال منتقل شد و قابل بازیابی است.'
                      )
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 6: آمارهای کلیدی، تیم مدیریتی و زیرمجموعه‌ها                 */}
      {/* =================================================================== */}
      {subTab === 'overview' && (
        <div className="space-y-6">
          {/* Executive Stats */}
          <div className="bg-white rounded-3xl p-6 border border-[#BAC3CE]/50 shadow-sm space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0C2340]">
                شاخص‌های کلیدی عملکرد و اعتبار ({visibleStats.length})
              </h3>
              <button
                type="button"
                onClick={() => {
                  setEditingStatIdx(null);
                  setFormError(null);
                  setStatForm({ value: '', label: '', sublabel: '' });
                  setStatModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#3658B6] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>افزودن شاخص</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleStats.map((stat, vIdx) => {
                const realIdx = credibility.executiveStats.indexOf(stat);
                return (
                  <div
                    key={stat.id || realIdx}
                    className={`p-4 rounded-2xl border flex flex-col justify-between space-y-3 transition-opacity ${
                      stat.isHidden
                        ? 'border-amber-300 bg-amber-50/40 opacity-75'
                        : 'border-slate-200 bg-[#F8F6F1]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-lg font-bold text-[#0C2340]">{stat.value}</div>
                        {stat.isHidden && (
                          <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">
                            پنهان
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-bold text-[#3658B6] mt-0.5">{stat.label}</div>
                      <p className="text-[11px] text-slate-600 mt-1">{stat.sublabel}</p>
                    </div>
                    <div className="flex items-center justify-end gap-1 pt-2 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() =>
                          commitCredibility({
                            ...credibility,
                            executiveStats: credibility.executiveStats.map((s, i) =>
                              i === realIdx ? { ...s, isHidden: !s.isHidden } : s
                            ),
                          })
                        }
                        className={`p-1.5 rounded-lg hover:bg-white cursor-pointer ${
                          stat.isHidden ? 'text-amber-600' : 'text-slate-600'
                        }`}
                        title={stat.isHidden ? 'نمایش در سایت' : 'مخفی کردن در سایت'}
                      >
                        {stat.isHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingStatIdx(realIdx);
                          setFormError(null);
                          setStatForm({ ...stat });
                          setStatModalOpen(true);
                        }}
                        className="p-1.5 rounded-lg text-[#3658B6] hover:bg-white cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      {renderConfirmDelete(`stat:${vIdx}`, () =>
                        commitCredibility(
                          {
                            ...credibility,
                            executiveStats: credibility.executiveStats.map((s, i) =>
                              i === realIdx ? { ...s, isDeleted: true, deletedAt: nowFa() } : s
                            ),
                          },
                          'شاخص به سطل آشغال منتقل شد و قابل بازیابی است.'
                        )
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ecosystem Subsidiaries */}
          <div className="bg-white rounded-3xl p-6 border border-[#BAC3CE]/50 shadow-sm space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0C2340]">
                شرکت‌ها و مؤسسات زیرمجموعه ({visibleSubsidiaries.length})
              </h3>
              <button
                type="button"
                onClick={() => {
                  setEditingSubIdx(null);
                  setFormError(null);
                  setSubForm({ title: '', authority: '', desc: '' });
                  setSubModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0C2340] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>افزودن زیرمجموعه</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleSubsidiaries.map((sub, vIdx) => {
                const realIdx = credibility.ecosystemSubsidiaries.indexOf(sub);
                return (
                  <div
                    key={sub.id || realIdx}
                    className={`p-4 rounded-2xl border flex flex-col justify-between space-y-3 transition-opacity ${
                      sub.isHidden
                        ? 'border-amber-300 bg-amber-50/40 opacity-75'
                        : 'border-slate-200 bg-[#F8F6F1]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-[11px] font-semibold text-[#3658B6]">{sub.authority}</div>
                        {sub.isHidden && (
                          <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">
                            پنهان
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-bold text-[#0C2340] mt-0.5">{sub.title}</div>
                      <p className="text-xs text-slate-600 mt-1">{sub.desc}</p>
                    </div>
                    <div className="flex items-center justify-end gap-1 pt-2 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() =>
                          commitCredibility({
                            ...credibility,
                            ecosystemSubsidiaries: credibility.ecosystemSubsidiaries.map((s, i) =>
                              i === realIdx ? { ...s, isHidden: !s.isHidden } : s
                            ),
                          })
                        }
                        className={`p-1.5 rounded-lg hover:bg-white cursor-pointer ${
                          sub.isHidden ? 'text-amber-600' : 'text-slate-600'
                        }`}
                        title={sub.isHidden ? 'نمایش در سایت' : 'مخفی کردن در سایت'}
                      >
                        {sub.isHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingSubIdx(realIdx);
                          setFormError(null);
                          setSubForm({ ...sub });
                          setSubModalOpen(true);
                        }}
                        className="p-1.5 rounded-lg text-[#3658B6] hover:bg-white cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      {renderConfirmDelete(`sub:${vIdx}`, () =>
                        commitCredibility(
                          {
                            ...credibility,
                            ecosystemSubsidiaries: credibility.ecosystemSubsidiaries.map((s, i) =>
                              i === realIdx ? { ...s, isDeleted: true, deletedAt: nowFa() } : s
                            ),
                          },
                          'مجموعه زیرمجموعه به سطل آشغال منتقل شد و قابل بازیابی است.'
                        )
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Executive Leadership */}
          <div className="bg-white rounded-3xl p-6 border border-[#BAC3CE]/50 shadow-sm space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0C2340]">
                تیم راهبری و مدیریت ارشد ({visibleLeadership.length})
              </h3>
              <button
                type="button"
                onClick={() => {
                  setEditingLeaderIdx(null);
                  setFormError(null);
                  setLeaderForm({ name: '', role: '', bio: '' });
                  setLeaderModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#3658B6] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>افزودن عضو هیأت رئیسه</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {visibleLeadership.map((leader, vIdx) => {
                const realIdx = credibility.executiveLeadership.indexOf(leader);
                return (
                  <div
                    key={leader.id || realIdx}
                    className={`p-4 rounded-2xl border flex flex-col justify-between space-y-3 transition-opacity ${
                      leader.isHidden
                        ? 'border-amber-300 bg-amber-50/40 opacity-75'
                        : 'border-slate-200 bg-[#F8F6F1]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-sm font-bold text-[#0C2340]">{leader.name}</div>
                        {leader.isHidden && (
                          <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">
                            پنهان
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] font-semibold text-[#0D5A63] mt-0.5">{leader.role}</div>
                      <p className="text-[11px] text-slate-600 mt-2">{leader.bio}</p>
                    </div>
                    <div className="flex items-center justify-end gap-1 pt-2 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() =>
                          commitCredibility({
                            ...credibility,
                            executiveLeadership: credibility.executiveLeadership.map((l, i) =>
                              i === realIdx ? { ...l, isHidden: !l.isHidden } : l
                            ),
                          })
                        }
                        className={`p-1.5 rounded-lg hover:bg-white cursor-pointer ${
                          leader.isHidden ? 'text-amber-600' : 'text-slate-600'
                        }`}
                        title={leader.isHidden ? 'نمایش در سایت' : 'مخفی کردن در سایت'}
                      >
                        {leader.isHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingLeaderIdx(realIdx);
                          setFormError(null);
                          setLeaderForm({ ...leader });
                          setLeaderModalOpen(true);
                        }}
                        className="p-1.5 rounded-lg text-[#3658B6] hover:bg-white cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      {renderConfirmDelete(`leader:${vIdx}`, () =>
                        commitCredibility(
                          {
                            ...credibility,
                            executiveLeadership: credibility.executiveLeadership.map((l, i) =>
                              i === realIdx ? { ...l, isDeleted: true, deletedAt: nowFa() } : l
                            ),
                          },
                          'عضو تیم راهبری به سطل آشغال منتقل شد و قابل بازیابی است.'
                        )
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODALS                                                              */}
      {/* =================================================================== */}

      {/* 1. Scientific Event Modal */}
      {eventModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <form
            onSubmit={handleSaveEvent}
            className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0C2340]">
                {editingEventId ? 'ویرایش رویداد علمی' : 'افزودن رویداد علمی جدید'}
              </h3>
              <button
                type="button"
                onClick={() => setEventModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">چندمین دوره *</label>
                <input
                  type="text"
                  value={eventForm.edition}
                  onChange={(e) => setEventForm({ ...eventForm, edition: e.target.value })}
                  placeholder="مثلاً هفتمین دوره"
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">برگزارکننده</label>
                <input
                  type="text"
                  value={eventForm.organizer}
                  onChange={(e) => setEventForm({ ...eventForm, organizer: e.target.value })}
                  placeholder="مثلاً انجمن جراحان ..."
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">عنوان رویداد / کنگره *</label>
              <input
                type="text"
                value={eventForm.title}
                onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">محل برگزاری</label>
              <input
                type="text"
                value={eventForm.venue}
                onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })}
                placeholder="مثلاً مرکز همایش‌های بین‌المللی رازی تهران"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">شرح حضور و حمایت</label>
              <textarea
                rows={3}
                value={eventForm.summary}
                onChange={(e) => setEventForm({ ...eventForm, summary: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <ImageFieldInput
              label="تصویر رویداد"
              value={eventForm.image}
              onChange={(val) => setEventForm({ ...eventForm, image: val })}
              placeholder="/mahaam-assets/gallery/congress-01.jpg"
            />

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEventModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#3658B6] text-white text-xs font-bold cursor-pointer"
              >
                ذخیره رویداد
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 2. Project Modal */}
      {projectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <form
            onSubmit={handleSaveProject}
            className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0C2340]">
                {editingProjectId ? 'ویرایش پروژه' : 'افزودن پروژه جدید'}
              </h3>
              <button
                type="button"
                onClick={() => setProjectModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                {formError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">عنوان پروژه *</label>
              <input
                type="text"
                value={projectForm.title}
                onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">تاریخ / دوره</label>
                <input
                  type="text"
                  value={projectForm.date}
                  onChange={(e) => setProjectForm({ ...projectForm, date: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">موقعیت / کشور</label>
                <input
                  type="text"
                  value={projectForm.location}
                  onChange={(e) => setProjectForm({ ...projectForm, location: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">مخاطبان / طرف همکاری</label>
              <input
                type="text"
                value={projectForm.participants}
                onChange={(e) => setProjectForm({ ...projectForm, participants: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">شرح دامنه و دستاوردها</label>
              <textarea
                rows={3}
                value={projectForm.scope}
                onChange={(e) => setProjectForm({ ...projectForm, scope: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setProjectModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#3658B6] text-white text-xs font-bold cursor-pointer"
              >
                ذخیره پروژه
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 3. Trusted Client Modal */}
      {clientModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <form
            onSubmit={handleSaveClient}
            className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0C2340]">
                {editingClientId ? 'ویرایش مجموعه طرف قرارداد' : 'افزودن مجموعه طرف قرارداد'}
              </h3>
              <button
                type="button"
                onClick={() => setClientModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                {formError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">نام مرکز / سازمان / برند *</label>
              <input
                type="text"
                value={clientForm.name}
                onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">دسته‌بندی</label>
                <select
                  value={clientForm.category}
                  onChange={(e) => {
                    const cat = e.target.value as Exclude<ClientCategory, 'all'>;
                    setClientForm({
                      ...clientForm,
                      category: cat,
                      categoryLabel: CLIENT_CATEGORY_LABELS[cat],
                    });
                  }}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white"
                >
                  <option value="health">سلامت و کلینیک‌ها</option>
                  <option value="brands">پلتفرم‌ها و برندهای ملی</option>
                  <option value="home_industry">صنعت و دکوراسیون</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">برچسب نمایشی دسته</label>
                <input
                  type="text"
                  value={clientForm.categoryLabel}
                  onChange={(e) => setClientForm({ ...clientForm, categoryLabel: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
                />
              </div>
            </div>

            <ImageFieldInput
              label="لوگوی سازمان"
              value={clientForm.image}
              onChange={(val) => setClientForm({ ...clientForm, image: val })}
              placeholder="/mahaam-assets/clients/client-01.png"
              maxDim={360}
              preservePng
              containPreview
            />

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setClientModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#3658B6] text-white text-xs font-bold cursor-pointer"
              >
                ذخیره مجموعه
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 4A. Official License Modal */}
      {licenseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <form
            onSubmit={handleSaveLicense}
            className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0C2340]">
                {editingLicenseId ? 'ویرایش مجوز یا تأییدیه رسمی' : 'افزودن مجوز یا تأییدیه جدید'}
              </h3>
              <button
                type="button"
                onClick={() => setLicenseModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                {formError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">عنوان سند / مجوز *</label>
              <input
                type="text"
                value={licenseForm.title}
                onChange={(e) => setLicenseForm({ ...licenseForm, title: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">نهاد صادرکننده *</label>
                <input
                  type="text"
                  value={licenseForm.authority}
                  onChange={(e) => setLicenseForm({ ...licenseForm, authority: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0C2340] mb-1">طبقه‌بندی</label>
                <select
                  value={licenseForm.category}
                  onChange={(e) =>
                    setLicenseForm({
                      ...licenseForm,
                      category: e.target.value as OfficialLicense['category'],
                    })
                  }
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white"
                >
                  {LICENSE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">توضیحات سند</label>
              <textarea
                rows={3}
                value={licenseForm.context}
                onChange={(e) => setLicenseForm({ ...licenseForm, context: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <ImageFieldInput
              label="تصویر اسکن سند"
              value={licenseForm.image}
              onChange={(val) => setLicenseForm({ ...licenseForm, image: val })}
              placeholder="/mahaam-assets/licenses/..."
            />

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setLicenseModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#3658B6] text-white text-xs font-bold cursor-pointer"
              >
                ذخیره سند
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 4B. Institutional Seal Modal */}
      {sealModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <form
            onSubmit={handleSaveSeal}
            className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0C2340]">
                {editingSealId ? 'ویرایش نماد نظارتی' : 'افزودن نماد نظارتی جدید'}
              </h3>
              <button
                type="button"
                onClick={() => setSealModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                {formError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">عنوان نماد / سازمان *</label>
              <input
                type="text"
                value={sealForm.title}
                onChange={(e) => setSealForm({ ...sealForm, title: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">توضیح کوتاه</label>
              <input
                type="text"
                value={sealForm.subtitle}
                onChange={(e) => setSealForm({ ...sealForm, subtitle: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">لینک مقصد هنگام کلیک (اختیاری)</label>
              <input
                type="text"
                value={sealForm.href || ''}
                onChange={(e) => setSealForm({ ...sealForm, href: e.target.value })}
                placeholder="/about#official-licenses یا https://..."
                dir="ltr"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl font-mono text-left"
              />
            </div>

            <ImageFieldInput
              label="تصویر نماد"
              value={sealForm.image}
              onChange={(val) => setSealForm({ ...sealForm, image: val })}
              placeholder="/mahaam-assets/seals/..."
              maxDim={300}
              preservePng
              containPreview
            />

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSealModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#0C2340] text-white text-xs font-bold cursor-pointer"
              >
                ذخیره نماد
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 5. Delegation Gallery Modal */}
      {galleryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <form
            onSubmit={handleSaveGallery}
            className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0C2340]">
                {editingGalleryId ? 'ویرایش تصویر مأموریت' : 'افزودن تصویر مأموریت بین‌المللی'}
              </h3>
              <button
                type="button"
                onClick={() => setGalleryModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                {formError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">شرح تصویر *</label>
              <input
                type="text"
                value={galleryForm.title}
                onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">شهر و کشور *</label>
              <input
                type="text"
                value={galleryForm.region}
                onChange={(e) => setGalleryForm({ ...galleryForm, region: e.target.value })}
                placeholder="مثلاً پاریس، فرانسه"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>

            <ImageFieldInput
              label="تصویر مأموریت"
              value={galleryForm.image}
              onChange={(val) => setGalleryForm({ ...galleryForm, image: val })}
              placeholder="/mahaam-assets/gallery/delegation-01.jpg"
            />

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setGalleryModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#3658B6] text-white text-xs font-bold cursor-pointer"
              >
                ذخیره تصویر
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 6A. Stat Modal */}
      {statModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!statForm.value.trim() || !statForm.label.trim()) {
                setFormError('لطفاً مقدار عددی و عنوان شاخص را وارد کنید.');
                return;
              }
              const nextList =
                editingStatIdx !== null
                  ? credibility.executiveStats.map((s, i) => (i === editingStatIdx ? statForm : s))
                  : [...credibility.executiveStats, statForm];
              commitCredibility({ ...credibility, executiveStats: nextList });
              setStatModalOpen(false);
            }}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0C2340]">
                {editingStatIdx !== null ? 'ویرایش شاخص' : 'افزودن شاخص جدید'}
              </h3>
              <button
                type="button"
                onClick={() => setStatModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {formError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                {formError}
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">عدد / مقدار *</label>
              <input
                type="text"
                value={statForm.value}
                onChange={(e) => setStatForm({ ...statForm, value: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">عنوان شاخص *</label>
              <input
                type="text"
                value={statForm.label}
                onChange={(e) => setStatForm({ ...statForm, label: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">توضیح تکمیلی</label>
              <textarea
                rows={2}
                value={statForm.sublabel}
                onChange={(e) => setStatForm({ ...statForm, sublabel: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStatModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#3658B6] text-white text-xs font-bold cursor-pointer"
              >
                ذخیره شاخص
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 6B. Subsidiary Modal */}
      {subModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!subForm.title.trim()) {
                setFormError('لطفاً عنوان مجموعه زیرمجموعه را وارد کنید.');
                return;
              }
              const nextList =
                editingSubIdx !== null
                  ? credibility.ecosystemSubsidiaries.map((s, i) =>
                      i === editingSubIdx ? subForm : s
                    )
                  : [...credibility.ecosystemSubsidiaries, subForm];
              commitCredibility({ ...credibility, ecosystemSubsidiaries: nextList });
              setSubModalOpen(false);
            }}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0C2340]">
                {editingSubIdx !== null ? 'ویرایش مجموعه زیرمجموعه' : 'افزودن زیرمجموعه'}
              </h3>
              <button
                type="button"
                onClick={() => setSubModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {formError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                {formError}
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">عنوان زیرمجموعه *</label>
              <input
                type="text"
                value={subForm.title}
                onChange={(e) => setSubForm({ ...subForm, title: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">نهاد ناظر / مرجع مجوز</label>
              <input
                type="text"
                value={subForm.authority}
                onChange={(e) => setSubForm({ ...subForm, authority: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">شرح مأموریت</label>
              <textarea
                rows={3}
                value={subForm.desc}
                onChange={(e) => setSubForm({ ...subForm, desc: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSubModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#0C2340] text-white text-xs font-bold cursor-pointer"
              >
                ذخیره زیرمجموعه
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 6C. Leadership Modal */}
      {leaderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!leaderForm.name.trim() || !leaderForm.role.trim()) {
                setFormError('لطفاً نام و سمت راهبر را وارد کنید.');
                return;
              }
              const nextList =
                editingLeaderIdx !== null
                  ? credibility.executiveLeadership.map((l, i) =>
                      i === editingLeaderIdx ? leaderForm : l
                    )
                  : [...credibility.executiveLeadership, leaderForm];
              commitCredibility({ ...credibility, executiveLeadership: nextList });
              setLeaderModalOpen(false);
            }}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-[#0C2340]">
                {editingLeaderIdx !== null ? 'ویرایش عضو مدیریت' : 'افزودن عضو هیأت رئیسه'}
              </h3>
              <button
                type="button"
                onClick={() => setLeaderModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {formError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                {formError}
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">نام و نام خانوادگی *</label>
              <input
                type="text"
                value={leaderForm.name}
                onChange={(e) => setLeaderForm({ ...leaderForm, name: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">سمت سازمانی *</label>
              <input
                type="text"
                value={leaderForm.role}
                onChange={(e) => setLeaderForm({ ...leaderForm, role: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0C2340] mb-1">معرفی و سوابق</label>
              <textarea
                rows={3}
                value={leaderForm.bio}
                onChange={(e) => setLeaderForm({ ...leaderForm, bio: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl"
              />
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setLeaderModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#3658B6] text-white text-xs font-bold cursor-pointer"
              >
                ذخیره عضو
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Document / Image Zoom Lightbox Preview */}
      <DocumentLightboxModal
        items={previewItems}
        activeIndex={previewIndex}
        onClose={() => setPreviewIndex(null)}
        onChangeIndex={setPreviewIndex}
      />
    </div>
  );
};
