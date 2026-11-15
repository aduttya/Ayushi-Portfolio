"use client";

// Port of the original main.js. Pages are server-rendered static markup, so the
// interactive bits (menu, tabs, accordions, modals, size boxes, scroll reveal)
// use event delegation on the document. That keeps them working after
// client-side navigation without each page needing its own client component.

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function closeAllOverlays() {
  document.querySelectorAll(".product-modal.is-open").forEach((m) => m.classList.remove("is-open"));
  document.querySelector(".nav__toggle")?.setAttribute("aria-expanded", "false");
  document.querySelector(".nav__links")?.classList.remove("is-open");
  document.getElementById("nav")?.classList.remove("nav--menu-open");
  document.body.style.overflow = "";
}

function openModal(id: string | undefined) {
  const modal = id ? document.getElementById(id) : null;
  if (!modal) return;
  modal.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function closeModal(modal: Element) {
  modal.classList.remove("is-open");
  document.body.style.overflow = "";
}

export default function SiteScripts() {
  const pathname = usePathname();

  // Global listeners: registered once.
  useEffect(() => {
    const nav = document.getElementById("nav");
    const onScroll = () => nav?.classList.toggle("nav--scrolled", window.scrollY > 40);
    onScroll();

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;

      // Mobile nav toggle
      const toggle = target.closest(".nav__toggle");
      if (toggle) {
        const links = document.querySelector(".nav__links");
        const open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        links?.classList.toggle("is-open", !open);
        nav?.classList.toggle("nav--menu-open", !open);
        document.body.style.overflow = open ? "" : "hidden";
        return;
      }
      if (target.closest(".nav__links a")) {
        closeAllOverlays();
        return;
      }

      // FAQ accordion (one open at a time)
      const faqQ = target.closest(".faq-question");
      if (faqQ) {
        const item = faqQ.closest(".faq-item");
        const wasOpen = item?.classList.contains("open");
        document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
        if (item && !wasOpen) item.classList.add("open");
        return;
      }

      // Product accordion (multiple open allowed)
      const accQ = target.closest(".prod-acc-q");
      if (accQ) {
        accQ.closest(".prod-acc-item")?.classList.toggle("open");
        return;
      }

      // Size boxes
      const sizeBox = target.closest(".product-sizes__grid .size-box");
      if (sizeBox) {
        sizeBox.parentElement?.querySelectorAll(".size-box").forEach((b) => b.classList.remove("active"));
        sizeBox.classList.add("active");
        return;
      }

      // Featured collection tabs
      const tab = target.closest<HTMLElement>(".fc-tab");
      if (tab) {
        const parent = tab.closest(".feat-collections");
        if (!parent) return;
        parent.querySelectorAll(".fc-tab").forEach((t) => t.classList.remove("is-active"));
        parent.querySelectorAll(".fc-panel").forEach((p) => p.classList.remove("is-active"));
        tab.classList.add("is-active");
        parent.querySelector(`#fc-${tab.dataset.tab}`)?.classList.add("is-active");
        return;
      }

      // Open modals from collection or product cards
      const opener = target.closest<HTMLElement>(".coll-card[data-modal], .shop-card-item");
      if (opener) {
        openModal(opener.dataset.modal);
        return;
      }

      // Close modal via button or backdrop click
      const closeBtn = target.closest(".product-modal__close");
      if (closeBtn) {
        const modal = closeBtn.closest(".product-modal");
        if (modal) closeModal(modal);
        return;
      }
      if (target.classList.contains("product-modal")) closeModal(target);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") document.querySelectorAll(".product-modal.is-open").forEach(closeModal);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Per-page: reset overlays left open by the previous page, then start scroll reveal.
  useEffect(() => {
    closeAllOverlays();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
