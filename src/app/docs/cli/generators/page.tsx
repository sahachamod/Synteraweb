import CodeBlock from "@/components/docs/CodeBlock";

const generators = [
  { name: "controller", desc: "Generate a controller with route handlers", example: `$ syntara g controller users --api\n\nCREATE src/app/http/controllers/users_controller.rs` },
  { name: "model", desc: "Generate a model (optionally with migration)", example: `$ syntara g model user --migration\n\nCREATE src/app/models/user.rs\nCREATE database/migrations/2024_01_15_create_users_table.rs` },
  { name: "migration", desc: "Generate a database migration file", example: `$ syntara g migration add_email_to_users\n\nCREATE database/migrations/2024_01_15_add_email_to_users.rs` },
  { name: "middleware", desc: "Generate HTTP middleware", example: `$ syntara g middleware rate_limiter\n\nCREATE src/app/http/middleware/rate_limiter.rs` },
  { name: "service", desc: "Generate a service (business logic layer)", example: `$ syntara g service users\n\nCREATE src/app/services/users_service.rs` },
  { name: "guard", desc: "Generate an authentication guard", example: `$ syntara g guard auth\n\nCREATE src/app/guards/auth_guard.rs` },
  { name: "module", desc: "Generate a full module (controller + service + model + dto + migration — 5 files)", example: `$ syntara g module users\n\n⚡ Generating module: Users\n\nCREATE src/app/http/controllers/users.rs\nCREATE src/app/services/users.rs\nCREATE src/app/models/users.rs\nCREATE src/app/http/requests/users.rs\nCREATE database/migrations/..._create_users_table.rs\n\n✅ Module Users generated!` },
  { name: "seed", desc: "Generate a database seeder", example: `$ syntara g seed users\n\nCREATE database/seeders/users_seeder.rs` },
  { name: "test", desc: "Generate a test file", example: `$ syntara g test users\n\nCREATE tests/unit/users.rs` },
  { name: "resource", desc: "Generate full CRUD resource (controller + model + service + dto + migration + test — 6 files)", example: `$ syntara g resource posts --api\n\n⚡ Generating resource: Posts\n\nCREATE src/app/http/controllers/posts.rs\nCREATE src/app/models/posts.rs\nCREATE src/app/services/posts.rs\nCREATE src/app/http/requests/posts.rs\nCREATE database/migrations/..._create_posts_table.rs\nCREATE tests/unit/posts.rs\n\n✅ Resource Posts generated successfully!\n\n  → Next steps:\n  1. Add routes in src/routes/api.rs\n  2. Register model in src/app/models/mod.rs\n  3. Run: syntara db migrate` },
  { name: "dto", desc: "Generate a data transfer object (validation struct)", example: `$ syntara g dto create-user\n\nCREATE src/app/http/requests/create_user_dto.rs` },
  { name: "validator", desc: "Generate a custom validator", example: `$ syntara g validator email\n\nCREATE src/app/http/requests/email.rs` },
  { name: "event", desc: "Generate a domain event", example: `$ syntara g event user-created\n\nCREATE src/app/events/user_created_event.rs` },
  { name: "listener", desc: "Generate an event listener", example: `$ syntara g listener send-welcome --event user-created\n\nCREATE src/app/listeners/send_welcome_listener.rs` },
  { name: "job", desc: "Generate a background/queued job", example: `$ syntara g job send-email\n\nCREATE src/app/jobs/send_email_job.rs` },
  { name: "mail", desc: "Generate a mailable class", example: `$ syntara g mail welcome\n\nCREATE src/app/mail/welcome_mail.rs` },
  { name: "channel", desc: "Generate a WebSocket channel handler", example: `$ syntara g channel notifications\n\nCREATE src/app/http/controllers/notifications.rs` },
  { name: "navbar", desc: "Generate a frontend navbar component (CSS framework-aware)", example: `$ syntara g navbar [name]\n\nCREATE frontend/src/components/navbar.js\nCREATE frontend/src/assets/css/components/navbar.css` },
  { name: "sidebar", desc: "Generate a frontend sidebar component (CSS framework-aware)", example: `$ syntara g sidebar [name]\n\nCREATE frontend/src/components/sidebar.js\nCREATE frontend/src/assets/css/components/sidebar.css` },
  { name: "header", desc: "Generate a frontend header component (CSS framework-aware)", example: `$ syntara g header [name]\n\nCREATE frontend/src/components/header.js\nCREATE frontend/src/assets/css/components/header.css` },
  { name: "footer", desc: "Generate a frontend footer component (CSS framework-aware)", example: `$ syntara g footer [name]\n\nCREATE frontend/src/components/footer.js\nCREATE frontend/src/assets/css/components/footer.css` },
  { name: "signin", desc: "Generate a sign-in page with backend auth (alias: login). Auto-generates auth_controller.rs, SQL migration, and wires routes in api.rs.", example: `$ syntara g signin\n\nCREATE frontend/src/pages/sign_in.js\nCREATE frontend/src/assets/css/pages/auth.css\nCREATE src/app/http/controllers/auth_controller.rs\nCREATE database/migrations/..._create_users_table.sql\n✓ Wired auth routes in src/routes/api.rs\n\n  API endpoints:\n  POST /auth/register   Register a new user\n  POST /auth/login      Sign in and get JWT token\n  GET  /auth/me         Get current user (requires Bearer token)` },
  { name: "signup", desc: "Generate a sign-up page with backend auth (alias: register). Shares auth_controller and migration with signin.", example: `$ syntara g signup\n\nCREATE frontend/src/pages/sign_up.js\nCREATE frontend/src/assets/css/pages/auth.css` },
  { name: "button", desc: "Generate a button UI component with variants (primary, secondary, danger, outline, ghost).", example: `$ syntara g button\n\nCREATE frontend/src/components/ui/button.js  → createButton()` },
  { name: "input", desc: "Generate a text input with label, validation, and password toggle.", example: `$ syntara g input\n\nCREATE frontend/src/components/ui/input.js  → createInput()` },
  { name: "textarea", desc: "Generate a textarea with character counter and auto-resize.", example: `$ syntara g textarea\n\nCREATE frontend/src/components/ui/textarea.js  → createTextarea()` },
  { name: "select", desc: "Generate a custom dropdown with search/filter support.", example: `$ syntara g select\n\nCREATE frontend/src/components/ui/select.js  → createSelect()` },
  { name: "checkbox", desc: "Generate a styled checkbox with accent color.", example: `$ syntara g checkbox\n\nCREATE frontend/src/components/ui/checkbox.js  → createCheckbox()` },
  { name: "radio", desc: "Generate a radio button group.", example: `$ syntara g radio\n\nCREATE frontend/src/components/ui/radio.js  → createRadioGroup()` },
  { name: "switch", desc: "Generate a toggle switch with animation.", example: `$ syntara g switch\n\nCREATE frontend/src/components/ui/switch.js  → createSwitch()` },
  { name: "slider", desc: "Generate a range slider with value display.", example: `$ syntara g slider\n\nCREATE frontend/src/components/ui/slider.js  → createSlider()` },
  { name: "datepicker", desc: "Generate a date picker with calendar icon.", example: `$ syntara g datepicker\n\nCREATE frontend/src/components/ui/datepicker.js  → createDatePicker()` },
  { name: "timepicker", desc: "Generate a time picker with clock icon.", example: `$ syntara g timepicker\n\nCREATE frontend/src/components/ui/timepicker.js  → createTimePicker()` },
  { name: "fileupload", desc: "Generate a drag-and-drop file upload zone.", example: `$ syntara g fileupload\n\nCREATE frontend/src/components/ui/fileupload.js  → createFileUpload()` },
  { name: "search", desc: "Generate a search input with debounce and clear.", example: `$ syntara g search\n\nCREATE frontend/src/components/ui/search.js  → createSearchInput()` },
  { name: "label", desc: "Generate a styled label with required indicator.", example: `$ syntara g label\n\nCREATE frontend/src/components/ui/label.js  → createLabel()` },
  { name: "tooltip", desc: "Generate a hover tooltip (top/bottom/left/right).", example: `$ syntara g tooltip\n\nCREATE frontend/src/components/ui/tooltip.js  → createTooltip()` },
  { name: "badge", desc: "Generate a badge with variants (success, warning, danger, info).", example: `$ syntara g badge\n\nCREATE frontend/src/components/ui/badge.js  → createBadge()` },
  { name: "avatar", desc: "Generate an avatar with image or initials fallback.", example: `$ syntara g avatar\n\nCREATE frontend/src/components/ui/avatar.js  → createAvatar()` },
  { name: "spinner", desc: "Generate a loading spinner animation.", example: `$ syntara g spinner\n\nCREATE frontend/src/components/ui/spinner.js  → createSpinner()` },
  { name: "progress", desc: "Generate a progress bar with percentage.", example: `$ syntara g progress\n\nCREATE frontend/src/components/ui/progress.js  → createProgressBar()` },
  { name: "skeleton", desc: "Generate a skeleton loader (text, circle, rect).", example: `$ syntara g skeleton\n\nCREATE frontend/src/components/ui/skeleton.js  → createSkeleton()` },
];

export default function GeneratorsPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Generators</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        The <code className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">syntara generate</code> command scaffolds backend components, frontend layouts, and 19 pre-designed UI components.
      </p>

      <CodeBlock code="$ syntara generate <type> <name> [options]" />

      {generators.map((g) => (
        <div key={g.name} className="mt-10">
          <h2 className="text-xl font-bold text-navy mb-2">{g.name}</h2>
          <p className="text-[15px] text-gray-500 mb-3">{g.desc}</p>
          <CodeBlock code={g.example} />
        </div>
      ))}
    </div>
  );
}
