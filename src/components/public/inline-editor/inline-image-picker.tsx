"use client";

import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Image as ImageIcon, X } from "lucide-react";
import { REMOVED_IMAGE_URL } from "@/lib/cms/inline-editor-types";
import { type MediaModalState, useInlineEditor } from "./inline-editor-context";
import { previewImageSrc } from "./inline-editor-dom";

export function InlineImagePicker() {
  const { bootstrap, fields, openMediaModal, setViewport, setPreviewMode } = useInlineEditor();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [annotatedImages, setAnnotatedImages] = useState<Set<string>>(new Set());
  const slots = useMemo(() => {
    const options: (Omit<MediaModalState, "isOpen"> & { id: string })[] = [];
    for (const field of fields) {
      if (field.kind === "image" || field.kind === "backgroundImage") {
        if (field.kind === "image" && field.selector && !annotatedImages.has(field.key)) continue;
        options.push({ id: field.key, fieldKey: field.key, kind: field.kind, currentValue: field.value,
          originalValue: field.originalValue, label: field.label,
          ...(field.kind === "image" ? { altText: field.altText } : {}) });
      } else if (field.kind === "homeSolutions") {
        for (const card of field.value) {
          options.push({ id: card.routePath, fieldKey: field.key, kind: "homeSolutionImage",
            solutionRoutePath: card.routePath, currentValue: card.image,
            originalValue: field.originalValue.find(item => item.routePath === card.routePath)?.image,
            altText: card.imageAlt, label: `Solução na Home · ${card.title}` });
        }
      } else if (field.kind === "clientLogos") {
        field.value.forEach((item, idx) => options.push({
          id: `${field.key}:${idx}`, fieldKey: field.key, kind: "clientLogoImage", mediaItemIndex: idx,
          currentValue: item.src, altText: item.alt, originalValue: field.originalValue[idx]?.src,
          label: `Logo de cliente · ${item.alt || idx + 1}`,
        }));
      } else if (field.kind === "directorCards") {
        field.value.forEach((item, idx) => options.push({
          id: `${field.key}:${idx}`, fieldKey: field.key,
          kind: item.mediaType === "image" ? "directorImage" : "directorPoster", mediaItemIndex: idx,
          currentValue: item.mediaType === "image" ? item.src : item.poster || REMOVED_IMAGE_URL,
          originalValue: item.mediaType === "image" ? (field.originalValue[idx]?.mediaType === "image" ? field.originalValue[idx].src : undefined) : field.originalValue[idx]?.poster,
          label: `${item.mediaType === "image" ? "Foto" : "Capa de vídeo"} · ${item.name}`,
        }));
      } else if (field.kind === "cardList") {
        field.value.forEach((item, idx) => {
          if (!item.image) return;
          options.push({ id: `${field.key}:${item.id}`, fieldKey: field.key, kind: "cardListImage",
            cardListItemIndex: idx, currentValue: item.image.src,
            originalValue: field.originalValue[item.sourceIndex]?.image?.src,
            altText: item.image.alt, label: `${field.label} · ${item.texts[0] || `Card ${idx + 1}`}` });
        });
      }
    }
    return options;
  }, [annotatedImages, fields]);

  if (!bootstrap.canEditMedia) return null;
  const visible = slots.filter(slot => `${slot.label} ${slot.altText ?? ""} ${slot.currentValue ?? ""}`.toLowerCase().includes(query.toLowerCase().trim()));

  return <>
    <button aria-label="Imagens da página" className="ec-ie-icon-btn" title="Imagens da página"
      type="button" onClick={() => {
        setAnnotatedImages(new Set(Array.from(document.querySelectorAll("img[data-ec-image-key], video[data-ec-image-key]"), img => img.getAttribute("data-ec-image-key") || "")));
        setQuery(""); setOpen(true);
      }}>
      <ImageIcon size={16} />
    </button>
    {open && createPortal(<div className="ec-ie-backdrop ec-ie-ui" onClick={() => setOpen(false)}>
      <div aria-label="Imagens da página" aria-modal="true" className="ec-ie-modal" role="dialog" onClick={e => e.stopPropagation()}>
        <div className="ec-ie-modal-head">
          <div className="ec-ie-modal-title">Imagens da página · {slots.length}</div>
          <button type="button" aria-label="Fechar lista de imagens" className="ec-ie-icon-btn" onClick={() => setOpen(false)}><X size={16} /></button>
        </div>
        <div className="ec-ie-modal-body">
          <input className="ec-ie-input" aria-label="Buscar imagem da página" placeholder="Buscar imagem ou seção..." value={query} onChange={e => setQuery(e.target.value)} />
          <div className="ec-ie-media-grid">
            {visible.map(({ id, ...slot }) => <button key={id} type="button" className="ec-ie-media-card" title={slot.label} onClick={() => {
              setOpen(false); setViewport("desktop"); setPreviewMode(false); openMediaModal(slot);
            }}>
              {slot.currentValue && slot.currentValue !== REMOVED_IMAGE_URL
                ? <img className="ec-ie-media-thumb" alt="" src={previewImageSrc(slot.currentValue)} loading="lazy" />
                : <div className="ec-ie-media-thumb" aria-label="Sem imagem" />}
              <span className="ec-ie-media-name">{slot.label}</span>
            </button>)}
          </div>
          {!visible.length && <p>Nenhuma imagem encontrada.</p>}
          <a className="ec-ie-admin-link" href="/admin/media" target="_blank" rel="noreferrer">Biblioteca de mídia e fundos globais</a>
        </div>
      </div>
    </div>, document.body)}
  </>;
}
