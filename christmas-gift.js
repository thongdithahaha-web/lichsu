/**
 * Full 3D Christmas Tree Gift Link Creator, Codec, Image Compressor,
 * Gift Letter Modal & Polaroid Lightbox
 * Ported 100% from Lê Kim Lâm DEV's source code
 */
(function (global) {
  "use strict";

  const MAX_PHOTOS = 5;
  const MAX_TITLE_LENGTH = 80;
  const MAX_MESSAGE_LENGTH = 1200;
  const MAX_SENDER_LENGTH = 60;
  const MAX_SNOWMAN_NOTE_LENGTH = 70;
  const QR_SAFE_MAX_LENGTH = 1800;

  const DEFAULT_SNOWMAN_NOTE = "Hãy mở quà để xem lời nhắn";

  const DEFAULT_CARD = {
    title: "Giáng Sinh An Lành",
    message:
      "Chúc bạn một mùa Giáng Sinh thật ấm áp, an lành và thi Cuối Kì I đạt điểm cao ở cả 5 môn Sử, Công Nghệ, Sinh, Vật Lí, Tiếng Anh! Mong rằng năm mới sẽ mang đến thật nhiều sức khỏe, niềm vui và những ước mơ trở thành hiện thực!",
    sender: "Lê Kim Lâm DEV",
    snowmanNote: DEFAULT_SNOWMAN_NOTE,
    musicId: "jingle-bells",
    photos: []
  };

  const VALID_MUSIC_IDS = new Set(["jingle-bells", "we-wish", "silent-night", "starlight-waltz"]);

  function sanitizeMusicId(val) {
    return typeof val === "string" && VALID_MUSIC_IDS.has(val) ? val : "jingle-bells";
  }

  function sanitizePhotoList(val) {
    if (!Array.isArray(val)) return [];
    const clean = [];
    for (const item of val) {
      if (typeof item !== "string") continue;
      const trimmed = item.trim();
      if (trimmed.startsWith("data:image/") || trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
        clean.push(trimmed);
        if (clean.length >= MAX_PHOTOS) break;
      }
    }
    return clean;
  }

  function encodeCardPayload(card) {
    const payload = {
      v: 1,
      t: String(card.title || "").trim().slice(0, MAX_TITLE_LENGTH),
      m: String(card.message || "").trim().slice(0, MAX_MESSAGE_LENGTH)
    };
    const sender = String(card.sender || "").trim().slice(0, MAX_SENDER_LENGTH);
    if (sender) payload.s = sender;
    const note = String(card.snowmanNote || "").trim().slice(0, MAX_SNOWMAN_NOTE_LENGTH);
    if (note && note !== DEFAULT_SNOWMAN_NOTE) payload.n = note;
    const musicId = sanitizeMusicId(card.musicId);
    if (musicId !== "jingle-bells") payload.mu = musicId;
    const photos = sanitizePhotoList(card.photos);
    if (photos.length > 0) payload.p = photos;

    const json = JSON.stringify(payload);
    if (global.LZString && typeof global.LZString.compressToEncodedURIComponent === "function") {
      return global.LZString.compressToEncodedURIComponent(json);
    }
    return encodeURIComponent(json);
  }

  function decodeCardPayload(encoded) {
    if (!encoded || typeof encoded !== "string") return null;
    try {
      let raw = null;
      if (global.LZString && typeof global.LZString.decompressFromEncodedURIComponent === "function") {
        raw = global.LZString.decompressFromEncodedURIComponent(encoded.trim());
      }
      if (!raw) {
        try {
          raw = decodeURIComponent(encoded.trim());
        } catch (_) {}
      }
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      const title = typeof parsed.t === "string" ? parsed.t.trim() : "";
      const message = typeof parsed.m === "string" ? parsed.m.trim() : "";
      if (!title || !message) return null;

      return {
        title: title.slice(0, MAX_TITLE_LENGTH),
        message: message.slice(0, MAX_MESSAGE_LENGTH),
        sender: typeof parsed.s === "string" ? parsed.s.trim().slice(0, MAX_SENDER_LENGTH) : "",
        snowmanNote:
          typeof parsed.n === "string" && parsed.n.trim()
            ? parsed.n.trim().slice(0, MAX_SNOWMAN_NOTE_LENGTH)
            : DEFAULT_SNOWMAN_NOTE,
        musicId: sanitizeMusicId(parsed.mu),
        photos: sanitizePhotoList(parsed.p)
      };
    } catch (_) {
      return null;
    }
  }

  function extractEncodedParam(search, hash) {
    if (hash) {
      const cleanedHash = hash.startsWith("#") ? hash.slice(1) : hash;
      const hashParams = new URLSearchParams(cleanedHash);
      const fromHash = hashParams.get("c") || hashParams.get("card") || hashParams.get("data");
      if (fromHash) return fromHash;
    }
    if (search) {
      const cleanedSearch = search.startsWith("?") ? search.slice(1) : search;
      const searchParams = new URLSearchParams(cleanedSearch);
      const fromSearch = searchParams.get("c") || searchParams.get("card") || searchParams.get("data");
      if (fromSearch) return fromSearch;
    }
    return null;
  }

  function resolveCardFromLocation() {
    const encoded = extractEncodedParam(window.location.search, window.location.hash);
    if (!encoded) {
      return { card: { ...DEFAULT_CARD }, isCustomLink: false, hasError: false };
    }
    const decoded = decodeCardPayload(encoded);
    if (!decoded) {
      return { card: { ...DEFAULT_CARD }, isCustomLink: false, hasError: true };
    }
    return { card: decoded, isCustomLink: true, hasError: false };
  }

  function buildShareUrl(card) {
    const cleanBase = window.location.href.split("#")[0].split("?")[0];
    return `${cleanBase}#c=${encodeCardPayload(card)}`;
  }

  function isQrFriendlyUrl(url) {
    return url.length <= QR_SAFE_MAX_LENGTH;
  }

  async function compressPhotoFile(file, maxDimension = 210, quality = 0.58) {
    if (!file.type || !file.type.startsWith("image/")) {
      throw new Error("Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WebP).");
    }
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("Không thể đọc tệp hình ảnh."));
      reader.readAsDataURL(file);
    });
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("Hình ảnh không hợp lệ hoặc bị lỗi."));
      image.src = dataUrl;
    });
    const canvas = document.createElement("canvas");
    canvas.width = maxDimension;
    canvas.height = maxDimension;
    const ctx = canvas.getContext("2d");
    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    const side = Math.min(srcW, srcH);
    const sx = (srcW - side) * 0.5;
    const sy = (srcH - side) * 0.5;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, maxDimension, maxDimension);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, sx, sy, side, side, 0, 0, maxDimension, maxDimension);
    return canvas.toDataURL("image/jpeg", quality);
  }

  function getGalleryPhotos(photos) {
    if (Array.isArray(photos) && photos.length > 0) {
      return photos.map((src, idx) => ({ src, caption: `Ảnh kỷ niệm #${idx + 1}` }));
    }
    if (global.Christmas3D && global.Christmas3D.SEED_POLAROIDS) {
      return global.Christmas3D.SEED_POLAROIDS.map((meta, idx) => ({
        src: global.Christmas3D.generateSeedPhotoDataUrl(idx),
        caption: meta.caption
      }));
    }
    return [];
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initGiftApp(callbacks) {
    const cb = callbacks || {};
    let state = resolveCardFromLocation();
    let draftPhotos = [...state.card.photos];
    let generatedUrl = "";
    let generatedCard = null;
    let activePhotoIdx = null;
    let isPreviewingMusic = false;

    const creatorModal = document.getElementById("creator-modal");
    const giftModal = document.getElementById("gift-letter-modal");
    const lightboxModal = document.getElementById("photo-lightbox-modal");
    const snowmanNoteBtn = document.getElementById("btn-bubble-gift");
    const openCreatorBtn = document.getElementById("btn-open-creator");
    const creatorBtnLabel = document.getElementById("label-open-creator");

    // Creator form inputs
    const inpTitle = document.getElementById("card-title-input");
    const inpSender = document.getElementById("card-sender-input");
    const inpMsg = document.getElementById("card-message-input");
    const msgCounter = document.getElementById("card-msg-count");
    const inpSnowman = document.getElementById("card-snowman-input");
    const selMusic = document.getElementById("card-music-select");
    const btnPreviewMusic = document.getElementById("btn-preview-card-music");
    const btnUploadPhoto = document.getElementById("btn-upload-photo");
    const photoFileInput = document.getElementById("card-photo-file");
    const photoCountLabel = document.getElementById("card-photo-count");
    const photoPreviewGrid = document.getElementById("card-photo-grid");
    const creatorErrorEl = document.getElementById("creator-error-msg");
    const creatorForm = document.getElementById("creator-form");
    const resultPanel = document.getElementById("generated-link-panel");
    const generatedUrlInput = document.getElementById("generated-url-input");
    const btnCopyLink = document.getElementById("btn-copy-link");
    const btnOpenGenerated = document.getElementById("btn-open-generated");
    const qrImg = document.getElementById("generated-qr-img");
    const qrHint = document.getElementById("generated-qr-hint");

    // Gift letter modal elements
    const giftTitleEl = document.getElementById("gift-letter-title");
    const giftMsgEl = document.getElementById("gift-letter-message");
    const giftSenderWrap = document.getElementById("gift-letter-sender-wrap");
    const giftSenderEl = document.getElementById("gift-letter-sender");
    const giftGalleryEl = document.getElementById("gift-letter-gallery");

    // Lightbox elements
    const lbImg = document.getElementById("lightbox-img");
    const lbCaption = document.getElementById("lightbox-caption");
    const lbCounter = document.getElementById("lightbox-counter");

    function syncCardUI() {
      if (snowmanNoteBtn) {
        snowmanNoteBtn.textContent = state.card.snowmanNote || DEFAULT_SNOWMAN_NOTE;
      }
      if (creatorBtnLabel) {
        creatorBtnLabel.textContent = state.isCustomLink ? "Tạo link của bạn" : "Tạo link quà tặng";
      }
      if (typeof cb.onCardChanged === "function") {
        cb.onCardChanged(state.card, state.isCustomLink);
      }
    }

    function renderDraftPhotos() {
      photoCountLabel.textContent = `Ảnh kỷ niệm treo lên cây thông (${draftPhotos.length}/${MAX_PHOTOS})`;
      btnUploadPhoto.disabled = draftPhotos.length >= MAX_PHOTOS;
      if (draftPhotos.length === 0) {
        photoPreviewGrid.classList.add("hidden");
        photoPreviewGrid.innerHTML = "";
        return;
      }
      photoPreviewGrid.classList.remove("hidden");
      photoPreviewGrid.innerHTML = draftPhotos
        .map(
          (src, idx) => `
          <div class="relative overflow-hidden rounded-lg border border-white/40 bg-white/90 p-1">
            <img src="${src}" alt="Ảnh ${idx + 1}" class="aspect-square w-full rounded-xs object-cover" />
            <button type="button" data-rm-photo="${idx}" aria-label="Xóa ảnh ${idx + 1}" class="rm-photo-btn absolute right-1 top-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-black/75 text-[10px] font-bold text-white hover:bg-rose-600 cursor-pointer">✕</button>
          </div>
        `
        )
        .join("");

      photoPreviewGrid.querySelectorAll(".rm-photo-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.rmPhoto);
          draftPhotos = draftPhotos.filter((_, idx) => idx !== i);
          resultPanel.classList.add("hidden");
          renderDraftPhotos();
        });
      });
    }

    function openCreator() {
      inpTitle.value = state.card.title || DEFAULT_CARD.title;
      inpSender.value = state.card.sender || "";
      inpMsg.value = state.card.message || "";
      msgCounter.textContent = `${inpMsg.value.length}/${MAX_MESSAGE_LENGTH}`;
      inpSnowman.value = state.card.snowmanNote || DEFAULT_SNOWMAN_NOTE;
      selMusic.value = state.card.musicId || "jingle-bells";
      draftPhotos = [...(state.card.photos || [])];
      creatorErrorEl.classList.add("hidden");
      resultPanel.classList.add("hidden");
      generatedUrl = "";
      generatedCard = null;
      renderDraftPhotos();
      creatorModal.classList.remove("hidden");
    }

    function closeCreator() {
      creatorModal.classList.add("hidden");
      if (isPreviewingMusic && global.christmasAudio) {
        global.christmasAudio.stop();
        isPreviewingMusic = false;
        btnPreviewMusic.textContent = "🔊";
      }
    }

    function openGiftLetter(giftIdx) {
      if (global.christmasAudio) global.christmasAudio.playGiftChime();
      if (typeof cb.onOpenGift === "function") cb.onOpenGift(giftIdx);

      giftTitleEl.textContent = state.card.title || DEFAULT_CARD.title;
      giftMsgEl.textContent = state.card.message || DEFAULT_CARD.message;
      if (state.card.sender) {
        giftSenderWrap.classList.remove("hidden");
        giftSenderEl.textContent = state.card.sender;
      } else {
        giftSenderWrap.classList.add("hidden");
      }

      const gallery = getGalleryPhotos(state.card.photos);
      giftGalleryEl.innerHTML = gallery
        .map(
          (item, idx) => `
          <button type="button" data-lb-idx="${idx}" class="lb-thumb-btn group flex flex-col rounded-lg border border-white/35 bg-white/92 p-1 pb-1.5 shadow-xs transition-transform hover:-translate-y-0.5 cursor-pointer">
            <div class="aspect-square w-full overflow-hidden rounded-xs bg-slate-100">
              <img src="${item.src}" alt="${escapeHtml(item.caption)}" class="h-full w-full object-cover" />
            </div>
            <span class="mt-1 block w-full truncate text-center text-[10px] font-semibold text-slate-700">${escapeHtml(item.caption)}</span>
          </button>
        `
        )
        .join("");

      giftGalleryEl.querySelectorAll(".lb-thumb-btn").forEach((btn) => {
        btn.addEventListener("click", () => openLightbox(Number(btn.dataset.lbIdx)));
      });

      giftModal.classList.remove("hidden");
    }

    function closeGiftLetter() {
      giftModal.classList.add("hidden");
      if (typeof cb.onCloseGift === "function") cb.onCloseGift();
    }

    function renderLightbox() {
      const items = getGalleryPhotos(state.card.photos);
      if (items.length === 0 || activePhotoIdx === null) {
        lightboxModal.classList.add("hidden");
        return;
      }
      const safeIdx = ((activePhotoIdx % items.length) + items.length) % items.length;
      activePhotoIdx = safeIdx;
      const cur = items[safeIdx];
      lbImg.src = cur.src;
      lbImg.alt = cur.caption;
      lbCaption.textContent = cur.caption;
      lbCounter.textContent = `${safeIdx + 1} / ${items.length}`;
      lightboxModal.classList.remove("hidden");
    }

    function openLightbox(idx) {
      activePhotoIdx = idx;
      renderLightbox();
    }

    function closeLightbox() {
      activePhotoIdx = null;
      lightboxModal.classList.add("hidden");
    }

    // Wire Creator Events (only if creator modal exists in DOM)
    if (openCreatorBtn && creatorModal) openCreatorBtn.addEventListener("click", openCreator);
    if (creatorModal && creatorForm) {
      const btnCloseCreator = document.getElementById("btn-close-creator");
      if (btnCloseCreator) btnCloseCreator.addEventListener("click", closeCreator);
      creatorModal.addEventListener("click", (e) => {
        if (e.target === creatorModal) closeCreator();
      });

      if (inpMsg) {
        inpMsg.addEventListener("input", () => {
          if (msgCounter) msgCounter.textContent = `${inpMsg.value.length}/${MAX_MESSAGE_LENGTH}`;
        });
      }

      if (btnPreviewMusic) {
        btnPreviewMusic.addEventListener("click", () => {
          if (!global.christmasAudio) return;
          if (isPreviewingMusic) {
            global.christmasAudio.stop();
            isPreviewingMusic = false;
            btnPreviewMusic.textContent = "🔊";
          } else {
            global.christmasAudio.start(selMusic.value);
            isPreviewingMusic = true;
            btnPreviewMusic.textContent = "🔇";
          }
        });
      }

      if (selMusic) {
        selMusic.addEventListener("change", () => {
          if (isPreviewingMusic && global.christmasAudio) {
            global.christmasAudio.setTrack(selMusic.value);
          }
        });
      }

      if (btnUploadPhoto && photoFileInput) {
        btnUploadPhoto.addEventListener("click", () => photoFileInput.click());
        photoFileInput.addEventListener("change", async (e) => {
          const files = Array.from(e.target.files || []);
          if (files.length === 0) return;
          const remaining = MAX_PHOTOS - draftPhotos.length;
          if (remaining <= 0) return;
          btnUploadPhoto.disabled = true;
          btnUploadPhoto.textContent = "Đang nén ảnh...";
          creatorErrorEl.classList.add("hidden");
          try {
            for (const f of files.slice(0, remaining)) {
              const url = await compressPhotoFile(f, 210, 0.58);
              draftPhotos.push(url);
            }
            resultPanel.classList.add("hidden");
          } catch (err) {
            creatorErrorEl.textContent = err.message || "Không thể xử lý ảnh.";
            creatorErrorEl.classList.remove("hidden");
          } finally {
            btnUploadPhoto.textContent = "Upload ảnh";
            e.target.value = "";
            renderDraftPhotos();
          }
        });
      }

      creatorForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const title = inpTitle.value.trim();
        const message = inpMsg.value.trim();
        if (!title || !message) {
          creatorErrorEl.textContent = !title ? "Vui lòng nhập tiêu đề thiệp." : "Vui lòng nhập lời chúc trong hộp quà.";
          creatorErrorEl.classList.remove("hidden");
          return;
        }
        creatorErrorEl.classList.add("hidden");

        generatedCard = {
          title,
          message,
          sender: inpSender.value.trim(),
          snowmanNote: inpSnowman.value.trim() || DEFAULT_SNOWMAN_NOTE,
          musicId: sanitizeMusicId(selMusic.value),
          photos: [...draftPhotos]
        };

        generatedUrl = buildShareUrl(generatedCard);
        generatedUrlInput.value = generatedUrl;
        btnCopyLink.textContent = "Sao chép";
        resultPanel.classList.remove("hidden");

        const qrTarget = isQrFriendlyUrl(generatedUrl)
          ? generatedUrl
          : buildShareUrl({ ...generatedCard, photos: [] });

        qrHint.textContent = isQrFriendlyUrl(generatedUrl)
          ? "Quét mã QR hoặc gửi đường dẫn trên để người nhận mở đúng cây thông Giáng Sinh 3D này."
          : "Link đính kèm ảnh nên hãy sao chép đường dẫn để gửi tin nhắn. Mã QR là bản rút gọn lời chúc.";

        if (global.QRCode && typeof global.QRCode.toDataURL === "function") {
          try {
            const dataUrl = await global.QRCode.toDataURL(qrTarget, {
              width: 160,
              margin: 2,
              color: { dark: "#0b1936", light: "#ffffff" }
            });
            qrImg.src = dataUrl;
          } catch (_) {
            qrImg.src = "https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=" + encodeURIComponent(qrTarget);
          }
        } else {
          qrImg.src = "https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=" + encodeURIComponent(qrTarget);
        }

        resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });

      if (btnCopyLink) {
        btnCopyLink.addEventListener("click", async () => {
          if (!generatedUrl) return;
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              await navigator.clipboard.writeText(generatedUrl);
            } else {
              generatedUrlInput.select();
              document.execCommand("copy");
            }
            btnCopyLink.textContent = "Đã sao chép ✓";
            setTimeout(() => {
              btnCopyLink.textContent = "Sao chép";
            }, 2200);
          } catch (_) {}
        });
      }

      if (btnOpenGenerated) {
        btnOpenGenerated.addEventListener("click", () => {
          if (!generatedCard || !generatedUrl) return;
          const hashIdx = generatedUrl.indexOf("#");
          if (hashIdx >= 0) {
            window.history.replaceState(null, "", generatedUrl.slice(hashIdx));
          }
          state = { card: generatedCard, isCustomLink: true, hasError: false };
          closeCreator();
          syncCardUI();
          if (typeof cb.onEnter3DMode === "function") cb.onEnter3DMode();
        });
      }
    }

    // Gift letter & Lightbox events
    document.getElementById("btn-close-gift").addEventListener("click", closeGiftLetter);
    document.getElementById("btn-close-gift-bottom").addEventListener("click", closeGiftLetter);
    giftModal.addEventListener("click", (e) => {
      if (e.target === giftModal) closeGiftLetter();
    });

    document.getElementById("btn-close-lightbox").addEventListener("click", closeLightbox);
    document.getElementById("btn-lb-prev").addEventListener("click", () => {
      if (activePhotoIdx !== null) {
        activePhotoIdx--;
        renderLightbox();
      }
    });
    document.getElementById("btn-lb-next").addEventListener("click", () => {
      if (activePhotoIdx !== null) {
        activePhotoIdx++;
        renderLightbox();
      }
    });
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });

    window.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (lightboxModal && !lightboxModal.classList.contains("hidden")) closeLightbox();
      else if (giftModal && !giftModal.classList.contains("hidden")) closeGiftLetter();
      else if (creatorModal && !creatorModal.classList.contains("hidden")) closeCreator();
    });

    window.addEventListener("hashchange", () => {
      state = resolveCardFromLocation();
      syncCardUI();
    });

    syncCardUI();

    return {
      getCard: () => state.card,
      isCustomLink: () => state.isCustomLink,
      openCreator,
      openGiftLetter,
      openLightbox
    };
  }

  global.ChristmasGiftApp = { init: initGiftApp, DEFAULT_CARD };
})(window);
