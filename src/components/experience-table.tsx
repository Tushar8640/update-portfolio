"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

import type { ExperienceItem } from "@/lib/portfolio-data";
import { focusRing, surface } from "@/lib/design-tokens";

export function ExperienceTable({
  experiences,
  defaultExpandAll = false,
}: {
  experiences: ExperienceItem[];
  defaultExpandAll?: boolean;
}) {
  const [expanded, setExpanded] = useState<string | null>(
    defaultExpandAll ? null : experiences[0]?.id ?? null
  );

  const isOpen = (id: string) => defaultExpandAll || expanded === id;
  const toggle = (id: string) => {
    if (defaultExpandAll) return;
    setExpanded((cur) => (cur === id ? null : id));
  };

  return (
    <>
      {/* Desktop Table */}
      <div className={`${surface} hidden overflow-x-auto sm:block`}>
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">Employment history</caption>
          <thead className="border-b border-[#e7e5e4] text-xs text-[#57534e]">
            <tr>
              {["Period", "Role", "Company", "Location"].map((h) => (
                <th key={h} scope="col" className="px-4 py-2.5 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {experiences.map((e) => {
              const open = isOpen(e.id);
              return (
                <React.Fragment key={e.id}>
                  <tr className="border-t border-[#e7e5e4] align-top transition-colors hover:bg-[#fafaf9]">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-[#57534e]">
                      {e.period}
                    </td>
                    <th scope="row" className="px-4 py-3 text-left font-medium">
                      {defaultExpandAll ? (
                        <span>{e.role}</span>
                      ) : (
                        <button
                          type="button"
                          aria-expanded={open}
                          onClick={() => toggle(e.id)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm text-left transition-colors hover:text-[#c2410c] ${focusRing}`}
                        >
                          <ChevronDown
                            className={`size-4 shrink-0 text-[#57534e] transition-transform duration-200 ${
                              open ? "rotate-180 text-[#c2410c]" : ""
                            }`}
                            aria-hidden="true"
                          />
                          <span>{e.role}</span>
                        </button>
                      )}
                    </th>
                    <td className="px-4 py-3">{e.company}</td>
                    <td className="px-4 py-3 text-[#57534e]">{e.location}</td>
                  </tr>
                  <tr>
                    <td
                      colSpan={4}
                      className={`px-4 ${
                        open ? "border-t border-dashed border-[#e7e5e4] bg-[#fafaf9]/50" : ""
                      }`}
                    >
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-3 py-4 pl-2 text-sm leading-relaxed">
                              <p className="max-w-3xl text-[#171717]">{e.summary}</p>
                              <ul className="max-w-3xl list-disc space-y-1 pl-5 text-[#57534e]">
                                {e.highlights.map((h) => (
                                  <li key={h}>{h}</li>
                                ))}
                              </ul>
                              <p className="font-mono text-xs text-[#57534e]">
                                {e.stack.join(" · ")}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </td>
                  </tr>
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <ul className="space-y-3 sm:hidden">
        {experiences.map((e) => {
          const open = isOpen(e.id);
          return (
            <li key={e.id} className={`${surface} px-4 py-3`}>
              <p className="font-mono text-xs text-[#57534e]">{e.period}</p>
              <button
                type="button"
                aria-expanded={open}
                onClick={() => toggle(e.id)}
                className={`mt-1 flex w-full cursor-pointer items-center justify-between gap-2 text-left text-sm font-medium ${focusRing}`}
              >
                <span>{e.role}</span>
                {!defaultExpandAll && (
                  <ChevronDown
                    className={`size-4 shrink-0 text-[#57534e] transition-transform duration-200 ${
                      open ? "rotate-180 text-[#c2410c]" : ""
                    }`}
                    aria-hidden="true"
                  />
                )}
              </button>
              <p className="text-sm text-[#57534e]">
                {e.company} · {e.location}
              </p>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 space-y-2 border-t border-dashed border-[#e7e5e4] pt-3 text-sm">
                      <p className="text-[#171717]">{e.summary}</p>
                      <ul className="list-disc space-y-1 pl-5 text-[#57534e]">
                        {e.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                      <p className="font-mono text-xs text-[#57534e]">
                        {e.stack.join(" · ")}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </>
  );
}
