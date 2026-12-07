"use strict";

(() => {
  const STORAGE_KEY = "web-development.senior-lead-diagnostic.v1";
  const EXPORT_VERSION = 1;
  const CONFIDENCE_LABELS = {
    confident: "Уверен",
    partial: "Частично уверен",
    guess: "Догадываюсь",
    unknown: "Не знаю"
  };
  const sections = window.DIAGNOSTIC_SECTIONS || [];
  const allQuestions = sections.flatMap((section) => section.questions.map((question) => ({ ...question, sectionId: section.id })));
  const questionById = new Map(allQuestions.map((question) => [question.id, question]));

  const elements = {
    welcome: document.getElementById("welcome"),
    workspace: document.getElementById("workspace"),
    totalCount: document.getElementById("totalCount"),
    sectionCount: document.getElementById("sectionCount"),
    coreCount: document.getElementById("coreCount"),
    estimatedTime: document.getElementById("estimatedTime"),
    startButton: document.getElementById("startButton"),
    resumeButton: document.getElementById("resumeButton"),
    homeButton: document.getElementById("homeButton"),
    sectionNav: document.getElementById("sectionNav"),
    answerFilter: document.getElementById("answerFilter"),
    progressText: document.getElementById("progressText"),
    progressPercent: document.getElementById("progressPercent"),
    progressBar: document.getElementById("progressBar"),
    saveStatus: document.getElementById("saveStatus"),
    sectionHeader: document.getElementById("sectionHeader"),
    questionList: document.getElementById("questionList"),
    emptyFilter: document.getElementById("emptyFilter"),
    previousSectionButton: document.getElementById("previousSectionButton"),
    nextSectionButton: document.getElementById("nextSectionButton"),
    exportMarkdownButton: document.getElementById("exportMarkdownButton"),
    exportJsonButton: document.getElementById("exportJsonButton"),
    importInput: document.getElementById("importInput"),
    resetButton: document.getElementById("resetButton"),
    resetDialog: document.getElementById("resetDialog"),
    confirmResetButton: document.getElementById("confirmResetButton"),
    toast: document.getElementById("toast")
  };

  let state = loadState();
  let saveTimer;
  let toastTimer;

  function emptyState() {
    return {
      version: EXPORT_VERSION,
      startedAt: null,
      updatedAt: null,
      mode: "full",
      currentSectionId: sections[0]?.id || null,
      answers: {}
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return emptyState();
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch (error) {
      console.error("Не удалось прочитать сохранённую диагностику", error);
      return emptyState();
    }
  }

  function normalizeState(candidate) {
    const clean = emptyState();
    if (!candidate || typeof candidate !== "object") return clean;
    clean.startedAt = validDate(candidate.startedAt) ? candidate.startedAt : null;
    clean.updatedAt = validDate(candidate.updatedAt) ? candidate.updatedAt : null;
    clean.mode = candidate.mode === "core" ? "core" : "full";
    clean.currentSectionId = sections.some((section) => section.id === candidate.currentSectionId)
      ? candidate.currentSectionId
      : clean.currentSectionId;
    const answers = candidate.answers && typeof candidate.answers === "object" ? candidate.answers : {};
    for (const [id, answer] of Object.entries(answers)) {
      if (!questionById.has(id) || !answer || typeof answer !== "object") continue;
      clean.answers[id] = {
        text: typeof answer.text === "string" ? answer.text.slice(0, 50000) : "",
        confidence: Object.hasOwn(CONFIDENCE_LABELS, answer.confidence) ? answer.confidence : "",
        updatedAt: validDate(answer.updatedAt) ? answer.updatedAt : null
      };
    }
    return clean;
  }

  function validDate(value) {
    return typeof value === "string" && Number.isFinite(Date.parse(value));
  }

  function saveState(immediate = false) {
    clearTimeout(saveTimer);
    elements.saveStatus.textContent = "Сохраняем…";
    elements.saveStatus.classList.remove("save-status--error");
    const write = () => {
      try {
        state.updatedAt = new Date().toISOString();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        elements.saveStatus.textContent = `Сохранено локально в ${new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit" }).format(new Date())}`;
      } catch (error) {
        console.error("Не удалось сохранить диагностику", error);
        elements.saveStatus.textContent = "Локальное сохранение недоступно. Сделайте экспорт.";
        elements.saveStatus.classList.add("save-status--error");
      }
    };
    if (immediate) write();
    else saveTimer = setTimeout(write, 450);
  }

  function selectedMode() {
    return document.querySelector('input[name="mode"]:checked')?.value === "core" ? "core" : "full";
  }

  function syncModeInputs() {
    document.querySelectorAll('input[name="mode"]').forEach((input) => {
      input.checked = input.value === state.mode;
    });
  }

  function questionsForSection(section, mode = state.mode) {
    return mode === "core" ? section.questions.filter((question) => question.core) : section.questions;
  }

  function visibleQuestions() {
    return sections.flatMap((section) => questionsForSection(section));
  }

  function isAnswered(id) {
    const answer = state.answers[id];
    return Boolean(answer && (answer.text.trim() || answer.confidence === "unknown"));
  }

  function isUncertain(id) {
    const answer = state.answers[id];
    return Boolean(answer && ["partial", "guess", "unknown"].includes(answer.confidence));
  }

  function hasProgress() {
    return Object.values(state.answers).some((answer) => answer.text.trim() || answer.confidence);
  }

  function initOverview() {
    const totalMinutes = allQuestions.reduce((sum, question) => sum + question.estimate, 0);
    const core = allQuestions.filter((question) => question.core);
    elements.totalCount.textContent = allQuestions.length;
    elements.sectionCount.textContent = sections.length;
    elements.coreCount.textContent = core.length;
    elements.estimatedTime.textContent = `${Math.round(totalMinutes / 60)} ч`;
    elements.resumeButton.hidden = !hasProgress();
    syncModeInputs();
  }

  function start(useSavedPosition) {
    state.mode = selectedMode();
    state.startedAt ||= new Date().toISOString();
    if (!useSavedPosition || !sections.some((section) => section.id === state.currentSectionId)) {
      state.currentSectionId = sections[0]?.id || null;
    }
    elements.welcome.hidden = true;
    elements.workspace.hidden = false;
    saveState(true);
    renderWorkspace();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderWorkspace() {
    renderSectionNav();
    renderSection();
    updateProgress();
  }

  function renderSectionNav() {
    const fragment = document.createDocumentFragment();
    for (const section of sections) {
      const questions = questionsForSection(section);
      const answered = questions.filter((question) => isAnswered(question.id)).length;
      const option = document.createElement("option");
      option.value = section.id;
      option.textContent = `${section.order}. ${section.title} — ${answered}/${questions.length}`;
      fragment.append(option);
    }
    elements.sectionNav.replaceChildren(fragment);
    elements.sectionNav.value = state.currentSectionId;
  }

  function renderSection() {
    const section = sections.find((item) => item.id === state.currentSectionId) || sections[0];
    if (!section) return;
    state.currentSectionId = section.id;
    const sectionQuestions = questionsForSection(section);
    const filter = elements.answerFilter.value;
    const filteredQuestions = sectionQuestions.filter((question) => {
      if (filter === "unanswered") return !isAnswered(question.id);
      if (filter === "uncertain") return isUncertain(question.id);
      if (filter === "answered") return isAnswered(question.id);
      return true;
    });

    elements.sectionHeader.replaceChildren();
    const meta = document.createElement("div");
    meta.className = "section-header__meta";
    appendText(meta, "span", `Раздел ${section.order} из ${sections.length}`);
    appendText(meta, "span", `${sectionQuestions.length} заданий`);
    appendText(meta, "span", `≈ ${sectionQuestions.reduce((sum, question) => sum + question.estimate, 0)} мин`);
    const title = document.createElement("h2");
    title.textContent = section.title;
    const description = document.createElement("p");
    description.textContent = section.description;
    elements.sectionHeader.append(meta, title, description);

    const fragment = document.createDocumentFragment();
    filteredQuestions.forEach((question) => fragment.append(createQuestionCard(question)));
    elements.questionList.replaceChildren(fragment);
    elements.emptyFilter.hidden = filteredQuestions.length > 0;

    const index = sections.indexOf(section);
    elements.previousSectionButton.disabled = index === 0;
    elements.nextSectionButton.disabled = index === sections.length - 1;
    elements.nextSectionButton.textContent = index === sections.length - 1 ? "Последний раздел" : "Следующий раздел";
    renderSectionNav();
  }

  function createQuestionCard(question) {
    const card = document.createElement("article");
    card.className = "question-card";
    card.id = `question-${question.id}`;
    card.dataset.questionId = question.id;
    card.dataset.answered = String(isAnswered(question.id));

    const body = document.createElement("div");
    body.className = "question-card__body";
    const meta = document.createElement("div");
    meta.className = "question-meta";
    appendText(meta, "span", question.id, "question-id");
    appendText(meta, "span", question.kind, "tag");
    appendText(meta, "span", question.level, "tag");
    appendText(meta, "span", `≈ ${question.estimate} мин`, "tag");
    if (question.core) appendText(meta, "span", "Экспресс", "tag tag--core");
    const prompt = document.createElement("p");
    prompt.className = "question-prompt";
    prompt.textContent = question.prompt;
    body.append(meta, prompt);
    if (question.context) {
      const context = document.createElement("p");
      context.className = "question-context";
      context.textContent = question.context;
      body.append(context);
    }
    if (question.code) {
      const code = document.createElement("pre");
      code.className = "code-block";
      code.textContent = question.code;
      body.append(code);
    }

    const answerArea = document.createElement("div");
    answerArea.className = "answer-area";
    const answerField = document.createElement("label");
    answerField.className = "answer-field";
    const answerLabel = document.createElement("span");
    answerLabel.textContent = "Ваш ответ";
    const textarea = document.createElement("textarea");
    textarea.id = `answer-${question.id}`;
    textarea.rows = question.kind === "Практика" ? 9 : 5;
    textarea.maxLength = 50000;
    textarea.placeholder = question.kind === "Практика"
      ? "Решение, допущения, варианты, риски и способ проверки…"
      : "Сформулируйте ответ своими словами. Можно привести пример…";
    textarea.value = state.answers[question.id]?.text || "";
    textarea.addEventListener("input", () => updateAnswer(question.id, "text", textarea.value, card));

    const confidenceField = document.createElement("label");
    confidenceField.className = "confidence-field";
    const confidenceLabel = document.createElement("span");
    confidenceLabel.textContent = "Уверенность";
    confidenceLabel.htmlFor = `confidence-${question.id}`;
    const confidence = document.createElement("select");
    confidence.id = `confidence-${question.id}`;
    const options = { "": "Выберите…", ...CONFIDENCE_LABELS };
    for (const [value, label] of Object.entries(options)) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      confidence.append(option);
    }
    confidence.value = state.answers[question.id]?.confidence || "";
    confidence.addEventListener("change", () => updateAnswer(question.id, "confidence", confidence.value, card));
    answerField.append(answerLabel, textarea);
    confidenceField.append(confidenceLabel, confidence);

    const footer = document.createElement("div");
    footer.className = "answer-footer";
    const answerHint = document.createElement("span");
    answerHint.textContent = "Без ИИ и внешних источников";
    const charCount = document.createElement("span");
    charCount.className = "answer-footer__saved";
    charCount.textContent = textarea.value ? `${textarea.value.length} знаков` : "";
    textarea.addEventListener("input", () => {
      charCount.textContent = textarea.value ? `${textarea.value.length} знаков` : "";
    });
    footer.append(answerHint, charCount);
    answerArea.append(answerField, confidenceField, footer);
    card.append(body, answerArea);
    return card;
  }

  function updateAnswer(id, field, value, card) {
    if (!state.startedAt) state.startedAt = new Date().toISOString();
    const previous = state.answers[id] || { text: "", confidence: "" };
    state.answers[id] = { ...previous, [field]: value, updatedAt: new Date().toISOString() };
    card.dataset.answered = String(isAnswered(id));
    saveState();
    updateProgress();
  }

  function updateProgress() {
    const questions = visibleQuestions();
    const answered = questions.filter((question) => isAnswered(question.id)).length;
    const percent = questions.length ? Math.round((answered / questions.length) * 100) : 0;
    elements.progressText.textContent = `${answered} из ${questions.length} с ответом`;
    elements.progressPercent.textContent = `${percent}%`;
    elements.progressBar.value = percent;
    elements.progressBar.textContent = `${percent}%`;
    const options = elements.sectionNav.options;
    for (const option of options) {
      const section = sections.find((item) => item.id === option.value);
      const sectionQuestions = questionsForSection(section);
      const sectionAnswered = sectionQuestions.filter((question) => isAnswered(question.id)).length;
      option.textContent = `${section.order}. ${section.title} — ${sectionAnswered}/${sectionQuestions.length}`;
    }
  }

  function moveSection(direction) {
    const index = sections.findIndex((section) => section.id === state.currentSectionId);
    const target = sections[index + direction];
    if (!target) return;
    state.currentSectionId = target.id;
    saveState(true);
    renderWorkspace();
    elements.sectionHeader.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function buildExport() {
    return {
      diagnostic: "Senior / Tech Lead / Team Lead — полный срез компетенций",
      formatVersion: EXPORT_VERSION,
      questionSetVersion: window.DIAGNOSTIC_VERSION || "unknown",
      exportedAt: new Date().toISOString(),
      startedAt: state.startedAt,
      updatedAt: state.updatedAt,
      mode: state.mode,
      totals: {
        questions: visibleQuestions().length,
        answered: visibleQuestions().filter((question) => isAnswered(question.id)).length
      },
      sections: sections.map((section) => ({
        id: section.id,
        title: section.title,
        description: section.description,
        questions: questionsForSection(section).map((question) => ({
          id: question.id,
          kind: question.kind,
          level: question.level,
          prompt: question.prompt,
          context: question.context || null,
          code: question.code || null,
          answer: state.answers[question.id]?.text || "",
          confidence: state.answers[question.id]?.confidence || "",
          confidenceLabel: CONFIDENCE_LABELS[state.answers[question.id]?.confidence] || "Не указана",
          answered: isAnswered(question.id),
          answerUpdatedAt: state.answers[question.id]?.updatedAt || null
        }))
      }))
    };
  }

  function download(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function dateStamp() {
    return new Date().toISOString().slice(0, 10);
  }

  function exportJson() {
    saveState(true);
    download(`diagnostika-senior-lead-${dateStamp()}.json`, JSON.stringify(buildExport(), null, 2), "application/json;charset=utf-8");
    showToast("JSON-файл подготовлен");
  }

  function exportMarkdown() {
    saveState(true);
    const data = buildExport();
    const lines = [
      "# Диагностика Senior / Tech Lead / Team Lead",
      "",
      `- Дата экспорта: ${data.exportedAt}`,
      `- Режим: ${data.mode === "full" ? "полный срез" : "экспресс"}`,
      `- Отвечено: ${data.totals.answered} из ${data.totals.questions}`,
      "",
      "> Ответы даны без ИИ и внешних источников. Просьба оценивать не только правильность, но и глубину, практичность, допущения и соответствие уверенности качеству ответа.",
      ""
    ];
    for (const section of data.sections) {
      lines.push(`## ${section.title}`, "", section.description, "");
      for (const question of section.questions) {
        lines.push(`### ${question.id} · ${question.kind} · ${question.level}`, "", question.prompt, "");
        if (question.context) lines.push("**Контекст:**", "", question.context, "");
        if (question.code) lines.push("```java", question.code, "```", "");
        lines.push(`**Уверенность:** ${question.confidenceLabel}`, "", "**Ответ:**", "", question.answer || "—", "");
      }
    }
    download(`diagnostika-senior-lead-${dateStamp()}.md`, lines.join("\n"), "text/markdown;charset=utf-8");
    showToast("Markdown-файл подготовлен");
  }

  async function importJson(file) {
    if (!file) return;
    try {
      if (hasProgress()) exportJson();
      const parsed = JSON.parse(await file.text());
      const imported = emptyState();
      imported.startedAt = validDate(parsed.startedAt) ? parsed.startedAt : new Date().toISOString();
      imported.mode = parsed.mode === "core" ? "core" : "full";
      if (!Array.isArray(parsed.sections)) throw new Error("В файле отсутствует список разделов");
      for (const section of parsed.sections) {
        if (!Array.isArray(section.questions)) continue;
        for (const item of section.questions) {
          if (!questionById.has(item.id)) continue;
          imported.answers[item.id] = {
            text: typeof item.answer === "string" ? item.answer.slice(0, 50000) : "",
            confidence: Object.hasOwn(CONFIDENCE_LABELS, item.confidence) ? item.confidence : "",
            updatedAt: validDate(item.answerUpdatedAt) ? item.answerUpdatedAt : null
          };
        }
      }
      imported.updatedAt = new Date().toISOString();
      state = imported;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      syncModeInputs();
      elements.resumeButton.hidden = !hasProgress();
      start(true);
      showToast("Ответы восстановлены из файла");
    } catch (error) {
      console.error("Ошибка импорта", error);
      showToast(`Не удалось импортировать: ${error.message}`);
    } finally {
      elements.importInput.value = "";
    }
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.hidden = false;
    toastTimer = setTimeout(() => { elements.toast.hidden = true; }, 3500);
  }

  function appendText(parent, tag, text, className) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = text;
    parent.append(element);
  }

  elements.startButton.addEventListener("click", () => start(false));
  elements.resumeButton.addEventListener("click", () => start(true));
  elements.homeButton.addEventListener("click", () => {
    saveState(true);
    elements.workspace.hidden = true;
    elements.welcome.hidden = false;
    initOverview();
    window.scrollTo({ top: 0, behavior: "auto" });
  });
  document.querySelectorAll('input[name="mode"]').forEach((input) => {
    input.addEventListener("change", () => {
      state.mode = selectedMode();
      saveState(true);
    });
  });
  elements.sectionNav.addEventListener("change", () => {
    state.currentSectionId = elements.sectionNav.value;
    saveState(true);
    renderWorkspace();
  });
  elements.answerFilter.addEventListener("change", renderSection);
  elements.previousSectionButton.addEventListener("click", () => moveSection(-1));
  elements.nextSectionButton.addEventListener("click", () => moveSection(1));
  elements.exportJsonButton.addEventListener("click", exportJson);
  elements.exportMarkdownButton.addEventListener("click", exportMarkdown);
  elements.importInput.addEventListener("change", () => importJson(elements.importInput.files[0]));
  elements.resetButton.addEventListener("click", () => {
    if (hasProgress()) exportJson();
    elements.resetDialog.showModal();
  });
  elements.confirmResetButton.addEventListener("click", () => {
    clearTimeout(saveTimer);
    localStorage.removeItem(STORAGE_KEY);
    state = emptyState();
    setTimeout(() => window.location.reload(), 100);
  });
  window.addEventListener("beforeunload", () => saveState(true));

  initOverview();
})();
