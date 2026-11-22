import { ExternalLink, BookOpen } from 'lucide-react'

export default function CELESourceLibrary() {
  return <div className="space-y-5">
    <header>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Traceable sources · Philippines</p>
      <h1 className="mt-1 text-2xl font-bold text-white">CELE Source Library</h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">Official PRC documents and clearly identified independent learning resources for Civil Engineering Licensure Examination preparation.</p>
    </header>
    <section className="space-y-4 rounded-2xl border border-cyan-300/15 bg-[#101827] p-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Traceable sources · Philippines</p>
        <h2 className="mt-1 text-xl font-bold text-white">CELE source library</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">Use the official PRC documents to confirm coverage and the linked independent resources for worked practice. Source labels distinguish official examination documents from third-party practice materials.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          ['Principles of Structural Analysis and Design','35%','Engineering mechanics, strength of materials, structural theory, concrete, steel and codes.'],
          ['Applied Mathematics, Surveying, Transportation and Construction','35%','Calculus, data analysis, surveying, highway and transportation, quantity surveying and construction management.'],
          ['Hydraulics and Principles of Geotechnical Engineering','30%','Fluid properties and flow, hydrology, soil properties, seepage, strength, bearing capacity and slope stability.']
        ].map(([name,weight,description])=><div key={name} className="rounded-xl border border-white/10 bg-black/15 p-3"><p className="text-xs font-semibold text-cyan-200">{weight} exam weight</p><h3 className="mt-2 text-sm font-semibold text-white">{name}</h3><p className="mt-2 text-xs leading-5 text-slate-400">{description}</p></div>)}
      </div>
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-white">Official PRC references</h3>
        <a href="https://www.prc.gov.ph/sites/default/files/RevisedExamProgramMarch2026CivilEngg.pdf" target="_blank" rel="noreferrer" className="flex items-start justify-between gap-3 rounded-xl border border-emerald-300/15 bg-emerald-300/5 p-3 hover:bg-emerald-300/10"><span><span className="block text-sm font-semibold text-white">Revised CELE Examination Program · March 2026</span><span className="mt-1 block text-xs text-slate-400">PRC official programme · current subject groups and relative weights</span></span><span className="text-xs text-emerald-200">Official ↗</span></a>
        <a href="https://prc.gov.ph/sites/default/files/2022-01%20Annex%20A%20published%20TOS%20Civil%20Engineering.pdf" target="_blank" rel="noreferrer" className="flex items-start justify-between gap-3 rounded-xl border border-emerald-300/15 bg-emerald-300/5 p-3 hover:bg-emerald-300/10"><span><span className="block text-sm font-semibold text-white">Revised Table of Specifications · Annex A</span><span className="mt-1 block text-xs text-slate-400">PRC Board Resolution No. 01, series of 2022 · exam competency reference</span></span><span className="text-xs text-emerald-200">Official ↗</span></a>
        <a href="https://www.prc.gov.ph/sites/default/files/Board%20of%20Civil%20Engineering-SB.pdf" target="_blank" rel="noreferrer" className="flex items-start justify-between gap-3 rounded-xl border border-emerald-300/15 bg-emerald-300/5 p-3 hover:bg-emerald-300/10"><span><span className="block text-sm font-semibold text-white">Civil Engineering Licensure Examination Syllabi</span><span className="mt-1 block text-xs text-slate-400">PRC Board Resolution No. 02, series of 1995 · official syllabus topics</span></span><span className="text-xs text-emerald-200">Official ↗</span></a>
      </div>
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-white">Published practice and worked-problem sources</h3>
        <a href="https://supertutor.ph/resources/exams/cele-civil-engineering/reviewer/" target="_blank" rel="noreferrer" className="block rounded-xl border border-white/10 p-3 hover:bg-white/5"><div className="flex items-center justify-between gap-3"><span className="text-sm font-semibold text-white">Super Tutor · CELE reviewer and question bank</span><span className="text-xs text-cyan-200">Open ↗</span></div><p className="mt-1 text-xs leading-5 text-slate-400">Third-party practice bank; publisher states 3,671 questions across 11 subjects with explanations. These are reviewer questions, not authenticated PRC past-paper items.</p></a>
        <a href="https://pice-epsa.org/wp-content/uploads/2025/03/CE_Licensure_Exam-Day1Question.pdf" target="_blank" rel="noreferrer" className="block rounded-xl border border-white/10 p-3 hover:bg-white/5"><div className="flex items-center justify-between gap-3"><span className="text-sm font-semibold text-white">PICE-EPSA · Civil Engineering Licensure Exam Mock, Day 1</span><span className="text-xs text-cyan-200">Open PDF ↗</span></div><p className="mt-1 text-xs leading-5 text-slate-400">Public mock examination PDF dated February 23, 2025. Clearly identified as a mock exam, not a past PRC paper.</p></a>
        <a href="https://pice-epsa.org/wp-content/uploads/2025/03/CE_Licensure_Exam-Day15VideoTutorial.pdf" target="_blank" rel="noreferrer" className="block rounded-xl border border-white/10 p-3 hover:bg-white/5"><div className="flex items-center justify-between gap-3"><span className="text-sm font-semibold text-white">PICE-EPSA · Fluid Mechanics solutions</span><span className="text-xs text-cyan-200">Open PDF ↗</span></div><p className="mt-1 text-xs leading-5 text-slate-400">Public educational solution material covering fluid properties and hydrostatics. Treat as instructional practice material.</p></a>
        <a href="https://blog.aralbuddy.com/articles/civil-engineering-board-exam-reviewer/" target="_blank" rel="noreferrer" className="block rounded-xl border border-white/10 p-3 hover:bg-white/5"><div className="flex items-center justify-between gap-3"><span className="text-sm font-semibold text-white">AralBuddy · 15 solved CELE-style problems</span><span className="text-xs text-cyan-200">Open ↗</span></div><p className="mt-1 text-xs leading-5 text-slate-400">Third-party CELE-style practice with worked solutions grouped around the three current exam subject areas.</p></a>
      </div>
      <div className="rounded-xl border border-amber-300/15 bg-amber-300/5 p-3 text-xs leading-5 text-amber-100/80"><strong className="text-amber-100">Authenticity policy:</strong> PRC programme and TOS documents verify exam coverage, not individual question wording. No item in this workspace is labelled an actual past PRC question unless its original official exam source can be independently verified. Third-party, mock, and community-shared questions retain their own source labels.</div>
    </section>
    <div className="rounded-xl border border-white/10 p-4 text-xs leading-5 text-slate-500"><BookOpen size={15} className="mr-2 inline text-cyan-300"/>Official references verify exam coverage; independent resources are labelled according to their publisher and type.</div>
  </div>
}
