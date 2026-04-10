const { render, tags, attrs, handlers } = window.erg0;
const { div, nav, span, button, a, h1, h2, h3, p, br, img, audio } = tags;
const iconifyIcon = tags["iconify-icon"];
const {
  class: c,
  href: hrefAttr,
  style: sty,
  src: srcAttr,
  alt: altAttr,
  loading: loadingAttr,
  decoding: decodingAttr,
  draggable: draggableAttr,
  controls: controlsAttr,
  preload: preloadAttr,
} = attrs;
const iconAttr = attrs.icon;
const ariaHidden = attrs["aria-hidden"];
const dataTilt = attrs["data-tilt"];
const { onclick } = handlers;

const {
  profile: PROFILE,
  categories: TAGS,
  projects: PROJECTS,
  contactGalleryIds: CONTACT_GALLERY_IDS,
} = window.PORTFOLIO_DATA;

const ICONS = {
  featured: "bi:stars",
  telegram: "fa-brands:telegram-plane",
  instagram: "fa-brands:instagram",
  soundcloud: "fa-brands:soundcloud",
  youtube: "fa-brands:youtube",
  email: "bi:envelope",
  phone: "bi:telephone",
  location: "bi:geo-alt",
  audio: "ph:music-notes-fill",
  clip: "ph:video-camera-fill",
  event: "ph:calendar-fill",
  pic: "ph:image-fill",
};

const CONTENT_TYPE_LABELS = {
  pic: "Зображення",
  audio: "Аудіо",
  clip: "Кліп",
  event: "Подія",
};

const CONTENT_TYPE_ICONS = {
  audio: "audio",
  clip: "clip",
  event: "event",
  pic: "pic",
};

const Icon = (name, ...mods) =>
  iconifyIcon(c`svg-icon`, iconAttr`${ICONS[name] || name}`, ariaHidden`true`, ...mods);

const AssetImage = (src, alt, ...mods) =>
  img(
    c`media-img`,
    srcAttr`${src}`,
    altAttr`${alt}`,
    loadingAttr`lazy`,
    decodingAttr`async`,
    draggableAttr`false`,
    ...mods
  );

const PROJECTS_BY_ID = new Map(PROJECTS.map((project) => [project.id, project]));
const CONTACT_GALLERY = CONTACT_GALLERY_IDS.map((id) => PROJECTS_BY_ID.get(id)).filter(Boolean);

const ProjectTypeLabel = (project) =>
  CONTENT_TYPE_LABELS[project.content?.type] || "Content";

const ProjectIcon = (project, ...mods) => {
  const iconName = CONTENT_TYPE_ICONS[project.content?.type];
  return iconName ? Icon(iconName, ...mods) : null;
};

const ProjectTypeBadge = (project) => {
  const icon = ProjectIcon(project);
  return icon ? div(c`pcard-ico-badge tilt-float`, icon) : null;
};

const ProjectImage = (project, alt, ...mods) =>
  AssetImage(project.content.image, alt || `${project.title} artwork`, ...mods);

const ProjectAction = (project) => {
  const actionUrl =
    (project.action?.url && project.action.url !== "#" ? project.action.url : "") ||
    project.content?.videoUrl ||
    "";
  const actionLabel =
    (project.action?.url && project.action.url !== "#" ? project.action.label : "") ||
    (project.content?.videoUrl ? "Open clip" : "");

  return actionUrl
    ? a(c`proj-link tilt tilt-chip`, hrefAttr`${actionUrl}`, dataTilt`8`, actionLabel)
    : null;
};

const ProjectContentPanel = (project) => {
  const content = project.content || {};

  if (content.type === "audio") {
    return div(
      c`content-card`,
      div(
        c`content-head`,
        div(c`content-kicker`, Icon("audio"), "Аудіо прев'ю"),
        p(
          c`content-note`,
          content.audioNote || "Додайте шлях до аудіофайлу в portfolio-data.js, щоб увімкнути програвач."
        )
      ),
      div(
        c`audio-shell`,
        div(c`audio-title`, content.audioTitle || project.title),
        content.audioSrc
          ? audio(c`audio-player`, controlsAttr``, preloadAttr`none`, srcAttr`${content.audioSrc}`)
          : div(c`clip-empty`, p(c`content-note`, "Аудіофайл ще не підключено.")),
        content.audioSrc && p(c`content-note`, content.audioSrc)
      )
    );
  }

  if (content.type === "clip") {
    return div(
      c`content-card`,
      div(
        c`content-head`,
        div(c`content-kicker`, Icon("clip"), "Посилання на кліп"),
        p(
          c`content-note`,
          content.clipNote || "Додайте посилання YouTube або шлях до локального MP4 у portfolio-data.js."
        )
      ),
      div(
        c`clip-empty`,
        Icon("clip"),
        p(
          c`content-note`,
          content.videoUrl
            ? "Посилання на кліп додано. Скористайтеся кнопкою дії у проєкті."
            : "Відеокліп ще не підключено. Додайте content.videoUrl у portfolio-data.js."
        )
      )
    );
  }

  if (content.type === "event") {
    return div(
      c`content-card`,
      div(
        c`content-head`,
        div(c`content-kicker`, Icon("event"), "Деталі події"),
        p(
          c`content-note`,
          content.eventNote || "Використовуйте цей тип для концертів, інсталяцій, презентацій та шоукейсів."
        )
      ),
      div(
        c`event-grid`,
        div(
          c`event-item`,
          div(c`event-item-label`, "Дата"),
          div(c`event-item-value`, content.dateLabel || "Уточнюється")
        ),
        div(
          c`event-item`,
          div(c`event-item-label`, "Майданчик"),
          div(c`event-item-value`, content.venue || "Уточнюється")
        ),
        div(
          c`event-item`,
          div(c`event-item-label`, "Місце"),
          div(c`event-item-value`, content.city || "Уточнюється")
        ),
        div(
          c`event-item`,
          div(c`event-item-label`, "Статус"),
          div(c`event-item-value`, content.status || "Незабаром")
        )
      )
    );
  }

  return div(
    c`content-card`,
    div(
      c`content-head`,
      div(c`content-kicker`, "Зображення"),
      p(c`content-note`, content.caption || "Контент лише із зображенням без додаткових медіа.")
    ),
    div(c`content-art`, ProjectImage(project, `${project.title} artwork detail`))
  );
};

let page = "login";
let projectId = null;
let activeTag = "Всі";

const go = (nextPage) => {
  page = nextPage;
  projectId = null;
  window.scrollTo(0, 0);
};

const goProject = (id) => {
  page = "project";
  projectId = id;
  window.scrollTo(0, 0);
};

const canTilt = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const updateTilt = (el) => {
  const state = el._tiltState;
  if (!state) return;

  state.currentX += (state.targetX - state.currentX) * 0.14;
  state.currentY += (state.targetY - state.currentY) * 0.14;

  if (Math.abs(state.targetX - state.currentX) < 0.01) state.currentX = state.targetX;
  if (Math.abs(state.targetY - state.currentY) < 0.01) state.currentY = state.targetY;

  el.style.setProperty("--rx", `${state.currentX.toFixed(2)}deg`);
  el.style.setProperty("--ry", `${state.currentY.toFixed(2)}deg`);

  if (state.currentX !== state.targetX || state.currentY !== state.targetY) {
    state.frame = requestAnimationFrame(() => updateTilt(el));
    return;
  }

  state.frame = 0;
};

const queueTiltFrame = (el) => {
  const state = el._tiltState;
  if (!state || state.frame) return;
  state.frame = requestAnimationFrame(() => updateTilt(el));
};

const resetTilt = (el) => {
  const state = el._tiltState;
  if (state) {
    state.targetX = 0;
    state.targetY = 0;
    queueTiltFrame(el);
    return;
  }
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
};

const bindTilt = (el) => {
  if (el.dataset.tiltReady === "true") return;
  el.dataset.tiltReady = "true";
  el._tiltState = { currentX: 0, currentY: 0, targetX: 0, targetY: 0, frame: 0 };

  const onMove = (event) => {
    if (!canTilt()) return resetTilt(el);
    const rect = el.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    const depth = parseFloat(el.dataset.tilt || "10");
    const maxTilt = depth * 0.55;
    const state = el._tiltState;

    state.targetX = (0.5 - py) * maxTilt;
    state.targetY = (px - 0.5) * maxTilt * -1;
    queueTiltFrame(el);
  };

  const onLeave = () => resetTilt(el);

  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerleave", onLeave);
  el.addEventListener("pointerup", onLeave);
  el.addEventListener("pointercancel", onLeave);
  resetTilt(el);
};

let enhancementsQueued = false;
const queueEnhancements = () => {
  if (enhancementsQueued) return;
  enhancementsQueued = true;
  requestAnimationFrame(() => {
    enhancementsQueued = false;
    document.querySelectorAll(".tilt").forEach(bindTilt);
  });
};

const Footer = () =>
  div(c`foot`, span(c`foot-b`, "folio."), span("Демо · 2026"));

const Nav = () => {
  const navActive = projectId ? "home" : page;
  return nav(
    div(
      c`nav-inner`,
      div(c`nav-logo`, onclick(() => go("home")), "folio."),
      div(
        c`nav-links`,
        button(
          c`nav-link tilt tilt-chip ${navActive === "home" ? "active" : ""}`,
          dataTilt`5`,
          onclick(() => go("home")),
          "Головна"
        ),
        button(
          c`nav-link tilt tilt-chip ${navActive === "contact" ? "active" : ""}`,
          dataTilt`5`,
          onclick(() => go("contact")),
          "Контакти"
        )
      )
    )
  );
};

const HomePage = () => {
  const featuredProject = PROJECTS.find((project) => project.featured);
  const rest = PROJECTS.filter((project) => !project.featured);
  const tagToType = { Аудіо: "audio", Зображення: "pic", Кліп: "clip", Подія: "event" };
  const list =
    activeTag === "Всі"
      ? rest
      : rest.filter((project) => project.content?.type === tagToType[activeTag]);

  return div(
    c`wrap`,
    div(
      c`hero`,
      div(c`avatar tilt tilt-card`, dataTilt`14`, AssetImage(PROFILE.avatarImage, `${PROFILE.name} avatar`)),
      h1(PROFILE.name),
      div(c`hero-tag`, PROFILE.tagline),
      p(c`hero-bio`, PROFILE.bio)
    ),

    div(
      c`pills`,
      ...PROFILE.links.map((link) =>
        a(
          c`pill tilt tilt-chip`,
          hrefAttr`${link.url}`,
          dataTilt`6`,
          span(c`pill-ico`, Icon(link.iconName)),
          link.label
        )
      )
    ),

    div(c`hr`),
    div(c`sec`, span(c`sec-t`, Icon("featured"), "Вибране")),

    featuredProject &&
      div(
        c`feat tilt tilt-card tilt-deep`,
        onclick(() => goProject(featuredProject.id)),
        dataTilt`14`,
        div(
          c`feat-vis`,
          ProjectImage(featuredProject, `${featuredProject.title} cover`, c`feat-img`),
          div(c`feat-cir`),
          div(c`feat-cir`),
          div(c`feat-cir`),
          Icon("featured", c`feat-star tilt-float`),
          span(c`feat-badge`, "Featured")
        ),
        div(
          c`feat-body`,
          h2(featuredProject.title),
          div(
            c`feat-meta`,
            span(ProjectTypeLabel(featuredProject)),
            span("|"),
            span(featuredProject.year)
          ),
          p(c`feat-desc`, featuredProject.description)
        )
      ),

    div(c`hr`, sty`margin-top:20px`),
    div(c`sec`, span(c`sec-t`, "Проєкти")),

    div(
      c`tags`,
      ...TAGS.map((tag) =>
        button(
          c`tag tilt tilt-chip ${activeTag === tag ? "on" : ""}`,
          dataTilt`5`,
          onclick(() => {
            activeTag = tag;
          }),
          tag
        )
      )
    ),

    div(
      c`pcards`,
      ...list.map((project) =>
        div(
          c`pcard tilt tilt-card`,
          onclick(() => goProject(project.id)),
          dataTilt`11`,
          div(
            c`pcard-row`,
            div(c`pcard-ico`, ProjectImage(project, `${project.title} thumbnail`)),
            div(
              c`pcard-info`,
              div(c`pcard-title`, project.title),
              div(
                c`pcard-meta`,
                ProjectIcon(project, sty`width:13px;height:13px`),
                span(ProjectTypeLabel(project)),
                span(c`pcard-dot`),
                span(project.year)
              )
            ),
            span(c`pcard-arr`, "->")
          )
        )
      )
    ),

    Footer()
  );
};

const ProjectPage = () => {
  const project = PROJECTS_BY_ID.get(projectId);
  if (!project) return div();

  return div(
    c`wrap`,
    button(c`proj-back tilt tilt-chip`, onclick(() => go("home")), dataTilt`5`, "← Назад до проєктів"),

    div(
      c`proj-hero tilt tilt-card tilt-deep`,
      dataTilt`13`,
      ProjectImage(project, `${project.title} hero image`, c`proj-hero-img`),
      div(c`feat-cir`, sty`width:120px;height:120px`),
      div(c`feat-cir`, sty`width:200px;height:200px;animation-delay:.5s`),
      div(c`feat-cir`, sty`width:280px;height:280px;animation-delay:1s`),
      ProjectIcon(project, c`proj-hero-ico tilt-float`)
    ),

    div(c`proj-head`, span(c`proj-type`, ProjectTypeLabel(project))),
    h1(c`proj-title`, project.title),
    p(c`proj-year`, project.year),
    p(c`proj-desc`, project.description),
    p(c`proj-details`, project.details),

    ProjectContentPanel(project),

    div(
      c`proj-info-grid`,
      div(div(c`proj-info-label`, "Роль"), div(c`proj-info-val`, project.role)),
      div(div(c`proj-info-label`, "Клієнт"), div(c`proj-info-val`, project.client)),
      div(div(c`proj-info-label`, "Тип"), div(c`proj-info-val`, ProjectTypeLabel(project)))
    ),

    ProjectAction(project),
    Footer()
  );
};

const ContactPage = () =>
  div(
    c`wrap`,
    div(c`contact-hero`, h1("Давайте працювати разом"), p("Є ідея проєкту? Ми раді почути.")),

    // div(
    //   c`contact-gallery`,
    //   ...CONTACT_GALLERY.map((project) =>
    //     div(c`contact-shot tilt tilt-card`, dataTilt`12`, ProjectImage(project, `${project.title} artwork`))
    //   )
    // ),

    div(
      c`contact-card tilt tilt-card`,
      dataTilt`10`,
      h3("Зв'язатися"),
      div(c`contact-row`, div(c`contact-ico`, Icon("email")), div(div(c`contact-label`, "Email"), div(c`contact-val`, PROFILE.contact.email))),
      div(c`contact-row`, div(c`contact-ico`, Icon("telegram")), div(div(c`contact-label`, "Telegram"), div(c`contact-val`, PROFILE.contact.telegram))),
      div(c`contact-row`, div(c`contact-ico`, Icon("phone")), div(div(c`contact-label`, "Телефон"), div(c`contact-val`, PROFILE.contact.phone))),
      div(c`contact-row`, div(c`contact-ico`, Icon("location")), div(div(c`contact-label`, "Місцезнаходження"), div(c`contact-val`, PROFILE.contact.location)))
    ),

    div(
      c`contact-card tilt tilt-card`,
      dataTilt`10`,
      h3("Соцмережі"),
      ...PROFILE.links.map((link) =>
        div(c`contact-row`, div(c`contact-ico`, Icon(link.iconName)), div(div(c`contact-val`, link.label)))
      )
    ),

    Footer()
  );

const LoginPage = () =>
  div(
    c`login`,
    div(c`login-logo tilt tilt-card`, dataTilt`15`, Icon("featured")),
    h1("folio."),
    p("Ваше мультидисциплінарне портфоліо.", br(), "Одне посилання. Всі ваші роботи."),
    button(c`login-btn tilt tilt-chip`, onclick(() => go("home")), dataTilt`8`, Icon("telegram", c`login-btn-ico`), " Увійти через Telegram"),
    button(c`login-demo tilt tilt-chip`, onclick(() => go("home")), dataTilt`5`, "Переглянути демо →")
  );

const App = () => {
  if (page === "login") return div(c`shell`, LoginPage());

  return div(
    c`shell`,
    Nav(),
    page === "home" && HomePage(),
    page === "project" && projectId && ProjectPage(),
    page === "contact" && ContactPage()
  );
};

const root = document.getElementById("root");
render(root, () => {
  queueEnhancements();
  return App();
});
