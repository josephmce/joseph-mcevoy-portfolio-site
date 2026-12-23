import type { GalleryItem, Project } from "@/types/content";

const imagePath = "/images/projects/technical-platform";

const updatedScreenshots: GalleryItem[] = [
  { src: `${imagePath}/updated/dashboard-latest.png`, alt: "Latest Technical Platform dashboard with reporting filters, summary cards, Report Overview controls and customer charts", caption: "Latest dashboard and reporting controls" },
  { src: `${imagePath}/updated/rich-text-editor-word-paste.png`, alt: "New rich-text editor displaying formatted content pasted from Word, including headings and a comparison table", caption: "New rich-text editor: pasted Word content" },
  { src: `${imagePath}/updated/rich-text-editor-powerpoint-paste.png`, alt: "New rich-text editors showing content pasted from another editor and from a PowerPoint presentation", caption: "New rich-text editor: content from other editors and PowerPoint" },
  { src: `${imagePath}/updated/report-overview-history.png`, alt: "Past report overviews modal showing previous entries and restore actions over the dashboard", caption: "Report Overview history" },
  { src: `${imagePath}/updated/powerpoint-preview.png`, alt: "PowerPoint attachment displayed in the shared file preview modal with slide navigation and a download control", caption: "PowerPoint attachment preview" },
  { src: `${imagePath}/updated/dashboard-filters.webp`, alt: "Updated Technical Platform dashboard with date, customer and technical group filters above reporting widgets", caption: "Dashboard and reporting filters" },
  { src: `${imagePath}/updated/dashboard-overview.webp`, alt: "Full dashboard showing project totals, customer charts, project priorities and market sector reporting", caption: "Dashboard overview" },
  { src: `${imagePath}/updated/technical-projects-list.webp`, alt: "Technical Projects directory with search, filters, status indicators and project links", caption: "Technical Projects list" },
  { src: `${imagePath}/updated/project-list-thumbnail-preview.webp`, alt: "A product image preview displayed while hovering over a project in the directory", caption: "Project thumbnail preview" },
  { src: `${imagePath}/updated/project-details-view-mode.png`, alt: "Saved project details displayed in a read-only card with an Edit details action", caption: "Project Details: view mode" },
  { src: `${imagePath}/updated/project-details-edit-mode.webp`, alt: "Project details and classification fields open for editing with a Save changes button", caption: "Project Details: edit mode" },
  { src: `${imagePath}/updated/project-overview.webp`, alt: "Project Overview with formatted text, Edit and Delete controls and a product image attachment", caption: "Project Overview" },
  { src: `${imagePath}/updated/project-tracker-edit-mode.webp`, alt: "Project Tracker editor with separate update, next steps and next milestone fields and Save and Cancel controls", caption: "Project Tracker: editing an update" },
  { src: `${imagePath}/updated/project-tracker-list.webp`, alt: "Project Tracker list with search and filters above project update, next steps and next milestone cards", caption: "Project Tracker: updates across projects" },
  { src: `${imagePath}/updated/project-actions.webp`, alt: "Project Actions table with owners, status labels, due dates and entry controls", caption: "Project actions" },
  { src: `${imagePath}/updated/research-and-development-entries.webp`, alt: "Research and development entries presented as individual cards with dates, formatted content and attached files", caption: "Research and development records" },
  { src: `${imagePath}/updated/technical-services-list.webp`, alt: "Technical Services list with search, filters, status labels and links to service records", caption: "Technical Services" },
  { src: `${imagePath}/updated/my-actions.webp`, alt: "My Actions page showing assigned work with project links, status and due dates", caption: "My Actions" },
  { src: `${imagePath}/updated/document-preview-modal.webp`, alt: "A test Word document displayed in the shared attachment preview modal with Download and Close controls", caption: "Attachment preview modal" },
  { src: `${imagePath}/updated/unsaved-edits-navigation.webp`, alt: "Open editing dropdown listing project sections while a rich-text editor and unsaved changes indicator are visible", caption: "Editing notifications and navigation" },
  { src: `${imagePath}/updated/unsaved-edits-walkthrough.gif`, alt: "Animated walkthrough of open editors and unsaved changes in the Technical Platform", caption: "Unsaved edits walkthrough" },
  { src: `${imagePath}/updated/help-guide.webp`, alt: "Technical Platform Help Guide explaining navigation, editing controls, saving and notification indicators", caption: "Help Guide" },
];

const previousScreenshots: GalleryItem[] = [
  { src: `${imagePath}/previous/dashboard.webp`, alt: "Previous Technical Platform dashboard with the original blue interface and reporting charts", caption: "Previous dashboard" },
  { src: `${imagePath}/previous/technical-projects-list.webp`, alt: "Previous Technical Projects list with the original filters, table layout and priority colours", caption: "Previous Technical Projects list" },
  { src: `${imagePath}/previous/project-details.webp`, alt: "Previous project page with editable project fields and collapsible technical sections", caption: "Previous project details" },
  { src: `${imagePath}/previous/project-details-expanded.webp`, alt: "Previous project page with all technical sections expanded into one long form", caption: "Previous project details: all sections open" },
  { src: `${imagePath}/previous/project-tracker.webp`, alt: "Previous Project Tracker layout showing project updates in the original table-based interface", caption: "Previous Project Tracker" },
  { src: `${imagePath}/previous/my-actions.webp`, alt: "Previous My Actions page with assigned actions in the original blue table layout", caption: "Previous My Actions" },
  { src: `${imagePath}/previous/technical-services-list.webp`, alt: "Previous Technical Services table with the original navigation, filters and status controls", caption: "Previous Technical Services" },
];

export const technicalPlatform: Project = {
  id: "technical-platform",
  order: 4,
  title: "Technical Platform - Project Management",
  slug: "technical-platform",
  summary: "Modernising an internal application for managing technical projects, recording progress and reviewing supporting information.",
  featured: false,
  client: "CCL Design",
  role: "Full Stack Web Developer and UX/UI Designer",
  status: "Live",
  scope: "Application modernisation, editing workflows, rich-text integration and project reporting",
  headlineOutcome: "38% less project creation time through inline editing, streamlined document uploads and improved navigation.",
  relatedProjectSlugs: ["webhub"],
  categories: [
    { title: "Web Development", slug: "web-development" },
    { title: "UX/UI", slug: "ux-ui" },
    { title: "Web Applications", slug: "web-applications" },
  ],
  services: [
    "Requirements gathering",
    "UX/UI design",
    "Frontend development",
    "Backend development",
    "Legacy application modernisation",
    "Rich-text editor integration",
    "SQL Server development",
    "Document previews",
    "Testing and deployment configuration",
  ],
  technologies: [
    "ASP.NET Web Forms",
    ".NET Framework 4.5.2",
    "C#",
    "ADO.NET",
    "SQL Server",
    "SQL Server Management Studio",
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "Web Components",
    "ProseMirror",
    "Git/GitHub",
    "IIS",
  ],
  coverImage: `${imagePath}/cover-workspace.png`,
  sections: [
    {
      title: "Overview",
      blocks: [
        { type: "paragraph", text: "I modernised CCL Design's Technical Platform to make technical project information easier to find, update and review. The application brings project details, research, trials, actions, progress updates and supporting documents together in one workspace." },
        { type: "paragraph", text: "The work covered the interface and the behaviour behind it: how users enter formatted content, distinguish saved information from open edits, review previous updates and navigate between related projects." },
        { type: "paragraph", text: "The platform is live. The latest screenshots show the new rich-text editor, updated dashboard, Report Overview history and PowerPoint attachment previews alongside earlier views of the modernised interface." },
      ],
    },
    {
      title: "Impact",
      blocks: [
        { type: "paragraph", text: "The wider platform modernisation reduced project creation time by 38%, through inline editing, streamlined document uploads and improved navigation." },
        { type: "paragraph", text: "The reusable TypeScript rich-text editor, shared with WebHub, simplified content creation and eliminated formatting-related support tickets. The update described below builds on this work with clearer save controls, retained progress history and consistent access to project records and documents." },
      ],
    },
    {
      title: "The challenge",
      blocks: [
        { type: "paragraph", text: "The existing application supported a wide range of technical records, but its editing experience varied between sections. Some fields opened directly in editable forms, while others required an Edit action. Save controls did not always make their scope clear." },
        { type: "paragraph", text: "The previous rich-text editor also made it difficult to bring information across from Office documents. Pasted content could lose formatting, wide tables could stretch the page, and attachment previews were inconsistent." },
        { type: "paragraph", text: "Project progress presented another limitation. Updating the tracker replaced the previous information, making it difficult to follow how a project had developed over time." },
      ],
    },
    {
      title: "From viewing a project to saving an update",
      blocks: [
        { type: "heading", text: "1. Review the current information" },
        { type: "paragraph", text: "Project Details and Project Tracker open in a read-only view. Users can check the saved information before choosing to edit it, while consistent cards and controls make the different tabs easier to scan." },
        { type: "image", item: { src: `${imagePath}/updated/project-details-view-mode.png`, alt: "Project Details in read-only mode with a clearly positioned Edit details button", caption: "Saved project information is readable before an editor is opened.", width: 1717, height: 916 } },
        { type: "heading", text: "2. Edit in context" },
        { type: "paragraph", text: "Editing opens the relevant fields with a visible editing badge and highlighted border. A modern rich-text editor supports formatted text, tables and supported clipboard content from Word, Excel and PowerPoint." },
        { type: "paragraph", text: "Tab indicators and an editing dropdown help users find open editors and identify unsaved changes." },
        { type: "image", item: { src: `${imagePath}/updated/rich-text-editor-word-paste.png`, alt: "New rich-text editor with headings and a formatted table pasted from Word", caption: "The latest editor displays pasted Word content, including headings and tables, within the project record.", width: 1903, height: 904 } },
        { type: "heading", text: "3. Save and review previous updates" },
        { type: "paragraph", text: "Save and Cancel controls remain available at the bottom right while editing. Saving a new tracker update creates a separate entry, while previous updates remain accessible through a history popup." },
        { type: "paragraph", text: "The Report Overview follows a similar approach, keeping earlier entries available for review." },
        { type: "image", item: { src: `${imagePath}/updated/report-overview-history.png`, alt: "Past report overviews modal listing previous entries with restore actions", caption: "Earlier Report Overview entries can be reviewed and restored from the history modal.", width: 1915, height: 903 } },
        { type: "image", item: { src: `${imagePath}/updated/project-tracker-edit-mode.webp`, alt: "Project Tracker update form with separate update, next steps and next milestone fields and Save and Cancel controls", caption: "New tracker updates are saved as separate entries, preserving earlier progress information.", width: 1794, height: 1055 } },
      ],
    },
    {
      title: "Process",
      blocks: [
        { type: "paragraph", text: "I refined the application's layouts around consistent project cards, readable field labels and clearly positioned actions. This included aligning the technical record tabs, condensing entry headers and keeping wide content within horizontally scrollable containers." },
        { type: "paragraph", text: "I integrated the CCL Rich Text Editor, a standalone JavaScript component built on ProseMirror, into the existing Web Forms application. The integration needed to preserve stored content, synchronise edits during postbacks and work alongside the application's validation and draft tracking." },
        { type: "paragraph", text: "I revised the save workflows so that project sections and individual entries have their own actions. Editing indicators distinguish an open editor from a changed record, while a page-leaving warning helps users recognise when unsaved changes remain." },
        { type: "paragraph", text: "For Project Tracker, I separated progress entries from the main project record and retained existing tracker information through a data-preserving migration. This introduced a history of updates with creation and modification dates, rather than continually replacing one set of fields." },
        { type: "paragraph", text: "I updated the attachment experience around a shared preview modal, including PowerPoint support and image thumbnails in file lists. I also kept Previous and Next Project navigation within the selected technical group." },
        { type: "paragraph", text: "On the dashboard, I added customer, group, technical group, market sector and status filters alongside the date range. These allow users to refine the summary widgets before reviewing the underlying project information." },
        { type: "paragraph", text: "I introduced Git and GitHub to the development team, with shared workflows for branching, pull requests and code reviews to improve collaboration and code quality." },
        { type: "paragraph", text: "I prepared a dedicated review environment and configurable test/live links for the connected Technical Report and TDS applications. An updated Help Guide explains editing, saving and the notification indicators." },
      ],
    },
    {
      title: "Outcome",
      blocks: [
        { type: "paragraph", text: "The updated platform gives users a more consistent way to review project information, make changes and understand what still needs saving." },
        { type: "paragraph", text: "Project progress and report overview history remain available for later reference. Rich-text editing and document previews support the technical material users work with, while contained layouts and contextual navigation make longer records easier to manage." },
        { type: "paragraph", text: "The dedicated development environment provides a separate space for colleagues to review further changes and test workflows using dummy information before subsequent live releases." },
      ],
    },
    {
      title: "Updated Technical Platform",
      blocks: [
        { type: "paragraph", text: "The gallery starts with the latest dashboard, rich-text editor, report history and PowerPoint preview screenshots. These show content pasted from Word, PowerPoint and another editor. Earlier views of the modernised platform and the animated editing walkthrough follow, documenting how the interface has evolved." },
        { type: "slider", label: "Updated Technical Platform screenshots", items: updatedScreenshots },
      ],
    },
    {
      title: "Previous platform",
      blocks: [
        { type: "paragraph", text: "These screenshots show the earlier application, including its long project forms, original navigation and tracker layout. They provide a reference for the interface and workflow changes described above." },
        { type: "slider", label: "Previous Technical Platform screenshots", items: previousScreenshots },
      ],
    },
  ],
};
