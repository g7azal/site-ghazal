import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Mail, CheckCircle, Trash2, Calendar, User, Eye, X, Loader2, AlertCircle } from "lucide-react";

interface MessageInquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: Date;
  read: boolean;
}

interface MessagesInboxProps {
  token: string | null;
  messages: MessageInquiry[];
  onRefreshMessages: () => void;
}

export const MessagesInbox: React.FC<MessagesInboxProps> = ({
  token,
  messages,
  onRefreshMessages,
}) => {
  const { t } = useTranslation();

  // Selected message to view detailed body
  const [readingMsg, setReadingMsg] = useState<MessageInquiry | null>(null);

  // Status handlers
  const [success, setSuccess] = useState(false);
  const [successText, setSuccessText] = useState("");
  const [purgingId, setPurgingId] = useState<string | null>(null);

  const handleMarkRead = async (id: string) => {
    try {
      const res = await fetch(`/api/messages/${id}/read`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        setSuccessText(t("admin.inbox.successRead"));
        setSuccess(true);
        onRefreshMessages();
        // Update currently read if popup is open
        if (readingMsg && readingMsg.id === id) {
          setReadingMsg({ ...readingMsg, read: true });
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/messages/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        setSuccessText(t("admin.inbox.successDelete"));
        setSuccess(true);
        setPurgingId(null);
        if (readingMsg && readingMsg.id === id) {
          setReadingMsg(null);
        }
        onRefreshMessages();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenReader = (msg: MessageInquiry) => {
    setReadingMsg(msg);
    if (!msg.read) {
      handleMarkRead(msg.id);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn text-left rtl:text-right">
      
      {/* Title Header */}
      <div>
        <h2 className="font-display font-black text-2xl lg:text-3xl uppercase tracking-wider dark:text-white">
          {t("admin.inbox.title")}
        </h2>
        <p className="text-xs font-mono tracking-widest text-neutral-400 mt-1 uppercase">
          Client Inquiries & Briefs
        </p>
      </div>

      {/* Grid: Left side table list spans 8 cols, right reader detail card spans 4 if open */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start max-w-6xl">
        
        {/* Table layout spans 12 or 7 depending on split details */}
        <div className={`xl:col-span-8 bg-white dark:bg-neutral-950/20 border border-neutral-200 dark:border-brand-blue/10 rounded-xl overflow-hidden shadow-sm`}>
          
          {messages.length === 0 ? (
            <div className="text-center py-20 text-neutral-400 flex flex-col items-center">
              <Mail className="w-8 h-8 text-neutral-400 mb-3" />
              <span className="text-sm font-semibold tracking-wide">{t("admin.inbox.noMessages")}</span>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left rtl:text-right text-neutral-500 dark:text-neutral-400">
                <thead className="text-[10px] uppercase font-mono tracking-wider bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-brand-blue/10 text-neutral-400">
                  <tr>
                    <th scope="col" className="px-6 py-4">Sender</th>
                    <th scope="col" className="px-6 py-4">Date</th>
                    <th scope="col" className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-900">
                  {messages.map((item) => {
                    const formattedDate = new Date(item.createdAt).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                    });

                    return (
                      <tr
                        key={item.id}
                        className={`hover:bg-neutral-50/50 dark:hover:bg-neutral-904/10 transition-colors cursor-pointer ${
                          !item.read ? "bg-brand-blue/5 border-l-2 border-l-brand-blue dark:bg-brand-blue/5" : ""
                        }`}
                        onClick={() => handleOpenReader(item)}
                      >
                        
                        {/* Sender info */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2.5">
                            {!item.read && (
                              <span className="h-1.5 w-1.5 rounded-full bg-brand-blue animate-pulse"></span>
                            )}
                            <div className="flex flex-col">
                              <span className="font-semibold text-neutral-900 dark:text-neutral-100">{item.name}</span>
                              <span className="text-xs font-mono text-neutral-450 truncate max-w-[170px]">{item.email}</span>
                            </div>
                          </div>
                        </td>

                        {/* Date info */}
                        <td className="px-6 py-4 font-mono text-xs whitespace-nowrap">
                          {formattedDate}
                        </td>

                        {/* Fast actions */}
                        <td className="px-6 py-4 text-center" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-center gap-2.5 text-neutral-400">
                            
                            <button
                              onClick={() => handleOpenReader(item)}
                              className="p-1 rounded hover:text-brand-blue hover:bg-neutral-100 dark:hover:bg-neutral-900"
                              title="Read Message"
                            >
                              <Eye className="w-4 h-4" />
                            </button>

                            {purgingId === item.id ? (
                              <div className="flex items-center gap-1 pl-2.5 bg-rose-500/10 border border-rose-500/25 rounded">
                                <span className="text-[9px] font-mono font-bold text-rose-500 uppercase">Confirm?</span>
                                <button
                                  onClick={() => handleDelete(item.id)}
                                  className="p-1 text-rose-550 hover:text-rose-600 cursor-pointer"
                                  title="Confirm purge"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => setPurgingId(null)}
                                  className="p-1 text-neutral-400 hover:text-neutral-600 cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setPurgingId(item.id)}
                                className="p-1 rounded hover:text-rose-500 hover:bg-rose-500/10 cursor-pointer text-rose-450"
                                title="Delete Inquiry"
                              >
                                <Trash2 className="w-4 h-4" />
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
          )}

        </div>

        {/* Selected message reader container spans 4 cols */}
        <div className="xl:col-span-4">
          {readingMsg ? (
            <div className="p-6 bg-neutral-55/60 dark:bg-neutral-950/25 border border-neutral-200 dark:border-brand-blue/15 rounded-xl box-glow space-y-5 animate-slideLeft text-neutral-800 dark:text-neutral-200">
              
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-900">
                <div className="flex items-center gap-2 text-brand-blue text-xs font-mono uppercase font-bold tracking-wider">
                  <Mail className="w-4 h-4" />
                  <span>Reader Deck</span>
                </div>
                <button
                  onClick={() => setReadingMsg(null)}
                  className="p-1 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Sender titles */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <User className="w-4 h-4 text-neutral-400" />
                  <span className="font-bold text-neutral-950 dark:text-neutral-100">{readingMsg.name}</span>
                </div>

                <div className="text-xs font-mono bg-neutral-100 dark:bg-studio-dark/80 px-2 py-1.5 rounded border border-neutral-200 dark:border-neutral-800 break-all select-all text-neutral-600 dark:text-neutral-400 w-full inline-block">
                  {readingMsg.email}
                </div>

                <div className="flex items-center gap-2 text-xs text-neutral-450 font-mono">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(readingMsg.createdAt).toLocaleString()}</span>
                </div>
              </div>

              {/* Content text */}
              <div className="p-4 bg-white dark:bg-studio-dark/40 border border-neutral-150 dark:border-neutral-850 rounded-lg text-sm leading-relaxed whitespace-pre-wrap font-sans break-words overflow-y-auto max-h-[250px]">
                {readingMsg.message}
              </div>

              {/* Inner action footer */}
              <div className="flex items-center gap-3 pt-3 border-t border-neutral-200 dark:border-neutral-900">
                <button
                  onClick={() => {
                    setPurgingId(readingMsg.id);
                  }}
                  className="px-4 py-2 border border-rose-500 text-rose-500 hover:bg-rose-500/10 rounded text-xs font-semibold cursor-pointer w-full transition-colors flex items-center justify-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Purge Card</span>
                </button>
              </div>

            </div>
          ) : (
            <div className="hidden xl:flex flex-col items-center justify-center p-8 bg-neutral-50/50 dark:bg-neutral-950/10 border border-dashed border-neutral-200 dark:border-neutral-850 rounded-xl h-[300px] text-neutral-400">
              <Eye className="w-8 h-8 text-neutral-350 mb-3 animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-wider text-center">Select an inquiry item to read description</span>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default MessagesInbox;
