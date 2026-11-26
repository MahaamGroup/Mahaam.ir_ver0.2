import React, { useState, useEffect } from 'react';
import { 
  FileCheck2, 
  Plus, 
  Trash2, 
  Edit3, 
  Eye, 
  Save, 
  RotateCcw, 
  CheckCircle2, 
  ExternalLink, 
  Layers, 
  Inbox, 
  CheckSquare, 
  HelpCircle, 
  X, 
  Copy, 
  Phone, 
  User, 
  Calendar, 
  Search,
  Filter
} from 'lucide-react';
import { 
  siteCmsStore, 
  CmsCustomForm, 
  CmsFormStep, 
  CmsFormField, 
  FormFieldType, 
  FormSubmissionRecord, 
  CMS_UPDATED_EVENT 
} from '../../../lib/siteCmsStore';

interface FormBuilderEditorProps {
  onNavigate: (path: string) => void;
}

export const FormBuilderEditor: React.FC<FormBuilderEditorProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'forms' | 'submissions'>('forms');
  const [forms, setForms] = useState<CmsCustomForm[]>(() => siteCmsStore.getForms());
  const [submissions, setSubmissions] = useState<FormSubmissionRecord[]>(() => siteCmsStore.getSubmissions());
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form Editor Modal
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingForm, setEditingForm] = useState<CmsCustomForm | null>(null);

  // Submissions search & view modal
  const [submissionSearch, setSubmissionSearch] = useState('');
  const [submissionFilterSlug, setSubmissionFilterSlug] = useState('all');
  const [selectedSubmission, setSelectedSubmission] = useState<FormSubmissionRecord | null>(null);

  useEffect(() => {
    const handleUpdate = () => {
      setForms(siteCmsStore.getForms());
      setSubmissions(siteCmsStore.getSubmissions());
    };
    window.addEventListener(CMS_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, handleUpdate);
  }, []);

  const handleOpenAddForm = () => {
    const newForm: CmsCustomForm = {
      id: `form_${Date.now()}`,
      slug: `custom-form-${forms.length + 1}`,
      title: 'فرم پرسشنامه و ممیزی جدید',
      description: 'لطفاً پرسش‌های زیر را با دقت پاسخ دهید تا کارشناسان گروه مهام شایستگی شما را بررسی نمایند.',
      category: 'عمومی و تخصصی',
      isEnabled: true,
      targetDepartment: 'دپارتمان ممیزی و تطبیق بین‌الملل',
      successMessage: 'اطلاعات شما با موفقیت ثبت شد و کد رهگیری اختصاصی برای ممیزی صادر گردید.',
      createdAt: new Date().toLocaleDateString('fa-IR'),
      updatedAt: new Date().toLocaleDateString('fa-IR'),
      steps: [
        {
          id: `step_1_${Date.now()}`,
          stepNumber: 1,
          title: 'مشخصات فردی و اطلاعات تماس',
          description: 'روش ترجیحی ارتباط جهت ارسال نتایج کارشناسی را وارد نمایید.',
          fields: [
            {
              id: 'f_name',
              label: 'نام و نام خانوادگی متقاضی',
              type: 'text',
              placeholder: 'مثال: دکتر علیرضا رضایی',
              required: true
            },
            {
              id: 'f_phone',
              label: 'شماره تماس مستقیم (همراه یا خط مستقیم)',
              type: 'phone',
              placeholder: '۰۹۱۲۰۰۰۰۰۰۰',
              required: true
            }
          ]
        },
        {
          id: `step_2_${Date.now()}`,
          stepNumber: 2,
          title: 'خواسته و نیاز تخصصی پرونده',
          description: 'مهم‌ترین اهداف، مقاصد مدنظر و افق زمانی را مشخص نمایید.',
          fields: [
            {
              id: 'f_goal',
              label: 'حوزه تخصصی مورد تقاضا',
              type: 'radio',
              required: true,
              options: ['ممیزی مدارک تحصیلی و بالینی', 'ثبت و راه‌اندازی شعبه شرکتی', 'مشاوره مهاجرت کاری نخبگان', 'سایر موارد']
            },
            {
              id: 'f_notes',
              label: 'توضیحات تکمیلی یا سوالات کلیدی',
              type: 'textarea',
              placeholder: 'هرگونه توضیح پیرامون پرونده...',
              required: false
            }
          ]
        }
      ]
    };
    setEditingForm(newForm);
    setShowFormModal(true);
  };

  const handleEditForm = (form: CmsCustomForm) => {
    // Deep clone to prevent direct mutating
    setEditingForm(JSON.parse(JSON.stringify(form)));
    setShowFormModal(true);
  };

  const handleDeleteForm = (id: string) => {
    if (confirm('آیا از حذف این فرم اطمینان دارید؟ تمامی مراحل و پرسش‌های آن حذف خواهند شد.')) {
      siteCmsStore.deleteForm(id);
      setForms(siteCmsStore.getForms());
    }
  };

  const handleSaveFormModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingForm) return;

    if (!editingForm.title.trim() || !editingForm.slug.trim()) {
      alert('لطفاً عنوان فرم و شناسه یکتای آدرس (slug) را وارد فرمایید.');
      return;
    }

    // Sanitize slug
    const cleanSlug = editingForm.slug.toLowerCase().replace(/[^a-z0-9_-]/g, '-');
    const toSave: CmsCustomForm = {
      ...editingForm,
      slug: cleanSlug,
      updatedAt: new Date().toLocaleDateString('fa-IR')
    };

    siteCmsStore.saveForm(toSave);
    setForms(siteCmsStore.getForms());
    setShowFormModal(false);
    setEditingForm(null);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  // Step operations in modal
  const handleAddStep = () => {
    if (!editingForm) return;
    const nextStepNum = editingForm.steps.length + 1;
    const newStep: CmsFormStep = {
      id: `step_${nextStepNum}_${Date.now()}`,
      stepNumber: nextStepNum,
      title: `مرحله ${nextStepNum}: پرسش‌های تکمیلی`,
      description: 'اطلاعات تکمیلی این مرحله را وارد نمایید.',
      fields: [
        {
          id: `field_${Date.now()}`,
          label: 'عنوان پرسش جدید',
          type: 'text',
          placeholder: 'پاسخ خود را بنویسید...',
          required: true
        }
      ]
    };
    setEditingForm({
      ...editingForm,
      steps: [...editingForm.steps, newStep]
    });
  };

  const handleDeleteStep = (stepIdx: number) => {
    if (!editingForm) return;
    if (editingForm.steps.length <= 1) {
      alert('هر فرم باید حداقل دارای یک مرحله باشد.');
      return;
    }
    const filtered = editingForm.steps.filter((_, idx) => idx !== stepIdx);
    filtered.forEach((s, idx) => s.stepNumber = idx + 1);
    setEditingForm({ ...editingForm, steps: filtered });
  };

  // Field operations
  const handleAddField = (stepIdx: number) => {
    if (!editingForm) return;
    const targetStep = editingForm.steps[stepIdx];
    const newField: CmsFormField = {
      id: `field_${Date.now()}`,
      label: 'عنوان پرسش جدید',
      type: 'text',
      placeholder: 'متن راهنما...',
      required: false
    };
    const updatedSteps = [...editingForm.steps];
    updatedSteps[stepIdx] = {
      ...targetStep,
      fields: [...targetStep.fields, newField]
    };
    setEditingForm({ ...editingForm, steps: updatedSteps });
  };

  const handleDeleteField = (stepIdx: number, fieldIdx: number) => {
    if (!editingForm) return;
    const targetStep = editingForm.steps[stepIdx];
    const updatedFields = targetStep.fields.filter((_, idx) => idx !== fieldIdx);
    const updatedSteps = [...editingForm.steps];
    updatedSteps[stepIdx] = { ...targetStep, fields: updatedFields };
    setEditingForm({ ...editingForm, steps: updatedSteps });
  };

  const filteredSubmissions = submissions.filter((sub) => {
    const matchesSlug = submissionFilterSlug === 'all' || sub.formSlug === submissionFilterSlug;
    const matchesSearch = 
      submissionSearch === '' ||
      (sub.fullName || sub.applicantName || '').toLowerCase().includes(submissionSearch.toLowerCase()) ||
      (sub.phone || sub.applicantPhone || '').includes(submissionSearch) ||
      (sub.trackingCode || '').toLowerCase().includes(submissionSearch.toLowerCase());
    return matchesSlug && matchesSearch;
  });

  return (
    <div className="space-y-8 text-right font-sans">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-8 h-8 rounded-xl bg-[#3658B6]/10 text-[#3658B6] flex items-center justify-center">
              <FileCheck2 className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0C2340]">
              فرم‌ساز چندمرحله‌ای و مدیریت پرسشنامه‌های ارزیابی
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl text-justify text-justify-inter-word leading-relaxed">
            امکان ساخت بی‌نهایت فرم و پرسشنامه چندمرحله‌ای با انواع فیلدها (چندگزینه‌ای، متنی، شماره تماس، چک‌باکس)، تعیین مراحل، تولید لینک مستقیم صفحه فرم (/forms/:slug) و مشاهده کارتابل پاسخ‌های ثبت‌شده.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleOpenAddForm}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#0C2340] hover:bg-[#3658B6] text-white text-xs font-bold transition-all shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>ساخت فرم جدید</span>
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center gap-2 text-xs font-semibold animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>فرم با موفقیت ذخیره شد و در آدرس مربوطه فعال گردید.</span>
        </div>
      )}

      {/* Tabs: Forms List vs Submissions Inbox */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-1">
        <button
          onClick={() => setActiveTab('forms')}
          className={`px-5 py-2.5 text-xs font-bold rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'forms'
              ? 'bg-[#0C2340] text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Layers className="w-4 h-4 text-[#3658B6]" />
          <span>فرم‌ها و پرسشنامه‌های فعال</span>
          <span className="text-[10px] bg-slate-100 text-slate-800 px-2 py-0.5 rounded-full font-mono">
            {forms.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('submissions')}
          className={`px-5 py-2.5 text-xs font-bold rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'submissions'
              ? 'bg-[#0C2340] text-white shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Inbox className="w-4 h-4 text-emerald-600" />
          <span>کارتابل پاسخ‌های ثبت‌شده فرم‌ها</span>
          <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-mono">
            {submissions.length}
          </span>
        </button>
      </div>

      {/* TAB 1: FORMS LIST */}
      {activeTab === 'forms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {forms.map((form) => (
            <div
              key={form.id}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:border-[#3658B6]/40 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#3658B6] border border-blue-100">
                    {form.category}
                  </span>
                  
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    form.isEnabled ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {form.isEnabled ? 'فعال' : 'غیرفعال'}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0C2340] leading-snug">{form.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed text-justify text-justify-inter-word">
                    {form.description}
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/60 text-xs space-y-1">
                  <div className="flex items-center justify-between text-slate-600">
                    <span>تعداد مراحل:</span>
                    <span className="font-bold text-[#0C2340]">{form.steps.length} مرحله</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600">
                    <span>مجموع فیلدها:</span>
                    <span className="font-bold text-[#0C2340]">
                      {form.steps.reduce((acc, s) => acc + s.fields.length, 0)} پرسش
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600">
                    <span>آدرس صفحه:</span>
                    <span className="font-mono text-[11px] text-[#3658B6] dir-ltr">/forms/{form.slug}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate(`/forms/${form.slug}`)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#3658B6] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>مشاهده زنده</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleEditForm(form)}
                    className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                    title="ویرایش فرم"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteForm(form.id)}
                    className="p-2 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 cursor-pointer"
                    title="حذف فرم"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* TAB 2: SUBMISSIONS INBOX */}
      {activeTab === 'submissions' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={submissionSearch}
                  onChange={(e) => setSubmissionSearch(e.target.value)}
                  placeholder="جستجو در پاسخ‌ها (نام، شماره، کد)..."
                  className="w-full text-xs pr-9 pl-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:border-[#3658B6]"
                />
              </div>

              <select
                value={submissionFilterSlug}
                onChange={(e) => setSubmissionFilterSlug(e.target.value)}
                className="text-xs px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-[#3658B6]"
              >
                <option value="all">همه فرم‌ها</option>
                {forms.map(f => (
                  <option key={f.slug} value={f.slug}>{f.title}</option>
                ))}
              </select>
            </div>

            <span className="text-xs text-slate-500">
              نمایش {filteredSubmissions.length} از {submissions.length} پاسخ ثبت‌شده
            </span>
          </div>

          {filteredSubmissions.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-2">
              <Inbox className="w-8 h-8 mx-auto text-slate-300" />
              <p className="text-xs">پاسخی با این مشخصات یافت نشد.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 text-[11px]">
                    <th className="py-3 px-3">کد رهگیری</th>
                    <th className="py-3 px-3">نام متقاضی</th>
                    <th className="py-3 px-3">شماره تماس</th>
                    <th className="py-3 px-3">عنوان فرم</th>
                    <th className="py-3 px-3">تاریخ ثبت</th>
                    <th className="py-3 px-3 text-center">عملیات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredSubmissions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-[#3658B6] dir-ltr text-right">
                        {sub.trackingCode}
                      </td>
                      <td className="py-3 px-3 font-bold text-[#0C2340]">
                        {sub.fullName}
                      </td>
                      <td className="py-3 px-3 font-mono dir-ltr text-right text-slate-600">
                        {sub.phone}
                      </td>
                      <td className="py-3 px-3 text-slate-700">
                        {sub.formTitle}
                      </td>
                      <td className="py-3 px-3 text-slate-400 font-mono text-[11px]">
                        {sub.submittedAt}
                      </td>
                      <td className="py-3 px-3 text-center">
                        <button
                          type="button"
                          onClick={() => setSelectedSubmission(sub)}
                          className="px-3 py-1 bg-slate-100 hover:bg-[#3658B6] hover:text-white rounded-lg text-slate-700 font-semibold transition-all cursor-pointer inline-flex items-center gap-1"
                        >
                          <Eye className="w-3 h-3" />
                          <span>مشاهده پاسخ‌ها</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* MODAL: SUBMISSION DETAILS */}
      {selectedSubmission && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-bold text-[#3658B6] bg-blue-50 px-2 py-0.5 rounded-full font-mono">
                  {selectedSubmission.trackingCode}
                </span>
                <h4 className="text-sm font-bold text-[#0C2340] mt-1">{selectedSubmission.formTitle}</h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSubmission(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                <span className="text-slate-400 block text-[10px] mb-0.5">نام متقاضی:</span>
                <span className="font-bold text-[#0C2340]">{selectedSubmission.fullName}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                <span className="text-slate-400 block text-[10px] mb-0.5">شماره تماس:</span>
                <span className="font-mono font-bold text-[#0C2340] dir-ltr inline-block text-right">{selectedSubmission.phone}</span>
              </div>
              <div className="col-span-2 p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                <span className="text-slate-400 block text-[10px] mb-0.5">تاریخ و زمان ثبت:</span>
                <span className="font-mono text-slate-700">{selectedSubmission.submittedAt}</span>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100">
              <h5 className="text-xs font-bold text-[#0C2340]">پاسخ‌های ثبت‌شده متقاضی:</h5>
              <div className="space-y-2">
                {Object.entries(selectedSubmission.answers).map(([key, value]) => (
                  <div key={key} className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-xs">
                    <span className="text-[11px] font-semibold text-slate-500 block mb-1">{key}</span>
                    <span className="text-slate-800 font-medium leading-relaxed block whitespace-pre-wrap">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setSelectedSubmission(null)}
                className="px-5 py-2 rounded-xl bg-[#0C2340] text-white text-xs font-bold cursor-pointer"
              >
                بستن پنجره
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: FORM BUILDER / EDITOR */}
      {showFormModal && editingForm && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 animate-in zoom-in-95 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-[#0C2340]">ویرایش و پیکربندی فرم چندمرحله‌ای</h3>
                <p className="text-xs text-slate-400 mt-0.5">تنظیم مراحل، سوالات، نوع فیلدها و اطلاعات سازمانی</p>
              </div>
              <button
                type="button"
                onClick={() => setShowFormModal(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveFormModal} className="space-y-6">
              
              {/* Form Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0C2340] mb-1">عنوان فرم:</label>
                  <input
                    type="text"
                    required
                    value={editingForm.title}
                    onChange={(e) => setEditingForm({ ...editingForm, title: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0C2340] mb-1">شناسه یکتای آدرس (slug انگلیسی):</label>
                  <input
                    type="text"
                    required
                    value={editingForm.slug}
                    onChange={(e) => setEditingForm({ ...editingForm, slug: e.target.value })}
                    placeholder="e.g. legal-assessment"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6] dir-ltr text-left font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0C2340] mb-1">دسته‌بندی موضوعی:</label>
                  <input
                    type="text"
                    value={editingForm.category}
                    onChange={(e) => setEditingForm({ ...editingForm, category: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0C2340] mb-1">دپارتمان مسئول ممیزی:</label>
                  <input
                    type="text"
                    value={editingForm.targetDepartment}
                    onChange={(e) => setEditingForm({ ...editingForm, targetDepartment: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#0C2340] mb-1">توضیح سربرگ فرم برای متقاضیان:</label>
                  <textarea
                    rows={2}
                    value={editingForm.description}
                    onChange={(e) => setEditingForm({ ...editingForm, description: e.target.value })}
                    className="w-full text-xs p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6] resize-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#0C2340] mb-1">پیام موفقیت ثبت نهایی و نمایش کد رهگیری:</label>
                  <textarea
                    rows={2}
                    value={editingForm.successMessage}
                    onChange={(e) => setEditingForm({ ...editingForm, successMessage: e.target.value })}
                    className="w-full text-xs p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#3658B6] resize-none"
                  />
                </div>
              </div>

              {/* Dynamic Steps and Fields */}
              <div className="space-y-5 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-[#0C2340]">مراحل و پرسش‌های این فرم ({editingForm.steps.length} مرحله)</h4>
                  
                  <button
                    type="button"
                    onClick={handleAddStep}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-[#3658B6] hover:bg-blue-100 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>افزودن مرحله جدید</span>
                  </button>
                </div>

                <div className="space-y-5">
                  {editingForm.steps.map((step, sIdx) => (
                    <div 
                      key={step.id} 
                      className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4"
                    >
                      <div className="flex items-center justify-between border-b border-slate-200/60 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-lg bg-[#0C2340] text-white flex items-center justify-center text-xs font-mono font-bold">
                            {sIdx + 1}
                          </span>
                          <span className="text-xs font-bold text-[#0C2340]">مرحله {sIdx + 1}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteStep(sIdx)}
                          className="text-slate-400 hover:text-red-500 p-1 cursor-pointer"
                          title="حذف مرحله"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">عنوان مرحله:</label>
                          <input
                            type="text"
                            value={step.title}
                            onChange={(e) => {
                              const updated = [...editingForm.steps];
                              updated[sIdx].title = e.target.value;
                              setEditingForm({ ...editingForm, steps: updated });
                            }}
                            className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">توضیح کوتاه مرحله:</label>
                          <input
                            type="text"
                            value={step.description}
                            onChange={(e) => {
                              const updated = [...editingForm.steps];
                              updated[sIdx].description = e.target.value;
                              setEditingForm({ ...editingForm, steps: updated });
                            }}
                            className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Fields in this step */}
                      <div className="space-y-3 pt-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-slate-500">فیلدها و سوالات این مرحله:</span>
                          <button
                            type="button"
                            onClick={() => handleAddField(sIdx)}
                            className="text-[11px] text-[#3658B6] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                            <span>افزودن فیلد</span>
                          </button>
                        </div>

                        <div className="space-y-3">
                          {step.fields.map((fld, fIdx) => (
                            <div 
                              key={fld.id} 
                              className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs space-y-3"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] font-mono text-slate-400">فیلد #{fIdx + 1}</span>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteField(sIdx, fIdx)}
                                  className="text-slate-400 hover:text-red-500 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                <div>
                                  <label className="block text-[10px] text-slate-500 mb-0.5">عنوان فیلد / صورت سوال:</label>
                                  <input
                                    type="text"
                                    value={fld.label}
                                    onChange={(e) => {
                                      const updated = [...editingForm.steps];
                                      updated[sIdx].fields[fIdx].label = e.target.value;
                                      setEditingForm({ ...editingForm, steps: updated });
                                    }}
                                    className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 focus:outline-none"
                                  />
                                </div>

                                <div>
                                  <label className="block text-[10px] text-slate-500 mb-0.5">نوع ورودی:</label>
                                  <select
                                    value={fld.type}
                                    onChange={(e) => {
                                      const updated = [...editingForm.steps];
                                      updated[sIdx].fields[fIdx].type = e.target.value as FormFieldType;
                                      setEditingForm({ ...editingForm, steps: updated });
                                    }}
                                    className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 focus:outline-none bg-white"
                                  >
                                    <option value="text">متن کوتاه (Text)</option>
                                    <option value="textarea">متن بلند (Textarea)</option>
                                    <option value="phone">شماره تماس (Phone)</option>
                                    <option value="email">ایمیل (Email)</option>
                                    <option value="radio">تک‌انتخابی (Radio)</option>
                                    <option value="checkbox">چندانتخابی (Checkbox)</option>
                                    <option value="select">منوی آبشاری (Select)</option>
                                  </select>
                                </div>

                                <div>
                                  <label className="block text-[10px] text-slate-500 mb-0.5">متن راهنما (Placeholder):</label>
                                  <input
                                    type="text"
                                    value={fld.placeholder || ''}
                                    onChange={(e) => {
                                      const updated = [...editingForm.steps];
                                      updated[sIdx].fields[fIdx].placeholder = e.target.value;
                                      setEditingForm({ ...editingForm, steps: updated });
                                    }}
                                    className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 focus:outline-none"
                                  />
                                </div>
                              </div>

                              {/* Options list for radio/checkbox/select */}
                              {['radio', 'checkbox', 'select'].includes(fld.type) && (
                                <div>
                                  <label className="block text-[10px] text-slate-500 mb-0.5">
                                    گزینه‌ها (با کاما یا ویرگول جدا کنید):
                                  </label>
                                  <input
                                    type="text"
                                    value={(fld.options || []).join('، ')}
                                    onChange={(e) => {
                                      const opts = e.target.value.split(/[,،]/).map(s => s.trim()).filter(Boolean);
                                      const updated = [...editingForm.steps];
                                      updated[sIdx].fields[fIdx].options = opts;
                                      setEditingForm({ ...editingForm, steps: updated });
                                    }}
                                    placeholder="گزینه ۱، گزینه ۲، گزینه ۳..."
                                    className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 focus:outline-none"
                                  />
                                </div>
                              )}

                              <div className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  id={`req_${sIdx}_${fIdx}`}
                                  checked={fld.required}
                                  onChange={(e) => {
                                    const updated = [...editingForm.steps];
                                    updated[sIdx].fields[fIdx].required = e.target.checked;
                                    setEditingForm({ ...editingForm, steps: updated });
                                  }}
                                  className="rounded text-[#3658B6] focus:ring-[#3658B6]"
                                />
                                <label htmlFor={`req_${sIdx}_${fIdx}`} className="text-[11px] text-slate-700 cursor-pointer">
                                  پاسخ به این پرسش الزامی است
                                </label>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowFormModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-semibold cursor-pointer"
                >
                  انصراف
                </button>

                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-xl bg-[#0C2340] hover:bg-[#3658B6] text-white text-xs font-bold transition-all shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>ذخیره نهایی فرم</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
