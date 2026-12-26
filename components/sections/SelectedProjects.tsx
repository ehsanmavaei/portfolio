import { SectionShell } from "@/components/SectionShell";
import type { SectionProps } from "@/components/types";
import { isFilled, site } from "@/config/site";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function SelectedProjects({ locale, dict }: SectionProps) {
  return (
    <div className="w-full max-w-full min-w-0 border-t border-border bg-page-bg">
      <SectionShell
        id="selected-projects"
        aria-labelledby="selected-projects-heading"
      >
        <header className="min-w-0 max-w-3xl">
          <h2
            id="selected-projects-heading"
            className="text-3xl font-bold tracking-tight text-text"
          >
            {dict.selectedProjects.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-text-muted">
            {dict.selectedProjects.intro}
          </p>
        </header>

        <ul className="mt-10 grid gap-6">
          {site.selectedProjects.map((project) => (
            <li key={project.id}>
              <article className="rounded-[16px] border border-border bg-card-bg p-5 sm:p-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-accent">
                  {project.kind[locale]}
                </p>
                <h3 className="mt-2 max-w-full break-words text-xl font-bold tracking-tight text-text sm:text-2xl">
                  {project.name[locale]}
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-text-muted sm:text-base">
                  {project.summary[locale]}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stackTags.map((tag) => (
                    <li key={tag}>
                      <span className="inline-block rounded-[8px] bg-tag-bg px-2.5 py-1 font-mono text-xs text-text-muted">
                        {tag}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-11 w-full items-center justify-center rounded-[8px] bg-accent px-5 text-sm font-semibold text-white hover:bg-[#2548c7] sm:w-auto ${focusRing}`}
                  >
                    {dict.selectedProjects.visitLive}
                    <span className="ms-2 rtl:rotate-180" aria-hidden="true">
                      →
                    </span>
                  </a>
                  {isFilled(project.githubUrl) ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-11 w-full items-center justify-center rounded-[8px] border border-border bg-page-bg px-5 text-sm font-semibold text-text hover:border-accent hover:text-accent sm:w-auto ${focusRing}`}
                    >
                      {dict.selectedProjects.viewSource}
                    </a>
                  ) : null}
                </div>
                {project.sourcePrivate ? (
                  <p className="mt-4 text-sm text-text-muted">
                    {dict.selectedProjects.sourcePrivate}
                  </p>
                ) : null}
              </article>
            </li>
          ))}
        </ul>
      </SectionShell>
    </div>
  );
}
