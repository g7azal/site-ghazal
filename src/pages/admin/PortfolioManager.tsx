import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Plus, Edit3, Trash2, ArrowUp, ArrowDown, Upload, FileText, CheckCircle, AlertCircle, Loader2, X } from "lucide-react";

interface PortfolioItem {
  id: string;
  title: { en: string; ar: string };
  category: "Identity" | "Logo" | "Social Media" | "Other";
  description: { en: string; ar: string };
  coverImage: string;
  gallery: string[];
  pdfUrl?: string;
  externalLink?: string;
  order: number;
}

interface PortfolioManagerProps {
  token: string | null;
  portfolio: PortfolioItem[];
  onRefreshPortfolio: () => void;
}

export const PortfolioManager: React.FC<PortfolioManagerProps> = ({
  token,
  portfolio,
  onRefreshPortfolio,
}) => {
  const { t } = useTranslation();

  // Selected item to edit or null for "Add New"
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Form Inputs
  const [titleEn, setTitleEn] = useState("");
  const [titleAr, setTitleAr] = useState("");
  const [category, setCategory] = useState<"Identity" | "Logo" | "Social Media" | "Other">("Identity");
  const [descEn, setDescEn] = useState("");
  const [descAr, setDescAr] = useState("");
  const [externalLink, setExternalLink] = useState("");
  const [order, setOrder] = useState(0);

  // File Inputs
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState("");
  const [galleryFiles, setGalleryFiles] = useState<FileList | null>(null);
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfFileName, setPdfFileName] = useState("");
  
  // Keep track of existing/saved gallery files when editing
  const [existingGallery, setExistingGallery] = useState<string[]>([]);
  const [removePdf, setRemovePdf] = useState(false);

  // Status Handlers
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Open the form for adding a new project
  const handleOpenAddNew = () => {
    setEditingItem(null);
    setTitleEn("");
    setTitleAr("");
    setCategory("Identity");
    setDescEn("");
    setDescAr("");
    setExternalLink("");
    setOrder(portfolio.length + 1);
    setCoverFile(null);
    setCoverPreview("");
    setGalleryFiles(null);
    setGalleryPreviews([]);
    setPdfFile(null);
    setPdfFileName("");
    setExistingGallery([]);
    setRemovePdf(false);
    setErrorText("");
    setIsFormOpen(true);
  };

  // Open the form for editing an existing project
  const handleOpenEdit = (item: PortfolioItem) => {
    setEditingItem(item);
    setTitleEn(item.title.en);
    setTitleAr(item.title.ar);
    setCategory(item.category);
    setDescEn(item.description.en);
    setDescAr(item.description.ar);
    setExternalLink(item.externalLink || "");
    setOrder(item.order);
    setCoverFile(null);
    setCoverPreview(item.coverImage);
    setGalleryFiles(null);
    setGalleryPreviews([]);
    setPdfFile(null);
    setPdfFileName(item.pdfUrl ? item.pdfUrl.split("/").pop() || "" : "");
    setExistingGallery(item.gallery || []);
    setRemovePdf(false);
    setErrorText("");
    setIsFormOpen(true);
  };

  // Cover file change helper
  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCoverFile(file);
      setCoverPreview(URL.createObjectURL(file));
    }
  };

  // Gallery multi-file upload preview helper
  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setGalleryFiles(e.target.files);
      const urls: string[] = [];
      for (let i = 0; i < e.target.files.length; i++) {
        urls.push(URL.createObjectURL(e.target.files[i]));
      }
      setGalleryPreviews(urls);
    }
  };

  // PDF file change helper
  const handlePdfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPdfFile(file);
      setPdfFileName(file.name);
      setRemovePdf(false);
    }
  };

  const handleExcludeExistingGalleryImage = (imgUrl: string) => {
    setExistingGallery((prev) => prev.filter((img) => img !== imgUrl));
  };

  // Submit add/edit form
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setSuccess(false);
    setErrorText("");

    if (!titleEn.trim() || !titleAr.trim() || !descEn.trim() || !descAr.trim()) {
      setErrorText("Please fill out all titles and descriptions.");
      setProcessing(false);
      return;
    }

    if (!editingItem && !coverFile) {
      setErrorText("A cover image thumbnail is required for new projects.");
      setProcessing(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", JSON.stringify({ en: titleEn, ar: titleAr }));
      formData.append("category", category);
      formData.append("description", JSON.stringify({ en: descEn, ar: descAr }));
      formData.append("externalLink", externalLink);
      formData.append("order", String(order));

      if (coverFile) {
        formData.append("coverImage", coverFile);
      }

      if (galleryFiles) {
        for (let i = 0; i < galleryFiles.length; i++) {
          formData.append("gallery", galleryFiles[i]);
        }
      }

      if (pdfFile) {
        formData.append("pdf", pdfFile);
      }

      if (editingItem) {
        // For edits, also send the current valid remaining gallery items as a JSON string
        formData.append("existingGallery", JSON.stringify(existingGallery));
        if (removePdf) {
          formData.append("removePdf", "true");
        }

        const res = await fetch(`/api/portfolio/${editingItem.id}`, {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });

        if (res.ok) {
          setSuccess(true);
          setIsFormOpen(false);
          onRefreshPortfolio();
        } else {
          const errData = await res.json();
          setErrorText(errData.error || "Failed to update project.");
        }
      } else {
        const res = await fetch("/api/portfolio", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });

        if (res.ok) {
          setSuccess(true);
          setIsFormOpen(false);
          onRefreshPortfolio();
        } else {
          const errData = await res.json();
          setErrorText(errData.error || "Failed to create project.");
        }
      }
    } catch (err) {
      setErrorText("File upload failed. Check the sizes are under 10MB.");
    } finally {
      setProcessing(false);
    }
  };

  // Pure manual click-based Up/Down re-ordering algorithm! No dependencies.
  const handleMoveItem = async (index: number, direction: "up" | "down") => {
    const targetIdx = direction === "up" ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= portfolio.length) return;

    const listCopy = [...portfolio];
    
    // Swap item values
    const temp = listCopy[index];
    listCopy[index] = listCopy[targetIdx];
    listCopy[targetIdx] = temp;

    // Reposition order markers
    const updatedOrderings = listCopy.map((item, idx) => ({
      id: item.id,
      order: idx + 1,
    }));

    try {
      const res = await fetch("/api/portfolio/order", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ orderings: updatedOrderings }),
      });

      if (res.ok) {
        onRefreshPortfolio();
      }
    } catch (e) {
      console.error("Failed to update ordering sequence:", e);
    }
  };

  // Delete project
  const handleDeleteItem = async (id: string) => {
    try {
      const res = await fetch(`/api/portfolio/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        setSuccess(true);
        setDeleteConfirmId(null);
        onRefreshPortfolio();
      }
    } catch {
      setErrorText("Purge operation failed.");
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn text-left rtl:text-right">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display font-black text-2xl lg:text-3xl uppercase tracking-wider dark:text-white">
            {t("admin.portfolio.title")}
          </h2>
          <p className="text-xs font-mono tracking-widest text-neutral-400 mt-1 uppercase">
            Manage Design Commissions
          </p>
        </div>
        
        {!isFormOpen && (
          <button
            onClick={handleOpenAddNew}
            className="px-5 py-2.5 bg-brand-blue hover:bg-brand-hover text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer w-fit"
          >
            <Plus className="w-4 h-4" />
            <span>{t("admin.portfolio.addNew")}</span>
          </button>
        )}
      </div>

      {/* Global Status messages */}
      {success && (
        <div className="flex items-center gap-2.5 p-4 bg-green-500/10 text-green-500 rounded-lg border border-green-500/20 text-sm max-w-4xl">
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <span>{t("admin.portfolio.success")}</span>
        </div>
      )}

      {/* 1. EDIT ACTION FORM (Only mounts when visible) */}
      {isFormOpen && (
        <div className="bg-neutral-50/50 dark:bg-neutral-950/25 p-6 md:p-8 rounded-xl border border-neutral-200 dark:border-brand-blue/10 max-w-4xl animate-fadeIn">
          
          <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-900 mb-6">
            <h3 className="font-display font-bold text-lg dark:text-white">
              {editingItem ? "Edit Project Details" : "Create New Portfolio Project"}
            </h3>
            <button
              onClick={() => setIsFormOpen(false)}
              className="p-1 text-neutral-400 hover:text-rose-500 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-6">
            
            {errorText && (
              <div className="flex items-center gap-2.5 p-4 bg-red-500/10 text-red-500 rounded-lg border border-red-500/20 text-sm">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{errorText}</span>
              </div>
            )}

            {/* Titles translation fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">{t("admin.portfolio.titleEn")}</label>
                <input
                  type="text"
                  required
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 rounded-lg outline-none text-sm text-neutral-900 dark:text-white"
                  placeholder="e.g., Royal Oud Brand Identity"
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">{t("admin.portfolio.titleAr")}</label>
                <input
                  type="text"
                  required
                  value={titleAr}
                  onChange={(e) => setTitleAr(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 rounded-lg outline-none text-sm text-neutral-900 dark:text-white"
                  placeholder="مثال: الهوية البصرية للعود الملكي"
                />
              </div>
            </div>

            {/* Category selection and link */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">{t("admin.portfolio.category")}</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 rounded-lg outline-none text-sm text-neutral-900 dark:text-white cursor-pointer"
                >
                  <option value="Identity">{t("portfolio.filterIdentity")}</option>
                  <option value="Logo">{t("portfolio.filterLogo")}</option>
                  <option value="Social Media">{t("portfolio.filterSocial")}</option>
                  <option value="Other">Other / Miscellaneous</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">{t("admin.portfolio.external")}</label>
                <input
                  type="url"
                  value={externalLink}
                  onChange={(e) => setExternalLink(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 rounded-lg outline-none text-sm text-neutral-900 dark:text-white font-mono"
                  placeholder="https://brand-website-redirection.com"
                />
              </div>
            </div>

            {/* Descriptions translation fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">{t("admin.portfolio.descEn")}</label>
                <textarea
                  rows={4}
                  required
                  value={descEn}
                  onChange={(e) => setDescEn(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 rounded-lg outline-none text-sm text-neutral-900 dark:text-white resize-none text-left"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs uppercase font-mono tracking-widest font-semibold text-neutral-500 mb-2">{t("admin.portfolio.descAr")}</label>
                <textarea
                  rows={4}
                  required
                  value={descAr}
                  onChange={(e) => setDescAr(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white dark:bg-studio-dark border border-neutral-250 dark:border-neutral-850 rounded-lg outline-none text-sm text-neutral-900 dark:text-white resize-none text-right"
                ></textarea>
              </div>
            </div>

            {/* Cover File Upload layout */}
            <div className="p-5 bg-white dark:bg-studio-dark border border-neutral-200 dark:border-neutral-850 rounded-lg space-y-3">
              <label className="block text-xs uppercase font-mono tracking-widest font-bold text-neutral-500">{t("admin.portfolio.cover")}</label>
              
              <div className="flex flex-col sm:flex-row items-center gap-4">
                {coverPreview && (
                  <img
                    src={coverPreview}
                    alt="Project Cover preview"
                    className="w-20 h-20 rounded border border-neutral-200 object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
                <label className="px-4 py-2 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-brand-blue rounded cursor-pointer text-xs font-mono font-medium text-neutral-700 dark:text-neutral-300">
                  <span>Select Thumbnail File</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCoverChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Slides/Gallery Upload Layout */}
            <div className="p-5 bg-white dark:bg-studio-dark border border-neutral-200 dark:border-neutral-850 rounded-lg space-y-3">
              <label className="block text-xs uppercase font-mono tracking-widest font-bold text-neutral-500">{t("admin.portfolio.gallery")}</label>
              
              {/* If editing, show currently saved ones with individual delete switches */}
              {existingGallery.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-neutral-400 block">Current Gallery Images:</span>
                  <div className="flex flex-wrap gap-2">
                    {existingGallery.map((imgUrl, idx) => (
                      <div key={idx} className="relative group w-16 h-16 border border-neutral-200 rounded overflow-hidden">
                        <img src={imgUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <button
                          type="button"
                          onClick={() => handleExcludeExistingGalleryImage(imgUrl)}
                          className="absolute inset-0 bg-rose-500/75 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-4">
                <label className="px-4 py-2 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-brand-blue rounded cursor-pointer text-xs font-mono font-medium text-neutral-700 dark:text-neutral-300 w-fit">
                  <span>Add Project Gallery Files</span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleGalleryChange}
                    className="hidden"
                  />
                </label>

                {galleryPreviews.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {galleryPreviews.map((p, idx) => (
                      <img key={idx} src={p} className="w-12 h-12 rounded object-cover border border-neutral-200" />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Specbook optional PDF upload */}
            <div className="p-5 bg-white dark:bg-studio-dark border border-neutral-200 dark:border-neutral-850 rounded-lg space-y-3">
              <label className="block text-xs uppercase font-mono tracking-widest font-bold text-neutral-500">{t("admin.portfolio.pdf")}</label>
              
              <div className="flex flex-col sm:flex-row items-center gap-3">
                {pdfFileName && (
                  <div className="flex items-center gap-1.5 text-xs text-brand-blue font-mono">
                    <FileText className="w-4 h-4" />
                    <span className="max-w-[200px] truncate">{pdfFileName}</span>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <label className="px-4 py-2 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-brand-blue rounded cursor-pointer text-xs font-mono font-medium text-neutral-700 dark:text-neutral-300">
                    <span>Upload PDF Brief</span>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handlePdfChange}
                      className="hidden"
                    />
                  </label>

                  {pdfFileName && (
                    <button
                      type="button"
                      onClick={() => {
                        setPdfFile(null);
                        setPdfFileName("");
                        setRemovePdf(true);
                      }}
                      className="px-3 py-2 border border-rose-500/20 text-rose-550 rounded hover:bg-rose-500/10 text-xs font-mono cursor-pointer"
                    >
                      Delete Specbook
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={processing}
                className="px-6 py-2.5 bg-brand-blue hover:bg-brand-hover text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing file upload...</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>{t("admin.portfolio.save")}</span>
                  </>
                )}
              </button>
              
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="px-6 py-2.5 border border-neutral-300 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}

      {/* 2. MAINGRID PORTFOLIO COMMISSIONS LISTING (Hides when form is editing) */}
      {!isFormOpen && (
        <div className="bg-white dark:bg-neutral-950/20 border border-neutral-200 dark:border-brand-blue/10 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left rtl:text-right text-neutral-500 dark:text-neutral-400">
              <thead className="text-[10px] uppercase font-mono tracking-wider bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-brand-blue/10 text-neutral-400">
                <tr>
                  <th scope="col" className="px-6 py-4">Title</th>
                  <th scope="col" className="px-6 py-4">Category</th>
                  <th scope="col" className="px-6 py-4">Order Layout</th>
                  <th scope="col" className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-900">
                {portfolio.map((item, idx) => {
                  const isFirst = idx === 0;
                  const isLast = idx === portfolio.length - 1;
                  return (
                    <tr key={item.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/10 transition-colors">
                      
                      {/* Projects info */}
                      <td className="px-6 py-4 font-semibold text-neutral-900 dark:text-neutral-100">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.coverImage}
                            alt=""
                            className="w-10 h-10 rounded object-cover border border-neutral-200 dark:border-neutral-800"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex flex-col">
                            <span>{item.title.en}</span>
                            <span className="text-xs font-light text-neutral-400">{item.title.ar}</span>
                          </div>
                        </div>
                      </td>

                      {/* Discipline category */}
                      <td className="px-6 py-4 font-mono text-xs">
                        {item.category}
                      </td>

                      {/* Manual Drag swap index arrow tools */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-neutral-450">
                          <button
                            onClick={() => handleMoveItem(idx, "up")}
                            disabled={isFirst}
                            className={`p-1.5 rounded hover:bg-neutral-100 dark:hover:bg-neutral-900/60 hover:text-brand-blue cursor-pointer transition-colors ${
                              isFirst ? "opacity-30 cursor-not-allowed" : ""
                            }`}
                            title="Promote Up"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleMoveItem(idx, "down")}
                            disabled={isLast}
                            className={`p-1.5 rounded hover:bg-neutral-100 dark:hover:bg-neutral-900/60 hover:text-brand-blue cursor-pointer transition-colors ${
                              isLast ? "opacity-30 cursor-not-allowed" : ""
                            }`}
                            title="Demote Down"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                        </div>
                      </td>

                      {/* Editorial Actions */}
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-3 text-neutral-400">
                          
                          <button
                            onClick={() => handleOpenEdit(item)}
                            className="p-1.5 hover:text-brand-blue hover:bg-brand-blue/5 rounded transition-all cursor-pointer"
                            title="Edit"
                          >
                            <Edit3 className="w-4.5 h-4.5" />
                          </button>

                          {deleteConfirmId === item.id ? (
                            <div className="flex items-center gap-1.5 bg-rose-500/10 pl-2.5 rounded border border-rose-500/25">
                              <span className="text-[10px] font-mono text-rose-500 uppercase font-semibold">Confirm?</span>
                              <button
                                onClick={() => handleDeleteItem(item.id)}
                                className="p-1.5 text-rose-500 hover:text-rose-600 transition-colors cursor-pointer"
                                title="Confirm purge"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setDeleteConfirmId(null)}
                                className="p-1.5 text-neutral-400 hover:text-neutral-600 transition-colors cursor-pointer"
                                title="Cancel"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeleteConfirmId(item.id)}
                              className="p-1.5 hover:text-rose-500 hover:bg-rose-500/5 rounded transition-all cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-4.5 h-4.5" />
                            </button>
                          )}

                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};

export default PortfolioManager;
