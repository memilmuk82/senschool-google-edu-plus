(function () {
  "use strict";

  var data = window.TRAINING_DATA;
  if (!data) {
    return;
  }

  var STORAGE_PREFIX = "sen-training-v1.";
  var state = {
    route: readStorage("route", "A"),
    mode: readStorage("mode", "presentation"),
    progress: readJsonStorage("progress", {})
  };
  var currentSectionIndex = 0;
  var toastTimer = null;

  function readStorage(key, fallback) {
    try {
      return window.localStorage.getItem(STORAGE_PREFIX + key) || fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(STORAGE_PREFIX + key, value);
    } catch (error) {
      // file:// 또는 저장소 차단 환경에서도 현재 화면 동작은 유지합니다.
    }
  }

  function readJsonStorage(key, fallback) {
    try {
      var raw = window.localStorage.getItem(STORAGE_PREFIX + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function renderAccessGuide() {
    var container = document.getElementById("access-guide-content");
    var padlet = data.accessGuide.padlet;
    var attendance = data.accessGuide.attendance;

    container.innerHTML =
      '<article class="access-card access-card--padlet">' +
        '<div class="access-card__header"><div class="browser-icon" aria-hidden="true"><span></span></div><div><h2>' + escapeHtml(padlet.title) + '</h2><p>Chrome 브라우저에서 아래 순서로 접속하세요.</p></div></div>' +
        '<div class="padlet-grid"><div class="access-steps"><ol>' +
          padlet.steps.map(function (step, index) { return '<li><span>' + (index + 1) + '</span>' + escapeHtml(step) + '</li>'; }).join("") +
          '</ol><div class="short-address"><span>입력할 주소</span><code id="padlet-short-url" tabindex="0">' + escapeHtml(padlet.shortUrl) + '</code></div>' +
          '<div class="access-actions"><button type="button" class="secondary-button" data-copy-text="' + escapeHtml(padlet.shortUrl) + '">주소 복사</button>' +
          '<a class="primary-button" href="' + escapeHtml(padlet.targetUrl) + '" target="_blank" rel="noopener noreferrer">패들렛 열기<span class="external-mark" aria-hidden="true">↗</span></a></div></div>' +
          '<div class="qr-block"><img src="' + escapeHtml(padlet.qrSrc) + '" alt="패들렛 접속 QR 코드" width="256" height="256"><a href="' + escapeHtml(padlet.targetUrl) + '" target="_blank" rel="noopener noreferrer">QR을 사용할 수 없으면 패들렛 링크 열기 <span aria-hidden="true">↗</span></a></div></div>' +
        '<a class="next-page-link" href="#cover"><span>다음</span>연수 표지 보기<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg></a>' +
      '</article>' +
      '<article class="access-card access-card--attendance">' +
        '<div class="access-card__header"><div class="id-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M7 7.5h10M7 12h10M7 16.5h6M8 3h8l4 4v14H4V3h4Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div><h2>' + escapeHtml(attendance.title) + '</h2><p>' + escapeHtml(attendance.description) + '</p></div></div>' +
        '<div class="qr-block qr-block--large"><img src="' + escapeHtml(attendance.qrSrc) + '" alt="SEN 계정 및 교육연수원 ID 정보 입력 QR 코드" width="288" height="288">' +
          '<a href="' + escapeHtml(attendance.targetUrl) + '" target="_blank" rel="noopener noreferrer">QR을 사용할 수 없으면 정보 입력 링크 열기 <span aria-hidden="true">↗</span></a></div>' +
        '<a class="primary-button primary-button--wide" href="' + escapeHtml(attendance.targetUrl) + '" target="_blank" rel="noopener noreferrer">정보 입력 폼 열기<span class="external-mark" aria-hidden="true">↗</span></a>' +
      '</article>';
  }

  function renderInstructor() {
    var instructor = data.instructor;
    var section = document.getElementById("instructor");
    var container = document.getElementById("instructor-content");
    var navLinks = document.querySelectorAll('a[href="#instructor"]');

    if (!instructor.visible) {
      section.hidden = true;
      navLinks.forEach(function (link) { link.hidden = true; });
      return;
    }

    var contactHtml = "";
    if (instructor.contactVisible !== false) {
      contactHtml =
        '<div class="contact-band">' +
          '<div class="contact-item"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M7 3H4.5A1.5 1.5 0 0 0 3 4.5C3 13.6 10.4 21 19.5 21a1.5 1.5 0 0 0 1.5-1.5V17l-4-1.5-1.8 2.2a13.1 13.1 0 0 1-8.9-8.9L8.5 7 7 3Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg><div><span>전화</span><a href="' + escapeHtml(instructor.phoneHref) + '">' + escapeHtml(instructor.phone) + '</a></div><button type="button" class="copy-button" data-copy-text="' + escapeHtml(instructor.phone) + '">전화번호 복사</button></div>' +
          '<div class="contact-item"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg><div><span>이메일</span><a href="' + escapeHtml(instructor.emailHref) + '">' + escapeHtml(instructor.email) + '</a></div><button type="button" class="copy-button" data-copy-text="' + escapeHtml(instructor.email) + '">이메일 복사</button></div>' +
        '</div>';
    }

    container.innerHTML =
      '<div class="instructor-layout">' +
        '<div class="instructor-identity"><h2 id="instructor-title">강사 소개</h2><span class="identity-rule" aria-hidden="true"></span><p>' + escapeHtml(instructor.organization) + ' ' + escapeHtml(instructor.role) + '</p><strong>' + escapeHtml(instructor.name) + '</strong></div>' +
        '<ol class="career-timeline">' + instructor.careers.map(function (career, index) {
          return '<li><span aria-hidden="true">' + String(index + 1).padStart(2, "0") + '</span><p>' + escapeHtml(career) + '</p></li>';
        }).join("") + '</ol>' +
      '</div>' + contactHtml +
      '<nav class="page-turn" aria-label="강사 소개 페이지 이동"><a href="#cover"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2"/></svg><span><small>이전</small>연수 표지</span></a><a href="#goals"><span><small>다음</small>연수 목표</span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg></a></nav>';
  }

  function renderGoals() {
    var list = document.getElementById("goals-list");
    list.innerHTML = data.goals.map(function (goal, index) {
      return '<article><span>' + (index + 1) + '</span><div><h3>' + escapeHtml(goal.title) + '</h3><p>' + escapeHtml(goal.description) + '</p></div></article>';
    }).join("");
  }

  function featureBadge(feature) {
    var session = {
      practice: ["status-badge--practice", "✓ 직접 실습"],
      demo: ["status-badge--demo", "▶ 강사 시연"],
      intro: ["status-badge--intro", "ⓘ 기능 소개"],
      conditional: ["status-badge--check", "? 조건부 실습"],
      optional: ["status-badge--optional", "＋ 선택 활동"]
    }[feature.sessionType] || ["status-badge--intro", "ⓘ 기능 소개"];
    return '<span class="status-badge ' + session[0] + '">' + session[1] + '</span>';
  }

  function languageBadge(status) {
    var badges = {
      supported: ["status-badge--supported", "✓ 한국어 지원"],
      precheck: ["status-badge--check", "? 메뉴 사전 확인"],
      partial: ["status-badge--partial", "◐ 일부 한국어 지원"],
      "account-check": ["status-badge--check", "? 계정 확인 필요"]
    };
    var badge = badges[status];
    return badge ? '<span class="status-badge ' + badge[0] + '">' + badge[1] + '</span>' : "";
  }

  function renderFeatures() {
    var container = document.getElementById("feature-groups");
    container.innerHTML = data.featureGroups.map(function (group) {
      var features = data.features.filter(function (feature) { return feature.group === group.id; });
      return '<section class="feature-group" aria-labelledby="feature-group-' + escapeHtml(group.id) + '"><header><h3 id="feature-group-' + escapeHtml(group.id) + '">' + escapeHtml(group.name) + '</h3><p>' + escapeHtml(group.description) + '</p></header><div class="feature-list">' + features.map(function (feature) {
        return '<article data-feature-id="' + escapeHtml(feature.id) + '"><div class="feature-list__badges">' + featureBadge(feature) + languageBadge(feature.status) + '</div><h4>' + escapeHtml(feature.name) + '</h4><p>' + escapeHtml(feature.description) + '</p><ul>' + feature.cautions.map(function (item) { return '<li>' + escapeHtml(item) + '</li>'; }).join("") + '</ul></article>';
      }).join("") + '</div></section>';
    }).join("");

    document.getElementById("excluded-features").innerHTML = data.excludedFeatures.map(function (feature) {
      return '<article><span class="status-badge status-badge--excluded">× 현재 연수 제외</span><h3>' + escapeHtml(feature.name) + '</h3><p>' + escapeHtml(feature.reason) + '</p></article>';
    }).join("");
  }

  function populatePrompts() {
    var promptMap = {
      "classroom-plan-prompt": data.prompts.classroomPlan,
      "forms-prompt": data.prompts.formsExitTicket,
      "sen-agent-instruction": data.prompts.senAgentInstruction,
      "sen-agent-test": data.prompts.senAgentTest,
      "sen-agent-revision": data.prompts.senAgentRevision,
      "schedule-prompt": data.prompts.schedule
    };
    Object.keys(promptMap).forEach(function (id) {
      var element = document.getElementById(id);
      if (element) {
        element.textContent = promptMap[id];
      }
    });
  }

  function setBadge(element, className, text) {
    if (!element) return;
    ["status-badge--practice", "status-badge--optional", "status-badge--check", "status-badge--skip"].forEach(function (name) {
      element.classList.remove(name);
    });
    element.classList.add(className);
    element.textContent = text;
  }

  function setRoute(route, options) {
    var opts = options || {};
    state.route = data.routes[route] ? route : "A";
    writeStorage("route", state.route);

    document.querySelectorAll("[data-route]").forEach(function (button) {
      var active = button.getAttribute("data-route") === state.route;
      button.setAttribute("aria-checked", active ? "true" : "false");
      button.classList.toggle("is-active", active);
    });
    document.querySelectorAll("[data-route-visible]").forEach(function (element) {
      element.hidden = element.getAttribute("data-route-visible") !== state.route;
    });

    var routeData = data.routes[state.route];
    document.getElementById("route-recommendation").textContent = routeData.recommendation;
    document.getElementById("timeline-route-label").textContent = routeData.name + " · " + routeData.label;
    setBadge(document.getElementById("forms-route-badge"), state.route === "A" ? "status-badge--practice" : "status-badge--skip", state.route === "A" ? "✓ 오늘 직접 실습" : "↪ 안 되면 건너뛰기");
    setBadge(document.getElementById("sen-agent-route-badge"), state.route === "B" ? "status-badge--practice" : "status-badge--optional", state.route === "B" ? "✓ 경로 B 직접 실습" : "＋ 경로 A 선택 활동");

    document.querySelectorAll('[data-route-practice="B"]').forEach(function (badge) {
      setBadge(badge, state.route === "B" ? "status-badge--practice" : "status-badge--optional", state.route === "B" ? "✓ 경로 B 직접 실습" : "＋ 경로 A 선택 활동");
    });

    renderTimeline();
    if (opts.scrollToSen) {
      document.getElementById("sen-agent-practice").scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    }
  }

  function renderTimeline() {
    var timeline = data.routes[state.route].timeline;
    var firstIncomplete = timeline.findIndex(function (item) { return !state.progress[item.id]; });
    if (firstIncomplete === -1) firstIncomplete = timeline.length - 1;

    document.getElementById("timeline-list").innerHTML = timeline.map(function (item, index) {
      var done = Boolean(state.progress[item.id]);
      var current = index === firstIncomplete && !done;
      return '<li class="timeline-item' + (done ? " is-complete" : "") + (current ? " is-current" : "") + '"><label><input type="checkbox" data-progress-id="' + escapeHtml(item.id) + '"' + (done ? " checked" : "") + '><span class="timeline-item__marker" aria-hidden="true">' + (done ? "✓" : index + 1) + '</span><span class="timeline-item__time">' + escapeHtml(item.time) + '</span><span class="timeline-item__content"><strong>' + escapeHtml(item.title) + '</strong><small>' + escapeHtml(item.details) + '</small></span>' + (current ? '<span class="current-label">현재 진행</span>' : "") + '</label></li>';
    }).join("");
  }

  function bindProgress() {
    document.addEventListener("change", function (event) {
      var checkbox = event.target.closest("[data-progress-id]");
      if (!checkbox) return;
      state.progress[checkbox.getAttribute("data-progress-id")] = checkbox.checked;
      writeStorage("progress", JSON.stringify(state.progress));
      if (checkbox.closest("#timeline-list")) {
        renderTimeline();
      }
    });

    document.querySelectorAll("[data-progress-id]").forEach(function (checkbox) {
      checkbox.checked = Boolean(state.progress[checkbox.getAttribute("data-progress-id")]);
    });
  }

  function copyText(text, successMessage) {
    var value = String(text || "").trim();
    if (!value) return;

    var fallbackCopy = function () {
      var textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      var copied = false;
      try { copied = document.execCommand("copy"); } catch (error) { copied = false; }
      textarea.remove();
      showToast(copied ? successMessage : "복사하지 못했습니다. 텍스트를 직접 선택해 주세요.");
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(function () { showToast(successMessage); }).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function showToast(message) {
    var toast = document.getElementById("copy-toast");
    window.clearTimeout(toastTimer);
    toast.textContent = message || "복사했습니다.";
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function bindCopyButtons() {
    document.addEventListener("click", function (event) {
      var button = event.target.closest("[data-copy-source], [data-copy-text]");
      if (!button) return;
      var sourceId = button.getAttribute("data-copy-source");
      var source = sourceId ? document.getElementById(sourceId) : null;
      var text = source ? source.textContent : button.getAttribute("data-copy-text");
      copyText(text, "클립보드에 복사했습니다.");
    });
  }

  function initSimulators() {
    document.querySelectorAll("[data-simulator]").forEach(function (simulator) {
      var steps = Array.prototype.slice.call(simulator.querySelectorAll("[data-step]"));
      var index = 0;
      var previous = simulator.querySelector("[data-sim-prev]");
      var next = simulator.querySelector("[data-sim-next]");
      var reset = simulator.querySelector("[data-sim-reset]");
      var label = simulator.querySelector("[data-step-label]");
      var titleLive = simulator.querySelector("[data-step-title-live]");

      function showStep(nextIndex) {
        index = Math.max(0, Math.min(steps.length - 1, nextIndex));
        steps.forEach(function (step, stepIndex) { step.hidden = stepIndex !== index; });
        label.textContent = (index + 1) + " / " + steps.length;
        titleLive.textContent = steps[index].getAttribute("data-step-title") || "현재 단계";
        previous.disabled = index === 0;
        next.disabled = index === steps.length - 1;
      }

      previous.addEventListener("click", function () { showStep(index - 1); });
      next.addEventListener("click", function () { showStep(index + 1); });
      reset.addEventListener("click", function () { showStep(0); simulator.focus(); });
      simulator.addEventListener("keydown", function (event) {
        var tag = event.target.tagName;
        if (["INPUT", "TEXTAREA", "SELECT"].indexOf(tag) !== -1) return;
        if (event.key === "ArrowRight") { event.preventDefault(); showStep(index + 1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); showStep(index - 1); }
        if (event.key === "Home") { event.preventDefault(); showStep(0); }
      });
      showStep(0);
    });
  }

  function bindAccordions() {
    document.querySelectorAll("details").forEach(function (details) {
      var summary = details.querySelector(":scope > summary");
      if (!summary) return;
      summary.setAttribute("aria-expanded", details.open ? "true" : "false");
      details.addEventListener("toggle", function () {
        summary.setAttribute("aria-expanded", details.open ? "true" : "false");
      });
    });
  }

  function bindMobileMenu() {
    var button = document.querySelector(".menu-button");
    var menu = document.getElementById("mobile-menu");
    function closeMenu() {
      button.setAttribute("aria-expanded", "false");
      button.querySelector(".sr-only").textContent = "전체 목차 열기";
      menu.hidden = true;
    }
    button.addEventListener("click", function () {
      var willOpen = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", willOpen ? "true" : "false");
      button.querySelector(".sr-only").textContent = willOpen ? "전체 목차 닫기" : "전체 목차 열기";
      menu.hidden = !willOpen;
      if (willOpen) menu.querySelector("a").focus();
    });
    menu.addEventListener("click", function (event) { if (event.target.closest("a")) closeMenu(); });
    document.addEventListener("keydown", function (event) { if (event.key === "Escape" && !menu.hidden) { closeMenu(); button.focus(); } });
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function replaceReconstructionsWithCaptures() {
    var captures = [
      "스크린샷 2026-07-16 035735.png",
      "스크린샷 2026-07-16 035742.png",
      "스크린샷 2026-07-16 035752.png",
      "스크린샷 2026-07-16 041102.png",
      "스크린샷 2026-07-16 041217.png",
      "스크린샷 2026-07-16 041619.png",
      "스크린샷 2026-07-16 041733.png",
      "스크린샷 2026-07-16 041821.png",
      "스크린샷 2026-07-16 041833.png",
      "스크린샷 2026-07-16 041807.png",
      "스크린샷 2026-07-16 041020.png",
      "스크린샷 2026-07-16 041626.png",
      "스크린샷 2026-07-15 134633.png",
      "스크린샷 2026-07-15 134657.png",
      "스크린샷 2026-07-16 042512.png",
      "스크린샷 2026-07-16 042525.png"
    ];
    document.querySelectorAll(".mock-window").forEach(function (mock, index) {
      var image = document.createElement("img");
      image.className = "actual-capture";
      image.src = "./assets/images/screenshots/" + captures[index];
      image.alt = mock.closest("[data-step]") ? mock.closest("[data-step]").getAttribute("data-step-title") + " 실제 화면 캡처" : "실제 서비스 화면 캡처";
      image.loading = index < 4 ? "eager" : "lazy";
      image.decoding = "async";
      mock.replaceWith(image);
    });
    document.querySelectorAll(".reconstruction-note").forEach(function (note) {
      note.textContent = "사용자 제공 실제 화면 캡처입니다. 계정과 서비스 업데이트에 따라 화면은 달라질 수 있습니다.";
    });
  }

  function createSlideControls() {
    var controls = document.createElement("nav");
    controls.className = "slide-controls";
    controls.setAttribute("aria-label", "슬라이드 이동");
    controls.innerHTML = '<button type="button" data-slide-prev aria-label="이전 슬라이드"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2"/></svg></button><span id="slide-counter" aria-live="polite">1 / 1</span><button type="button" data-slide-next aria-label="다음 슬라이드"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>';
    document.body.appendChild(controls);
    controls.querySelector("[data-slide-prev]").addEventListener("click", function () { moveSection(-1); });
    controls.querySelector("[data-slide-next]").addEventListener("click", function () { moveSection(1); });
  }

  function setMode(mode) {
    state.mode = mode === "presentation" ? "presentation" : "practice";
    writeStorage("mode", state.mode);
    document.body.classList.toggle("presentation-mode", state.mode === "presentation");
    document.querySelectorAll("[data-mode]").forEach(function (button) {
      var active = button.getAttribute("data-mode") === state.mode;
      button.setAttribute("aria-pressed", active ? "true" : "false");
      button.classList.toggle("is-active", active);
    });
    document.getElementById("next-section-button").hidden = state.mode !== "presentation";
  }

  function visibleTrackedSections() {
    return Array.prototype.slice.call(document.querySelectorAll(".tracked-section:not([hidden])"));
  }

  function moveSection(direction) {
    var sections = visibleTrackedSections();
    var nextIndex = Math.max(0, Math.min(sections.length - 1, currentSectionIndex + direction));
    currentSectionIndex = nextIndex;
    updateSlideCounter();
    sections[nextIndex].scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    window.setTimeout(function () {
      var heading = sections[nextIndex].querySelector("h1, h2");
      if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus({ preventScroll: true }); }
    }, prefersReducedMotion() ? 0 : 350);
  }

  function updateSlideCounter() {
    var counter = document.getElementById("slide-counter");
    var sections = visibleTrackedSections();
    if (counter) counter.textContent = (currentSectionIndex + 1) + " / " + sections.length;
  }

  function bindPresentationMode() {
    document.querySelectorAll("[data-mode]").forEach(function (button) {
      button.addEventListener("click", function () { setMode(button.getAttribute("data-mode")); });
    });
    document.getElementById("next-section-button").addEventListener("click", function () { moveSection(1); });
    document.addEventListener("keydown", function (event) {
      if (state.mode !== "presentation") return;
      var tag = event.target.tagName;
      if (["INPUT", "TEXTAREA", "SELECT", "BUTTON"].indexOf(tag) !== -1 || event.target.isContentEditable) return;
      if (["PageDown", "ArrowRight", "ArrowDown", " "].indexOf(event.key) !== -1) { event.preventDefault(); moveSection(1); }
      if (["PageUp", "ArrowLeft", "ArrowUp"].indexOf(event.key) !== -1) { event.preventDefault(); moveSection(-1); }
      if (event.key === "Home") { event.preventDefault(); currentSectionIndex = 0; moveSection(0); }
      if (event.key === "End") { event.preventDefault(); currentSectionIndex = visibleTrackedSections().length - 1; moveSection(0); }
    });
    setMode(state.mode);
  }

  function bindRouteControls() {
    document.querySelectorAll("[data-route]").forEach(function (button) {
      button.addEventListener("click", function () { setRoute(button.getAttribute("data-route")); });
    });
    document.addEventListener("click", function (event) {
      var switchButton = event.target.closest("[data-switch-route]");
      if (!switchButton) return;
      setRoute(switchButton.getAttribute("data-switch-route"), { scrollToSen: true });
      showToast("경로 B로 전환했습니다.");
    });
    setRoute(state.route);
  }

  function bindResetDialog() {
    var trigger = document.getElementById("reset-progress-button");
    var dialog = document.getElementById("reset-dialog");
    trigger.addEventListener("click", function () {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else if (window.confirm("전체 진행 상태를 초기화할까요?")) {
        resetAllState();
      }
    });
    dialog.addEventListener("close", function () {
      if (dialog.returnValue === "confirm") resetAllState();
    });
    dialog.querySelectorAll("[data-dialog-value]").forEach(function (button) {
      button.addEventListener("click", function () {
        dialog.close(button.getAttribute("data-dialog-value"));
      });
    });
  }

  function resetAllState() {
    try {
      Object.keys(window.localStorage).forEach(function (key) {
        if (key.indexOf(STORAGE_PREFIX) === 0) window.localStorage.removeItem(key);
      });
    } catch (error) {
      // 저장소를 사용할 수 없어도 새로고침으로 현재 상태는 초기화합니다.
    }
    window.location.reload();
  }

  function initSectionTracking() {
    var sections = visibleTrackedSections();
    var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav-link]"));

    function activate(id) {
      navLinks.forEach(function (link) {
        var active = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-current", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      currentSectionIndex = sections.findIndex(function (section) { return section.id === id; });
      if (currentSectionIndex < 0) currentSectionIndex = 0;
      updateSlideCounter();
    }

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        var visible = entries.filter(function (entry) { return entry.isIntersecting; }).sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
        if (visible[0]) activate(visible[0].target.id);
      }, { rootMargin: "-22% 0px -55% 0px", threshold: [0.05, 0.2, 0.45] });
      sections.forEach(function (section) { observer.observe(section); });
    } else {
      activate(sections[0].id);
    }

    var progressBar = document.getElementById("reading-progress-bar");
    function updateReadingProgress() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progressBar.style.transform = "scaleX(" + progress + ")";
    }
    window.addEventListener("scroll", updateReadingProgress, { passive: true });
    updateReadingProgress();
  }

  renderAccessGuide();
  renderInstructor();
  renderGoals();
  renderFeatures();
  populatePrompts();
  replaceReconstructionsWithCaptures();
  createSlideControls();
  bindCopyButtons();
  bindProgress();
  bindRouteControls();
  initSimulators();
  bindAccordions();
  bindMobileMenu();
  bindPresentationMode();
  bindResetDialog();
  initSectionTracking();
})();
