"use client";

import React, { useState, useRef } from 'react';
import {
  Upload, FileText, Trash2, CheckCircle2,
  RefreshCw, Crop, Download, Settings, HelpCircle,
  Sparkles, Check, Unlock, ChevronDown, ChevronUp, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { parsePdfFile, ExtractedPageData } from '@/utils/pdfParser';
import { processMeeshoPDFs, GeneratedFile, AdvancedSortSelection } from '@/utils/meeshoEngine';
import { parsePriorityExcelFile } from '@/utils/priorityExcel';
import { CropSettings } from '@/constants/cropConfig';
import { SORT_FACTORS, SortFactor, permutationsForPrimary } from '@/constants/sortPermutations';
import { useFeatureAccess } from '@/hooks/useFeatureAccess';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { FEATURES } from '@/constants/features';
import { UpgradeModal } from '@/components/UpgradeModal';
import { toast } from 'sonner';

interface CheckboxOption {
  id: string;
  label: string;
  hideWhenLoggedOut?: boolean;
  hideWhenLoggedIn?: boolean;
}

const DEFAULT_SORT_OPTIONS: Record<string, boolean> = {
  [FEATURES.CROP]: false,
  [FEATURES.CROP_WITHOUT_LOGIN]: false,
  [FEATURES.AUTO_CROP]: false,
  [FEATURES.SORT_COURIER]: false,
  [FEATURES.SORT_SKU]: false,
  [FEATURES.PRIORITY_SKU_EXCEL]: false,
  [FEATURES.SORT_ADVANCED]: false,
  [FEATURES.INVOICE_LABEL_ONLY]: false,
  [FEATURES.INVOICE_TEXT_ONLY]: false,
  [FEATURES.EXCEL]: false,
  [FEATURES.SELLER_EXCEL]: false,
  [FEATURES.ORDER_SUMMARY]: false,
  [FEATURES.PDF]: false,
  [FEATURES.HIGH_QTY]: false,
  [FEATURES.BARCODE]: false,
  [FEATURES.DUPLICATE_CHECK]: false,
  [FEATURES.REMOVE_DUPLICATE]: false,
  [FEATURES.MERGE]: false,
  [FEATURES.IMAGE_RENAME]: false,
};

export default function MeeshoClient() {
  const router = useRouter();
  const { checkAccess, hasAccess, showUpgradeModal, setShowUpgradeModal } = useFeatureAccess();
  const { user, isLoading } = useAuth();

  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressMessage, setProgressMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [completedStats, setCompletedStats] = useState<{
    higherQtyTotal: number;
    totalLabels: number;
    duplicateCount: number;
    generatedFiles: GeneratedFile[];
  } | null>(null);

  const [crop4x4, setCrop4x4] = useState(true);

  const [sortPrimaryFactor, setSortPrimaryFactor] = useState<SortFactor | "">("");
  const [sortFullOrder, setSortFullOrder] = useState("");

  const [activeSortMatrixGroups, setActiveSortMatrixGroups] = useState<Record<string, boolean>>({
    Courier: false,
    SKU: false,
    Size: false,
    Color: false,
  });

  const [isInvoiceChecked, setIsInvoiceChecked] = useState(false);
  const [withoutTextInvoice, setWithoutTextInvoice] = useState(false);
  const [onlyTextInvoice, setOnlyTextInvoice] = useState(false);

  const [priorityExcelFile, setPriorityExcelFile] = useState<File | null>(null);
  const priorityExcelInputRef = useRef<HTMLInputElement>(null);

  const [sortOptions, setSortOptions] = useState<Record<string, boolean>>({
    [FEATURES.CROP]: false,
    [FEATURES.CROP_WITHOUT_LOGIN]: false,
    [FEATURES.AUTO_CROP]: false,
    [FEATURES.SORT_COURIER]: false,
    [FEATURES.SORT_SKU]: false,
    [FEATURES.PRIORITY_SKU_EXCEL]: false,
    [FEATURES.SORT_ADVANCED]: false,
    [FEATURES.INVOICE_LABEL_ONLY]: false,
    [FEATURES.INVOICE_TEXT_ONLY]: false,
    [FEATURES.EXCEL]: false,
    [FEATURES.SELLER_EXCEL]: false,
    [FEATURES.ORDER_SUMMARY]: false,
    [FEATURES.PDF]: false,
    [FEATURES.HIGH_QTY]: false,
    [FEATURES.BARCODE]: false,
    [FEATURES.DUPLICATE_CHECK]: false,
    [FEATURES.REMOVE_DUPLICATE]: false,
    [FEATURES.MERGE]: false,
    [FEATURES.IMAGE_RENAME]: false,
  });

  const [highQtyDefaultApplied, setHighQtyDefaultApplied] = useState(false);

  // Adjust state during render (per React's recommended pattern) once auth
  // finishes loading, instead of syncing it via an Effect.
  if (!isLoading && !highQtyDefaultApplied) {
    setHighQtyDefaultApplied(true);
    if (user && hasAccess(FEATURES.HIGH_QTY)) {
      setSortOptions(prev => ({ ...prev, [FEATURES.HIGH_QTY]: true }));
    }
  }

  const handleOptionToggle = (key: string) => {
    // If turning ON, check access
    if (!sortOptions[key]) {
      const accessKey = key === FEATURES.SORT_ADVANCED ? FEATURES.SORT_COURIER : key;
      if (!checkAccess(accessKey)) return;
    }
    setSortOptions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const triggerDownload = (generatedFiles: GeneratedFile[]) => {
    if (generatedFiles.length === 0) return;
    generatedFiles.forEach((file, index) => {
      // Add a slight delay to prevent browser from blocking multiple downloads
      setTimeout(() => {
        const url = URL.createObjectURL(file.blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = file.filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }, index * 300);
    });
    toast.success(`Started downloading ${generatedFiles.length} file(s)!`);
  };

  const handleProcess = async () => {
    if (files.length === 0) {
      toast.error("Please upload a PDF first.");
      return;
    }

    const autoCropOn = sortOptions[FEATURES.AUTO_CROP] && hasAccess(FEATURES.AUTO_CROP);

    setIsProcessing(true);
    setProgress(10);
    setProgressMessage("Initializing PDF parsers...");

    try {
      setProgress(20);
      setProgressMessage("Extracting text coordinates...");

      let extractedDataArray: { data: ExtractedPageData[], srcBlob: ArrayBuffer, fileName: string }[] = [];

      for (let i = 0; i < files.length; i++) {
        const { data, srcBlob } = await parsePdfFile(files[i]);
        extractedDataArray.push({ data, srcBlob, fileName: files[i].name });
        setProgress(20 + Math.floor((i / files.length) * 30));
      }

      setProgress(55);
      setProgressMessage("Generating custom reports...");

      const validSortOptions: Record<string, boolean> = {};
      for (const [k, v] of Object.entries(sortOptions)) {
        if (v) {
          if (k === FEATURES.SORT_ADVANCED) {
            if (hasAccess(FEATURES.SORT_COURIER)) validSortOptions[k] = true;
          } else if (hasAccess(k)) {
            validSortOptions[k] = true;
          }
        }
      }

      // Free features
      validSortOptions[FEATURES.CROP] = true;
      validSortOptions[FEATURES.CROP_WITHOUT_LOGIN] = true;

      if (isInvoiceChecked) {
        if (withoutTextInvoice) validSortOptions[FEATURES.INVOICE_LABEL_ONLY] = true;
        if (onlyTextInvoice) validSortOptions[FEATURES.INVOICE_TEXT_ONLY] = true;
      }

      let priorityExcelSkus: string[] | undefined;
      if (validSortOptions[FEATURES.SORT_SKU] && validSortOptions[FEATURES.PRIORITY_SKU_EXCEL] && priorityExcelFile) {
        priorityExcelSkus = await parsePriorityExcelFile(priorityExcelFile);
      }

      const crop: CropSettings = autoCropOn
        ? { mode: 'auto' }
        : crop4x4
          ? { mode: 'manual', manualSize: '4x4' }
          : { mode: 'none' };

      const advancedSort: AdvancedSortSelection = {
        enabled: !!validSortOptions[FEATURES.SORT_ADVANCED] && !!sortFullOrder,
        fullOrder: sortFullOrder,
      };

      const stats = await processMeeshoPDFs(
        extractedDataArray,
        { sortOptions: validSortOptions, crop, advancedSort, priorityExcelSkus },
        (msg, pct) => {
          setProgressMessage(msg);
          setProgress(55 + Math.floor((pct / 100) * 45));
        }
      );

      setFiles([]);
      setCompletedStats(stats);
      triggerDownload(stats.generatedFiles);
      setTimeout(() => resetToIdle(), 3000);
    } catch (err: any) {
      console.error(err);
      toast.error("Processing failed: " + err.message);
    } finally {
      setIsProcessing(false);
      setProgress(100);
    }
  };

  const handleDownload = () => {
    if (completedStats?.generatedFiles) {
      triggerDownload(completedStats.generatedFiles);
    }
  };

  const resetToIdle = () => {
    setFiles([]);
    setCompletedStats(null);
    setProgress(0);
    setProgressMessage("");
    setCrop4x4(true);
    setSortOptions({
      ...DEFAULT_SORT_OPTIONS,
      [FEATURES.HIGH_QTY]: !!(user && hasAccess(FEATURES.HIGH_QTY)),
    });
    setSortPrimaryFactor("");
    setSortFullOrder("");
    setActiveSortMatrixGroups({ Courier: false, SKU: false, Size: false, Color: false });
    setIsInvoiceChecked(false);
    setWithoutTextInvoice(false);
    setOnlyTextInvoice(false);
    setPriorityExcelFile(null);
  };

  const toggleMatrixGroup = (group: string) => {
    setActiveSortMatrixGroups(prev => ({ ...prev, [group]: !prev[group] }));
  };

  const handleMatrixSortSelect = (factor: SortFactor, fullOrder: string) => {
    if (!checkAccess(FEATURES.SORT_COURIER)) return;
    if (sortOptions[FEATURES.SORT_ADVANCED] && sortFullOrder === fullOrder) {
      setSortOptions(prev => ({ ...prev, [FEATURES.SORT_ADVANCED]: false }));
      setSortFullOrder("");
      setSortPrimaryFactor("");
    } else {
      setSortOptions(prev => ({ ...prev, [FEATURES.SORT_ADVANCED]: true }));
      setSortPrimaryFactor(factor);
      setSortFullOrder(fullOrder);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <UpgradeModal isOpen={showUpgradeModal} onClose={() => setShowUpgradeModal(false)} />
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="mb-10 text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs font-bold text-pink-600 uppercase tracking-wider">
            Meesho Label Tool
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Meesho Label Processing
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-medium max-w-2xl mx-auto">Upload your Meesho shipping labels for instant sorting and customized reports.</p>
        </div>

        {!user && (
          <div className="mb-6 flex items-center gap-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl px-5 py-4">
            <Unlock size={20} className="shrink-0" />
            <p className="text-sm font-medium">
              You&apos;re not logged in. Only <b>Crop Without Login</b> is available (if enabled by admin) &mdash; every other feature requires an account.
            </p>
          </div>
        )}

        {user && user.expiry_date && new Date(user.expiry_date).getTime() < Date.now() && (
          <div className="mb-6 flex items-center gap-3 bg-red-50 border border-red-200 text-red-800 rounded-2xl px-5 py-4 shadow-sm shadow-red-100/50">
            <Unlock size={20} className="shrink-0" />
            <p className="text-sm font-medium">
              <b>Your plan has expired!</b> Premium features are disabled. Please renew your subscription to unlock them.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Main Processing Area */}
          <div className="lg:col-span-8">

            {/* Checkboxes UI Section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`bg-white rounded-3xl p-6 border border-slate-100 shadow-xl shadow-slate-200/40 transition-all ${isProcessing ? 'opacity-60 pointer-events-none' : ''}`}
            >
              <div className="flex items-center gap-2 mb-6">
                <Settings size={20} className="text-slate-500" />
                <h3 className="text-lg font-bold text-slate-800">Label Processing Options</h3>
              </div>

              <div className="space-y-6">

                {/* PRIMARY SORTING */}
                <div className="border border-slate-200 bg-slate-50/50 rounded-2xl p-5 relative mt-4">
                  <span className="absolute -top-3 left-4 bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Primary Sorting</span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                    {[
                      { id: FEATURES.SORT_COURIER, label: "Pickup Sorting (Courier Sort)" },
                      { id: FEATURES.SORT_SKU, label: "SKU Sorting" }
                    ].map(opt => {
                      const allowed = hasAccess(opt.id);
                      const isChecked = sortOptions[opt.id] && allowed;
                      return (
                        <label
                          key={opt.id}
                          className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${!allowed ? 'bg-slate-50 border-slate-200 opacity-[0.4] cursor-not-allowed' : 'cursor-pointer ' + (isChecked ? 'bg-slate-100 border-slate-300 shadow-sm' : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50')}`}
                          onClick={(e) => {
                            if (!allowed) {
                              e.preventDefault();
                              toast.error("Premium Feature Locked! Trial expired or plan doesn't support this.");
                              setShowUpgradeModal(true);
                            }
                          }}
                        >
                          <input
                            type="checkbox"
                            className="hidden"
                            checked={isChecked}
                            disabled={!allowed}
                            onChange={() => { if (allowed) handleOptionToggle(opt.id); }}
                          />
                          <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${!allowed ? 'bg-slate-200 border-slate-300' : isChecked ? 'bg-slate-800 border-slate-800' : 'border-slate-300'}`}>
                            {isChecked && <Check size={14} className="text-white" />}
                          </div>
                          <span className={`text-sm font-medium truncate ${!allowed ? 'text-slate-500' : isChecked ? 'text-slate-800' : 'text-slate-600'}`}>
                            {opt.label}
                          </span>
                          {!allowed ? (
                            <span className="ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded-sm bg-slate-200 text-slate-600 shrink-0">LOCKED</span>
                          ) : null}
                        </label>
                      );
                    })}
                  </div>

                  {/* Priority SKU Excel Upload */}
                  {sortOptions[FEATURES.SORT_SKU] && hasAccess(FEATURES.SORT_SKU) && (
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <label className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${!hasAccess(FEATURES.PRIORITY_SKU_EXCEL) ? 'bg-slate-50 border-slate-200 opacity-[0.4] cursor-not-allowed' : 'cursor-pointer bg-white border-slate-200 hover:border-slate-300'}`}
                        onClick={(e) => {
                          if (!hasAccess(FEATURES.PRIORITY_SKU_EXCEL)) {
                            e.preventDefault();
                            toast.error("Premium Feature Locked!");
                            setShowUpgradeModal(true);
                          }
                        }}
                      >
                        <input
                          type="checkbox"
                          className="hidden"
                          checked={sortOptions[FEATURES.PRIORITY_SKU_EXCEL] && hasAccess(FEATURES.PRIORITY_SKU_EXCEL)}
                          disabled={!hasAccess(FEATURES.PRIORITY_SKU_EXCEL)}
                          onChange={() => {
                            if (hasAccess(FEATURES.PRIORITY_SKU_EXCEL)) handleOptionToggle(FEATURES.PRIORITY_SKU_EXCEL);
                          }}
                        />
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${!hasAccess(FEATURES.PRIORITY_SKU_EXCEL) ? 'bg-slate-200 border-slate-300' : sortOptions[FEATURES.PRIORITY_SKU_EXCEL] ? 'bg-slate-800 border-slate-800' : 'border-slate-300'}`}>
                          {sortOptions[FEATURES.PRIORITY_SKU_EXCEL] && hasAccess(FEATURES.PRIORITY_SKU_EXCEL) && <Check size={14} className="text-white" />}
                        </div>
                        <span className="text-sm font-medium text-slate-700">Priority SKU Excel</span>
                      </label>

                      {sortOptions[FEATURES.PRIORITY_SKU_EXCEL] && hasAccess(FEATURES.PRIORITY_SKU_EXCEL) && (
                        <div className="mt-3 flex items-center gap-3">
                          <input
                            type="file"
                            ref={priorityExcelInputRef}
                            accept=".xlsx,.xls"
                            className="hidden"
                            onChange={(e) => setPriorityExcelFile(e.target.files?.[0] || null)}
                          />
                          <button
                            onClick={() => priorityExcelInputRef.current?.click()}
                            className="text-xs font-semibold px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                          >
                            {priorityExcelFile ? "Change File" : "Upload Priority Excel"}
                          </button>
                          {priorityExcelFile && (
                            <span className="text-xs text-slate-500 truncate">{priorityExcelFile.name}</span>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* ADVANCED SORTING MATRIX */}
                <div className={`border rounded-2xl p-5 relative mt-4 transition-colors ${sortOptions[FEATURES.SORT_ADVANCED] ? 'border-slate-300 bg-slate-50/50' : 'border-slate-200 bg-white'}`}>
                  <label className={`absolute -top-3 left-4 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider cursor-pointer flex items-center gap-2 transition-colors ${sortOptions[FEATURES.SORT_ADVANCED] ? 'bg-slate-100 text-slate-700' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>
                    <input
                      type="checkbox"
                      className="hidden"
                      checked={!!sortOptions[FEATURES.SORT_ADVANCED]}
                      onChange={() => {
                        if (!hasAccess(FEATURES.SORT_COURIER)) {
                          toast.error("Premium Feature Locked!");
                          setShowUpgradeModal(true);
                          return;
                        }
                        handleOptionToggle(FEATURES.SORT_ADVANCED);
                        if (sortOptions[FEATURES.SORT_ADVANCED]) {
                           // Turning off
                           setSortFullOrder("");
                           setSortPrimaryFactor("");
                        }
                      }}
                    />
                    <div className={`w-3.5 h-3.5 rounded-sm flex items-center justify-center transition-colors ${sortOptions[FEATURES.SORT_ADVANCED] ? 'bg-slate-800 text-white' : 'bg-white border border-slate-300'}`}>
                      {sortOptions[FEATURES.SORT_ADVANCED] && <Check size={10} />}
                    </div>
                    Advanced Sort Matrix
                  </label>

                  {sortOptions[FEATURES.SORT_ADVANCED] && (
                    <div className="space-y-3 mt-3">
                      {SORT_FACTORS.map((factor) => {
                        const isOpen = activeSortMatrixGroups[factor];
                        return (
                          <div key={factor} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                          <button
                            onClick={() => toggleMatrixGroup(factor)}
                            className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
                          >
                            <span className="font-bold text-slate-800 text-sm">{factor} Primary Factors</span>
                            {isOpen ? <ChevronUp size={18} className="text-slate-500" /> : <ChevronDown size={18} className="text-slate-500" />}
                          </button>

                          {isOpen && (
                            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white border-t border-slate-100">
                              {permutationsForPrimary(factor).map((order) => {
                                const isChecked = sortOptions[FEATURES.SORT_ADVANCED] && sortFullOrder === order && hasAccess(FEATURES.SORT_COURIER);
                                const allowed = hasAccess(FEATURES.SORT_COURIER);
                                return (
                                  <label
                                    key={order}
                                    className={`flex items-center gap-2 p-2 rounded-lg border transition-all ${!allowed ? 'bg-slate-50 border-slate-100 opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-slate-300 hover:bg-slate-50 ' + (isChecked ? 'border-slate-300 bg-slate-100/60' : 'border-slate-100')}`}
                                    onClick={(e) => {
                                      if (!allowed) {
                                        e.preventDefault();
                                        toast.error("Premium Feature Locked!");
                                        setShowUpgradeModal(true);
                                      }
                                    }}
                                  >
                                    <input
                                      type="checkbox"
                                      className="hidden"
                                      checked={isChecked}
                                      disabled={!allowed}
                                      onChange={() => { if (allowed) handleMatrixSortSelect(factor, order); }}
                                    />
                                    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0 ${isChecked ? 'bg-slate-800 border-slate-800' : 'border-slate-300'}`}>
                                      {isChecked && <Check size={12} className="text-white" />}
                                    </div>
                                    <span className="text-xs font-semibold text-slate-600 truncate">{order}</span>
                                  </label>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                    </div>
                  )}
                </div>

                {/* REPORTS & INVOICE SECTION */}
                <div className="border border-slate-200 bg-slate-50/50 rounded-2xl p-5 relative mt-4">
                  <span className="absolute -top-3 left-4 bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Reports & Extra Features</span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2 mb-4">
                    {[
                      { id: FEATURES.EXCEL, label: "Excel Report (SKU & Order Summary)" },
                      { id: FEATURES.HIGH_QTY, label: "High Qty Separate" },
                    ].map(opt => {
                      const allowed = hasAccess(opt.id);
                      const isChecked = sortOptions[opt.id] && allowed;
                      return (
                        <label
                          key={opt.id}
                          className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${!allowed ? 'bg-slate-50 border-slate-200 opacity-[0.4] cursor-not-allowed' : 'cursor-pointer ' + (isChecked ? 'bg-slate-100 border-slate-300 shadow-sm' : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50')}`}
                          onClick={(e) => {
                            if (!allowed) {
                              e.preventDefault();
                              toast.error("Premium Feature Locked!");
                              setShowUpgradeModal(true);
                            }
                          }}
                        >
                          <input
                            type="checkbox"
                            className="hidden"
                            checked={isChecked}
                            disabled={!allowed}
                            onChange={() => { if (allowed) handleOptionToggle(opt.id); }}
                          />
                          <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${!allowed ? 'bg-slate-200 border-slate-300' : isChecked ? 'bg-slate-800 border-slate-800' : 'border-slate-300'}`}>
                            {isChecked && <Check size={14} className="text-white" />}
                          </div>
                          <span className={`text-sm font-medium truncate ${!allowed ? 'text-slate-500' : isChecked ? 'text-slate-800' : 'text-slate-600'}`}>
                            {opt.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  {/* Invoice Checkbox */}
                  <div className="pt-4 border-t border-slate-200">
                    <label className="flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer bg-white border-slate-200 hover:border-slate-300 w-full sm:w-auto mb-2">
                      <input
                        type="checkbox"
                        className="hidden"
                        checked={isInvoiceChecked}
                        onChange={() => setIsInvoiceChecked(!isInvoiceChecked)}
                      />
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${isInvoiceChecked ? 'bg-slate-800 border-slate-800' : 'border-slate-300'}`}>
                        {isInvoiceChecked && <Check size={14} className="text-white" />}
                      </div>
                      <span className={`text-sm font-medium ${isInvoiceChecked ? 'text-slate-800' : 'text-slate-600'}`}>
                        Invoice
                      </span>
                    </label>

                    {/* Invoice Split Settings (Free Features as per user) */}
                    {isInvoiceChecked && (
                      <div className="bg-[#f8fafc] border border-[#e2e8f0] p-[15px] rounded-[14px] mt-2">
                        <div className="text-[13px] font-bold mb-[12px] text-[#0f172a]">
                          🧾 Invoice & Text Generation Options
                        </div>
                        <div className="flex flex-col gap-3">
                          <label className="flex items-center gap-3 text-[13px] font-semibold cursor-pointer text-[#334155]">
                            <input
                              type="checkbox"
                              checked={withoutTextInvoice}
                              onChange={() => setWithoutTextInvoice(!withoutTextInvoice)}
                              className="w-4 h-4 cursor-pointer accent-slate-700"
                            />
                            Without Text Invoice (Shipping Label Only)
                          </label>
                          <label className="flex items-center gap-3 text-[13px] font-semibold cursor-pointer text-[#334155]">
                            <input
                              type="checkbox"
                              checked={onlyTextInvoice}
                              onChange={() => setOnlyTextInvoice(!onlyTextInvoice)}
                              className="w-4 h-4 cursor-pointer accent-slate-700"
                            />
                            Only Text Invoice (Tax Invoice Only)
                          </label>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-3 leading-relaxed p-2 bg-white rounded-lg border border-slate-200">
                          💡 If checked, separate PDF files will be created in the final output folders. First option gives top half, second option gives bottom half.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>

          </div>

          {/* Upload & Process Area */}
          <div className="lg:col-span-4 space-y-6">

            {/* File Upload Zone */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xl shadow-slate-200/40">
              <input
                type="file"
                ref={fileInputRef}
                onChange={(e) => {
                  if (e.target.files) {
                    const newFiles = Array.from(e.target.files).filter(f => f.type === 'application/pdf');
                    setFiles(prev => {
                      const existingNames = new Set(prev.map(f => f.name));
                      const uniqueNew = newFiles.filter(f => !existingNames.has(f.name));
                      return [...prev, ...uniqueNew];
                    });
                  }
                  // Reset input value so the same file can be selected again if needed
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                className="hidden"
                multiple
                accept=".pdf"
              />

              {!isProcessing && !completedStats && (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed border-slate-200 hover:border-slate-400 hover:bg-slate-100/60 bg-slate-50 rounded-2xl text-center cursor-pointer transition-all flex flex-col items-center justify-center ${files.length > 0 ? 'p-6 min-h-[120px] mb-6' : 'p-10 min-h-[220px]'}`}
                >
                  <div className={`bg-white rounded-full shadow-sm flex items-center justify-center ${files.length > 0 ? 'w-12 h-12 mb-3' : 'w-16 h-16 mb-4'}`}>
                    <Upload size={files.length > 0 ? 24 : 28} className="text-slate-500" />
                  </div>
                  <h3 className={`${files.length > 0 ? 'text-md' : 'text-lg'} font-bold text-slate-700 mb-1`}>
                    {files.length > 0 ? 'Add More Labels' : 'Upload Meesho Labels'}
                  </h3>
                  {!files.length && <p className="text-slate-500 text-sm max-w-xs">Drag and drop your PDF shipping labels here or click to browse files from your device.</p>}
                </div>
              )}

              {files.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-slate-800">Selected Files ({files.length})</h3>
                    <button
                      onClick={() => setFiles([])}
                      className="text-rose-500 hover:bg-rose-50 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1"
                    >
                      <Trash2 size={16} /> Clear All
                    </button>
                  </div>
                  <div className="max-h-48 overflow-y-auto space-y-2 pr-2">
                    {files.map((f, i) => (
                      <div key={i} className="flex items-center justify-between bg-slate-50 border border-slate-100 p-3 rounded-xl">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <FileText size={20} className="text-slate-500 shrink-0" />
                          <span className="text-sm font-medium text-slate-700 truncate">{f.name}</span>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-xs text-slate-400">{(f.size / 1024 / 1024).toFixed(2)} MB</span>
                          <button
                            onClick={() => setFiles(prev => prev.filter((_, idx) => idx !== i))}
                            className="p-1 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-md transition-colors"
                            title="Remove file"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Processing and Actions */}
            {!completedStats && (
              <div className={`bg-white rounded-3xl p-6 border border-slate-100 shadow-xl shadow-slate-200/40 flex flex-col gap-4 transition-all ${isProcessing ? 'opacity-60 pointer-events-none' : ''}`}>
                <label className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer w-full ${isProcessing ? 'opacity-60 border-slate-200 bg-slate-50' : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-slate-100/50'}`}>
                  <input
                    type="checkbox"
                    className="hidden"
                    checked={crop4x4}
                    onChange={() => setCrop4x4(prev => !prev)}
                  />
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${crop4x4 ? 'bg-slate-800 border-slate-800' : 'border-slate-300'}`}>
                    {crop4x4 && <Check size={14} className="text-white" />}
                  </div>
                  <span className={`text-sm font-medium ${crop4x4 ? 'text-slate-800' : 'text-slate-600'}`}>
                    Crop 4x4 (default)
                  </span>
                </label>
                <button
                  onClick={handleProcess}
                  disabled={isProcessing}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-2xl text-lg font-bold shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="animate-spin" size={24} />
                      {progressMessage} ({progress}%)
                    </>
                  ) : (
                    <>
                      <Crop size={24} />
                      Process & Crop Labels
                    </>
                  )}
                </button>
                {isProcessing && (
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
                  </div>
                )}
              </div>
            )}

            {/* Success Area */}
            {completedStats && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-3xl text-white shadow-xl shadow-slate-800/20 text-center relative overflow-hidden">
                <div className="absolute -top-12 -right-12 text-white/10">
                  <CheckCircle2 size={140} />
                </div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <CheckCircle2 size={32} className="text-blue-600" />
                  </div>
                  <h2 className="text-xl font-bold mb-2">Processing Complete!</h2>
                  <p className="text-slate-300 text-sm mb-6">Successfully sorted and customized {completedStats.totalLabels} labels.</p>

                  <div className="grid grid-cols-3 gap-2 mb-6">
                    <div className="bg-black/10 rounded-2xl p-3 backdrop-blur-sm border border-white/10">
                      <p className="text-slate-300 text-[10px] font-bold uppercase mb-1">Labels</p>
                      <p className="text-xl font-bold">{completedStats.totalLabels}</p>
                    </div>
                    <div className="bg-black/10 rounded-2xl p-3 backdrop-blur-sm border border-white/10">
                      <p className="text-slate-300 text-[10px] font-bold uppercase mb-1">High Qty</p>
                      <p className="text-xl font-bold">{completedStats.higherQtyTotal}</p>
                    </div>
                    <div className="bg-black/10 rounded-2xl p-3 backdrop-blur-sm border border-white/10">
                      <p className="text-slate-300 text-[10px] font-bold uppercase mb-1">Dupes</p>
                      <p className="text-xl font-bold">{completedStats.duplicateCount}</p>
                    </div>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-3">
                    <button
                      onClick={handleDownload}
                      className="w-full px-6 py-3 bg-white text-blue-600 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
                    >
                      <Download size={20} />
                      Download Files
                    </button>
                    <button
                      onClick={resetToIdle}
                      className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white border border-blue-400 rounded-xl font-bold transition-all"
                    >
                      Process Another
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

          </div>

        </div>

        {/* Info Section (moved to bottom) */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mt-8">
          <div className="md:col-span-3 bg-white rounded-3xl p-6 border border-slate-100 shadow-xl shadow-slate-200/40">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <HelpCircle size={18} className="text-blue-500" />
              How it works
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">1</div>
                <p className="text-sm text-slate-600">Upload multiple Meesho shipping label PDFs at once.</p>
              </li>
              <li className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">2</div>
                <p className="text-sm text-slate-600">Select your advanced sorting options (Courier, SKU, 24-level, and more).</p>
              </li>
              <li className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs shrink-0">3</div>
                <p className="text-sm text-slate-600">Download the cleanly cropped PDFs, images and Excel reports directly to your device.</p>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 text-white shadow-xl shadow-orange-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={20} />
              <h3 className="font-bold text-lg">Pro Features</h3>
            </div>
            <p className="text-amber-50 text-sm mb-4">
              Unlock Excel reports, advanced sorting, image rename, and duplicate checking with a Premium Plan.
            </p>
            <button
              onClick={() => router.push("/plans")}
              className="w-full py-2.5 bg-white text-orange-600 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all"
            >
              View Pricing
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
