/**
 * MACSTAY 아이맥 렌탈 UI 제어 스크립트
 * ------------------------------------------------------------------
 * 카탈로그 렌더링, 필터/토글, 상품 상세 및 대체 추천 모달,
 * 요금표·배송 안내·FAQ 렌더링을 담당합니다.
 */

(function () {
  "use strict";

  const availableProducts = PRODUCTS.filter((item) => item.available);

  const state = {
    filter: "all",
    onlyAvailable: false,
  };

  function formatKRW(amount) {
    return `${Number(amount).toLocaleString("ko-KR")}원`;
  }

  // 1일 환산 단가 계산 (100원 단위 반올림)
  function calcDailyRate(price, days) {
    return Math.round(price / days / 100) * 100;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  async function copyToClipboard(text, message) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(message);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      showToast(message);
    }
  }

  // 1. 공통 사이트 정보 바인딩
  function initSiteInfo() {
    const totalStock = availableProducts.reduce((sum, p) => sum + p.stock, 0);
    document.getElementById("header-brand").textContent = SITE_CONFIG.brandName;
    document.getElementById("footer-brand").textContent = SITE_CONFIG.brandName;
    document.getElementById("footer-tagline").textContent = SITE_CONFIG.brandTagline;
    document.getElementById("footer-pickup").textContent = `방문 수령 ${SITE_CONFIG.pickupDetail}`;
    document.getElementById("footer-hours").textContent = SITE_CONFIG.businessHours;
    document.getElementById("footer-vat").textContent = SITE_CONFIG.vatNotice;
    document.getElementById("table-footnote").textContent = SITE_CONFIG.minRentalNote;
    document.getElementById("intro-stock-summary").innerHTML =
      `오늘 출고 가능 <strong>${totalStock}대</strong>`;

    document.querySelectorAll(".js-phone-link").forEach((el) => {
      el.setAttribute("href", `tel:${SITE_CONFIG.phoneRaw}`);
    });
    document.querySelectorAll(".js-phone-text").forEach((el) => {
      el.textContent = SITE_CONFIG.phoneDisplay;
    });
    document.querySelectorAll(".js-email-link").forEach((el) => {
      el.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
    });
    document.querySelectorAll(".js-email-text").forEach((el) => {
      el.textContent = SITE_CONFIG.email;
    });
  }

  // 2. 카테고리 카운트 및 상품 그리드 렌더링
  function updateCounts() {
    document.getElementById("count-all").textContent = PRODUCTS.length;
    document.getElementById("count-available").textContent = availableProducts.length;
    document.getElementById("count-21").textContent = PRODUCTS.filter((p) => p.category === "21").length;
    document.getElementById("count-24").textContent = PRODUCTS.filter((p) => p.category === "24").length;
    document.getElementById("count-27").textContent = PRODUCTS.filter((p) => p.category === "27").length;
  }

  function renderCatalog() {
    const grid = document.getElementById("product-grid");
    const items = PRODUCTS.filter((item) => {
      if (state.onlyAvailable && !item.available) return false;
      if (state.filter === "all") return true;
      if (state.filter === "available") return item.available;
      return item.category === state.filter;
    });

    grid.innerHTML = items
      .map(
        (item) => `
        <article
          class="product-card ${item.available ? "" : "product-card--unavailable"}"
          data-open-product="${item.id}"
          role="button"
          tabindex="0"
          aria-label="${item.name} 상세 보기"
        >
          <div class="product-card__thumb">
            <span class="product-card__status ${
              item.available ? "product-card__status--available" : "product-card__status--unavailable"
            }">
              ${item.statusLabel}
            </span>
            <img src="${item.image}" alt="${item.name}" class="product-card__img" loading="lazy" />
          </div>
          <h3 class="product-card__name">${item.name}</h3>
          <p class="product-card__spec">${item.shortSpec}</p>
          <p class="product-card__price">
            ${formatKRW(calcDailyRate(item.prices["3d"], 3))}<span>/ 1일</span><span class="product-card__min-days">· 최소 3일</span>
          </p>
        </article>
      `
      )
      .join("");
  }

  function initFilterControls() {
    const tabs = document.querySelectorAll(".filter-tab");
    const toggle = document.getElementById("only-available-toggle");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
        state.filter = tab.dataset.filter;
        renderCatalog();
      });
    });

    toggle.addEventListener("change", (e) => {
      state.onlyAvailable = e.target.checked;
      renderCatalog();
    });
  }

  // 3. 요금표 · 배송 안내 · FAQ 렌더링
  function renderGuideAndFaq() {
    const tableProducts = PRODUCTS.filter((p) => p.showInPriceTable);
    document.getElementById("pricing-table-body").innerHTML = tableProducts
      .map(
        (p) => `
        <tr class="price-row ${p.available ? "" : "price-row--unavailable"}" data-open-product="${p.id}">
          <td>
            <strong>${p.name}</strong>
            <span class="table-status ${p.available ? "table-status--available" : ""}">${p.statusLabel}</span>
            <span class="table-model-sub">${p.shortSpec}</span>
          </td>
          ${RENTAL_PLANS.map(
            (plan) => `
            <td>
              <strong>${formatKRW(calcDailyRate(p.prices[plan.id], plan.days))}/일</strong>
              <span class="table-daily-sub">총 ${formatKRW(p.prices[plan.id])}</span>
            </td>
          `
          ).join("")}
        </tr>
      `
      )
      .join("");

    document.getElementById("delivery-info-list").innerHTML = SITE_CONFIG.deliveryNotes
      .map(
        (row) => `
        <div class="info-row">
          <div class="info-row__top">
            <dt>${row.title}</dt>
            <span class="info-row__meta">${row.meta}</span>
          </div>
          <dd>${row.detail}</dd>
        </div>
      `
      )
      .join("");

    const faqList = document.getElementById("faq-list");
    faqList.innerHTML = FAQ_ITEMS.map(
      (faq, idx) => `
        <div class="faq-item ${idx === 0 ? "is-open" : ""}">
          <button type="button" class="faq-btn" aria-expanded="${idx === 0 ? "true" : "false"}">
            <span>${faq.question}</span>
            <span class="faq-sign" aria-hidden="true">+</span>
          </button>
          <div class="faq-answer" ${idx === 0 ? "" : "hidden"}>
            ${faq.answer}
          </div>
        </div>
      `
    ).join("");

    faqList.addEventListener("click", (e) => {
      const btn = e.target.closest(".faq-btn");
      if (!btn) return;
      const item = btn.closest(".faq-item");
      const answer = item.querySelector(".faq-answer");
      const open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      answer.hidden = !open;
    });
  }

  // 4. 상품 상세 및 대여중 대체 추천 모달
  const modal = document.getElementById("product-modal");
  const modalBody = document.getElementById("modal-body");

  function openModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    if (product.available) {
      renderAvailableModal(product);
    } else {
      renderUnavailableModal(product);
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function renderAvailableModal(product) {
    let selectedPlan = "3d";
    let quantity = 1;
    let delivery = SITE_CONFIG.deliverySelectOptions[0];

    const specHtml = Object.entries(product.specs)
      .map(([k, v]) => `<div class="spec-row"><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");

    const planButtonsHtml = RENTAL_PLANS.map(
      (pl, idx) => `
        <button type="button" class="seg-btn ${idx === 0 ? "is-active" : ""}" data-plan="${pl.id}">
          ${pl.shortLabel}
        </button>
      `
    ).join("");

    const deliveryOptionsHtml = SITE_CONFIG.deliverySelectOptions
      .map((opt) => `<option value="${opt}">${opt}</option>`)
      .join("");

    modalBody.innerHTML = `
      <div class="modal-grid">
        <div class="modal-media">
          <img src="${product.image}" alt="${product.name}" />
        </div>
        <div>
          <span class="modal-status modal-status--available">${product.statusLabel}</span>
          <h3 class="modal-title" id="modal-title">${product.name}</h3>

          <dl class="spec-list">${specHtml}</dl>

          <div class="option-block">
            <span class="option-label">대여 기간 (최소 3일)</span>
            <div class="seg-group" id="modal-plan-group">${planButtonsHtml}</div>
          </div>

          <div class="option-inline">
            <span class="option-label" style="margin:0;">수량 (최대 ${product.stock}대)</span>
            <div class="stepper">
              <button type="button" id="modal-qty-dec" aria-label="수량 감소">−</button>
              <span id="modal-qty-val">1</span>
              <button type="button" id="modal-qty-inc" aria-label="수량 증가">+</button>
            </div>
          </div>

          <div class="option-block">
            <label class="option-label" for="modal-delivery">수령 방식</label>
            <select id="modal-delivery" class="select-input">${deliveryOptionsHtml}</select>
          </div>

          <div class="total-bar">
            <span>예상 대여료</span>
            <div>
              <strong id="modal-total">${formatKRW(product.prices["3d"])}</strong>
              <span class="modal-daily-sub" id="modal-daily-rate">1대 1일 약 ${formatKRW(calcDailyRate(product.prices["3d"], 3))}</span>
            </div>
          </div>

          <div class="total-bar">
            <span>반환형 보증금</span>
            <div><strong id="modal-deposit">${formatKRW(SITE_CONFIG.depositPerUnit)}</strong><span class="modal-daily-sub">정상 반납·검수 후 24시간 이내 반환</span></div>
          </div>
          <div class="total-bar">
            <span>예상 최초 결제금액</span>
            <div><strong id="modal-payment">${formatKRW(product.prices["3d"] + SITE_CONFIG.depositPerUnit)}</strong><span class="modal-daily-sub">배송비 및 해당 세금 별도</span></div>
          </div>
          <p class="modal-note">${product.note}</p>
          <p class="modal-note">신분증을 통한 본인 확인 및 대여계약서 작성 필수. 신분증 사본·주민등록번호는 수집하지 않습니다. <a href="contract.html" target="_blank" rel="noopener">대여계약서 양식 보기</a></p>

          <div class="modal-actions">
            <a href="tel:${SITE_CONFIG.phoneRaw}" class="btn btn--solid">
              전화 문의 ${SITE_CONFIG.phoneDisplay}
            </a>
            <a href="sms:${SITE_CONFIG.phoneRaw}" class="btn btn--line" id="modal-sms-btn">
              선택 옵션으로 문자 문의
            </a>
          </div>

          <div class="modal-sub-links">
            <a href="mailto:${SITE_CONFIG.email}" id="modal-email-btn">이메일 문의 (${SITE_CONFIG.email})</a>
            <button type="button" id="modal-copy-phone">번호 복사</button>
          </div>
        </div>
      </div>
    `;

    const planGroup = document.getElementById("modal-plan-group");
    const qtyVal = document.getElementById("modal-qty-val");
    const deliverySelect = document.getElementById("modal-delivery");
    const totalEl = document.getElementById("modal-total");
    const dailyRateEl = document.getElementById("modal-daily-rate");
    const smsBtn = document.getElementById("modal-sms-btn");
    const emailBtn = document.getElementById("modal-email-btn");

    function updateModalQuote() {
      const planObj = RENTAL_PLANS.find((p) => p.id === selectedPlan);
      const total = product.prices[selectedPlan] * quantity;
      const dailyRate = calcDailyRate(product.prices[selectedPlan], planObj.days);
      qtyVal.textContent = quantity;
      totalEl.textContent = formatKRW(total);
      const deposit = SITE_CONFIG.depositPerUnit * quantity;
      document.getElementById("modal-deposit").textContent = formatKRW(deposit);
      document.getElementById("modal-payment").textContent = formatKRW(total + deposit);
      dailyRateEl.textContent = `1대 1일 약 ${formatKRW(dailyRate)}`;

      const message = `[${SITE_CONFIG.brandName} 대여 문의]\n모델: ${product.name}\n기간: ${planObj.label}\n수량: ${quantity}대\n수령: ${delivery}\n대여료: ${formatKRW(total)}\n반환형 보증금: ${formatKRW(deposit)}\n예상 최초 결제금액: ${formatKRW(total + deposit)} (배송비 및 해당 세금 별도)\n희망 일정: `;
      const encoded = encodeURIComponent(message);
      smsBtn.setAttribute("href", `sms:${SITE_CONFIG.phoneRaw}?body=${encoded}`);
      emailBtn.setAttribute(
        "href",
        `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(`[${SITE_CONFIG.brandName}] ${product.name} 대여 문의`)}&body=${encoded}`
      );
    }

    planGroup.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-plan]");
      if (!btn) return;
      planGroup.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      selectedPlan = btn.dataset.plan;
      updateModalQuote();
    });

    document.getElementById("modal-qty-dec").addEventListener("click", () => {
      quantity = Math.max(1, quantity - 1);
      updateModalQuote();
    });

    document.getElementById("modal-qty-inc").addEventListener("click", () => {
      quantity = Math.min(product.stock, quantity + 1);
      updateModalQuote();
    });

    deliverySelect.addEventListener("change", (e) => {
      delivery = e.target.value;
      updateModalQuote();
    });

    document.getElementById("modal-copy-phone").addEventListener("click", () => {
      copyToClipboard(SITE_CONFIG.phoneDisplay, `전화번호(${SITE_CONFIG.phoneDisplay})가 복사되었습니다.`);
    });

    updateModalQuote();
  }

  function renderUnavailableModal(product) {
    const specHtml = Object.entries(product.specs)
      .map(([k, v]) => `<div class="spec-row"><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");

    const altRowsHtml = availableProducts
      .map(
        (alt) => `
        <button type="button" class="alt-row" data-open-product="${alt.id}">
          <div>
            <strong>${alt.name}</strong>
            <small>${alt.shortSpec}</small>
          </div>
          <div class="alt-row__right">
            <span class="alt-row__price">${formatKRW(calcDailyRate(alt.prices["3d"], 3))} / 1일</span>
            <span class="alt-row__stock">${alt.statusLabel} · 최소 3일</span>
          </div>
        </button>
      `
      )
      .join("");

    modalBody.innerHTML = `
      <div class="modal-grid">
        <div class="modal-media">
          <img src="${product.image}" alt="${product.name}" style="opacity:0.75;" />
        </div>
        <div>
          <span class="modal-status modal-status--unavailable">${product.statusLabel}</span>
          <h3 class="modal-title" id="modal-title">${product.name}</h3>

          <dl class="spec-list">${specHtml}</dl>

          <p class="modal-note">
            현재 대여중인 모델입니다. 바로 출고가 필요하시면 아래 현재 대여 가능한 모델을 선택하시거나 전화로 문의해 주세요.
          </p>

          <a href="tel:${SITE_CONFIG.phoneRaw}" class="btn btn--line">
            일정·재고 전화 문의 ${SITE_CONFIG.phoneDisplay}
          </a>

          <div class="alt-box">
            <h4 class="alt-box__title">지금 바로 대여 가능한 모델</h4>
            <div class="alt-list">${altRowsHtml}</div>
          </div>
        </div>
      </div>
    `;
  }

  function initModalEvents() {
    document.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-product]");
      if (openBtn) {
        openModal(openBtn.dataset.openProduct);
        return;
      }
      if (e.target.closest("[data-close-modal]")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) {
        closeModal();
      }
      if (e.key === "Enter" && e.target.matches("[data-open-product]")) {
        openModal(e.target.dataset.openProduct);
      }
    });
  }

  // 초기화
  document.addEventListener("DOMContentLoaded", () => {
    initSiteInfo();
    updateCounts();
    renderCatalog();
    initFilterControls();
    renderGuideAndFaq();
    initModalEvents();
  });
})();
