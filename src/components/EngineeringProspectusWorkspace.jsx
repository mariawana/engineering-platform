import { useMemo, useState } from 'react'

const curricula = [
  {
    field: 'Civil Engineering',
    program: 'Bachelor of Science in Civil Engineering',
    specialization: 'Structural Engineering',
    institution: 'Southern Mindanao Colleges, Pagadian City',
    schoolYear: '2022–2023',
    sourceNote: 'Transcribed from the supplied BSCE prospectus images. Course titles, codes, units and semester groupings follow the document; unclear or absent details are not inferred.',
    years: [
      { year: 'First Year', terms: [
        { term: 'First Semester', courses: [
          ['Math 111','Calculus 1 (Differential Calculus)',3,0,3,''],
          ['CE 111','Civil Engineering Orientation',2,0,2,''],
          ['ES 111','Chemistry for Engineers (Lec)',3,3,4,''],
          ['GE 1','Purposive Communication',3,0,3,''],
          ['GE 2','Readings in Philippine History',3,0,3,''],
          ['GE 3','Mathematics in the Modern World',3,0,3,''],
          ['Jeep Start 101','Job Enabling English Proficiency 1',3,0,3,''],
          ['PATHFIT 1','Physical Activity Towards Health and Fitness 1',2,0,2,''],
          ['NSTP 1','National Service Training Program 1',3,0,3,'']
        ]},
        { term: 'Second Semester', courses: [
          ['Math 112','Calculus 2 (Integral Calculus)',3,0,3,'Math 111'],
          ['ES 112','Physics for Engineers (Lec)',3,3,4,'Math 111'],
          ['ES 113','Engineering Drawing and Plans',0,3,1,''],
          ['ES 114','Computer Fundamentals and Programming',1,3,2,''],
          ['GE 5','Understanding the Self',3,0,3,''],
          ['GE 7','The Contemporary World',3,0,3,''],
          ['GE 9','Life and Works of Rizal',3,0,3,''],
          ['Jeep Start 102','Job Enabling English Proficiency 2',3,0,3,'Jeep Start 101'],
          ['PATHFIT 2','Physical Activity Towards Health and Fitness 2',2,0,2,'PATHFIT 1'],
          ['NSTP 2','National Service Training Program 2',3,0,3,'NSTP 1']
        ]}
      ]},
      { year: 'Second Year', terms: [
        { term: 'First Semester', courses: [
          ['Math 121','Differential Equations',3,0,3,'Math 112'],
          ['CE 121','Fundamentals of Surveying',3,6,5,'ES 113'],
          ['ES 121','Computer-Aided Drafting 1',0,3,1,''],
          ['ES 122','Statics of Rigid Bodies',3,0,3,'Math 112, ES 112'],
          ['ES 125','Engineering Economy',3,0,3,'2nd Year Standing'],
          ['GE 6','Ethics',3,0,3,''],
          ['GE 8','Science Technology and Society',3,0,3,''],
          ['GE Elec 1A','Environmental Science',3,0,3,''],
          ['PATHFIT 3','Physical Activity Towards Health and Fitness 3',2,0,2,'PATHFIT 2']
        ]},
        { term: 'Second Semester', courses: [
          ['Math 122','Engineering Data Analysis',3,0,3,'Math 111'],
          ['CE 122','Geology for Civil Engineers',2,0,2,'ES 111'],
          ['CE 123','Construction Materials and Testing 1',2,3,3,'ES 122'],
          ['ES 126','Dynamics of Rigid Bodies',2,0,2,'ES 122'],
          ['ES 127','Mechanics of Deformable Bodies 1',4,0,4,'ES 122'],
          ['GE 4','Art Appreciation',3,0,3,''],
          ['GE Elec 2','Readings in Governance and Philippine Constitution',3,0,3,''],
          ['GE Elec 3A','Gender and Society',3,0,3,''],
          ['PATHFIT 4','Physical Activity Towards Health and Fitness 4',2,0,2,'PATHFIT 3']
        ]}
      ]},
      { year: 'Third Year', terms: [
        { term: 'First Semester', courses: [
          ['Math 131','Numerical Solutions to CE Problems',2,3,3,'Math 121'],
          ['CE 131','Structural Theory',3,3,4,'ES 127'],
          ['CE 132','Highway and Railroad Engineering',3,0,3,'CE 121'],
          ['CEA 131','Engineering Utilities 1',3,0,3,'ES 112'],
          ['CEA 132','Engineering Utilities 2',3,0,3,'ES 112'],
          ['ES 131','Engineering Management',3,0,3,'3rd Year Standing'],
          ['GEC 131','Technopreneurship',3,0,3,''],
          ['Jeep Accel 101','English for Specific Purpose',3,0,3,'Jeep Accel 102']
        ]},
        { term: 'Second Semester', courses: [
          ['CE 133','Building System Design',2,3,3,'ES 113'],
          ['CE 134','Principles of Steel Design',2,3,3,'ES 127, CE 131'],
          ['CE 135','Principles of Reinforced/Prestressed Concrete',3,3,4,'CE 131'],
          ['CE 136','Hydraulics',4,3,5,'ES 127'],
          ['CE 137','Hydrology',2,0,2,'ES 126, ES 127'],
          ['CE 138','CE Laws, Ethics and Contracts',2,0,2,'3rd Year Standing'],
          ['CE 139','CE Correlation 1',3,0,3,'3rd Year Standing'],
          ['Jeep Accel 102','English for Specific Purpose',3,0,3,'Jeep Accel 101']
        ]},
        { term: 'Summer', courses: [
          ['CE 140','On-the-job Training',3,320,3,'Incoming fourth year']
        ]}
      ]},
      { year: 'Fourth Year', terms: [
        { term: 'First Semester', courses: [
          ['CE 141','Geotechnical Engineering 1 (Soil Mechanics)',3,3,4,'CE 122, ES 127'],
          ['CE 142','Principles of Transportation Engineering',3,0,3,'CE 132'],
          ['CE 143','CE Project 1',1,3,2,'4th Year Standing'],
          ['CE 144','Foundation Engineering',3,0,3,'CE 131'],
          ['CE 145','Seminars and Field Trips',0,3,1,'4th Year Standing'],
          ['CES 141','Computer Softwares in Structural Analysis',2,3,3,'CE 131'],
          ['CES 142','Design of Steel Structure',2,3,3,'CE 131, CE 134'],
          ['CES 143','Reinforced/Prestressed Concrete Design',2,3,3,'CE 131'],
          ['ES 141','Computer Aided Drafting 2',0,3,1,'ES 121']
        ]},
        { term: 'Second Semester', courses: [
          ['CE 146','CE Project 2',1,3,2,'CE 143'],
          ['CE 147','Quantity Surveying',1,3,2,'CE 133'],
          ['CE 148','Construction Methods & Project Management',3,0,3,'4th Year Standing'],
          ['CE 149','CE Correlation 2',3,0,3,'4th Year Standing'],
          ['CES 144','Earthquake Engineering',3,0,3,'CE 131'],
          ['CES 145','Bridge Engineering',3,0,3,'CE 131'],
          ['CES 146','Foundation and Retaining Wall Design',2,3,3,'CE 131']
        ]}
      ]}
    ]
  },
  {
    field: 'Geodetic Engineering',
    program: 'Geodetic Engineering',
    institution: 'Student portal course-record screenshots supplied by the user',
    schoolYear: 'Records shown; academic year not stated',
    sourceNote: 'This is a partial course-record transcription, not a complete official Geodetic Engineering prospectus. Only courses visible in the supplied portal screenshots are listed. “SHOW” is retained where that is the displayed title.',
    years: [
      { year: 'First Year', terms: [
        { term: 'First Semester', courses: [
          ['ES 114A','Computer Fundamentals and Programming',1,2,null,''],
          ['ES 115','Safety Management',1,0,null,''],
          ['ES 121','Computer-Aided Drafting 1',0,1,null,''],
          ['GE 1','SHOW',3,0,null,''],
          ['GEOE 111','General Surveying 1',2,1,null,''],
          ['GEOE 112','Introduction to the Laws on Private and Public Land',2,0,null,''],
          ['JEEP START 101','SHOW',3,0,null,''],
          ['MATH 111','Calculus 1 (Differential Calculus)',3,0,null,''],
          ['NSTP 1','SHOW',3,0,null,'']
        ]},
        { term: 'Second Semester', courses: [
          ['ES 112','Physics for Engineers',3,1,null,''],
          ['GE 2','SHOW',3,0,null,''],
          ['GEOE 113','General Surveying 2',2,2,null,''],
          ['GEOE 114','Cartography',1,2,null,''],
          ['GEOE 115','Principles of Geology',3,0,null,''],
          ['JEEP START 102','SHOW',3,0,null,''],
          ['MATH 112','Calculus 2 (Integral Calculus)',3,0,null,''],
          ['NSTP 2','SHOW',3,0,null,''],
          ['PATHFIT 2','SHOW',2,0,null,'']
        ]}
      ]},
      { year: 'Second Year', terms: [
        { term: 'First Semester', courses: [
          ['EE 125','Electrical and Electronics Engineering for Geodetic Engineers',3,0,null,''],
          ['ES 122A','Engineering Mechanics',3,0,null,''],
          ['ES 125','Engineering Economics',3,0,null,''],
          ['GE 3','SHOW',3,0,null,''],
          ['GEOE 121','Engineering Surveys',2,2,null,''],
          ['GEOE 122','Geometric Geodesy',3,0,null,''],
          ['GEOE 123','Theory of Errors and Adjustments',3,0,null,''],
          ['MATH 121','Differential Equation',3,0,null,''],
          ['PATHFIT 3','SHOW',2,0,null,'']
        ]},
        { term: 'Second Semester', courses: [
          ['GE 4','SHOW',3,0,null,''],
          ['GEOE 124','Hydrographic Surveying',3,0,null,''],
          ['GEOE 125','Physical Geodesy',2,0,null,''],
          ['GEOE 126','Geodetic Engineering Laws, Obligations, Contracts and Ethics',2,0,null,''],
          ['GEOE 127','Satellite Geodesy',4,0,null,''],
          ['GEOE 128','Geodetic Computations and Adjustments',2,1,null,''],
          ['GEOE 129','Geodetic Surveying',3,0,null,''],
          ['MATH 122','Engineering Data Analysis',3,0,null,''],
          ['PATHFIT 4','SHOW',2,0,null,'']
        ]}
      ]}
    ]
  }
]

export default function EngineeringProspectusWorkspace() {
  const [selected, setSelected] = useState('Civil Engineering')
  const [search, setSearch] = useState('')
  const curriculum = curricula.find(item => item.field === selected) || curricula[0]
  const filteredYears = useMemo(() => curriculum.years.map(year => ({
    ...year,
    terms: year.terms.map(term => ({ ...term, courses: term.courses.filter(course => course.join(' ').toLowerCase().includes(search.toLowerCase())) })).filter(term => term.courses.length)
  })).filter(year => year.terms.length), [curriculum, search])
  const count = curriculum.years.reduce((sum, year) => sum + year.terms.reduce((n, term) => n + term.courses.length, 0), 0)
  return (
    <section className="space-y-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Learning · Course catalog</p>
        <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Engineering Prospectus</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">Browse each engineering program separately. Choose a field to view its year levels, semesters and listed subjects.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {curricula.map(item => <button key={item.field} onClick={() => { setSelected(item.field); setSearch('') }} className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${selected === item.field ? 'border-cyan-400 bg-cyan-400/10 text-cyan-200' : 'border-white/10 bg-[#101827] text-slate-300 hover:border-white/25'}`}>{item.field}</button>)}
      </div>
      <div className="rounded-2xl border border-white/10 bg-[#101827] p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div><h2 className="text-lg font-bold text-white">{curriculum.program}</h2><p className="mt-1 text-sm text-slate-400">{curriculum.institution}</p>{curriculum.specialization && <p className="mt-1 text-sm text-cyan-300">Specialization: {curriculum.specialization}</p>}<p className="mt-1 text-xs text-slate-500">{curriculum.schoolYear}</p></div>
          <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300">{count} listed courses</span>
        </div>
        <div className="mt-4"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search course code or subject..." className="field-input w-full sm:max-w-md" /></div>
        <p className="mt-3 text-xs leading-5 text-amber-200/80">{curriculum.sourceNote}</p>
      </div>
      {filteredYears.map(year => <div key={year.year} className="space-y-3">
        <h2 className="text-lg font-bold text-white">{year.year}</h2>
        {year.terms.map(term => <div key={term.term} className="overflow-hidden rounded-2xl border border-white/10 bg-[#101827]">
          <div className="border-b border-white/10 px-4 py-3"><h3 className="font-semibold text-cyan-200">{term.term}</h3></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-white/[0.03] text-xs uppercase tracking-wide text-slate-400"><tr><th className="px-4 py-3">Course code</th><th className="px-4 py-3">Subject</th><th className="px-3 py-3 text-center">Lec</th><th className="px-3 py-3 text-center">Lab</th><th className="px-3 py-3 text-center">Units</th><th className="px-4 py-3">Prerequisite</th></tr></thead>
            <tbody>{term.courses.map((course, index) => <tr key={course[0]} className="border-t border-white/[0.06] text-slate-300"><td className="px-4 py-3 font-medium text-white">{course[0]}</td><td className="px-4 py-3">{course[1]}</td><td className="px-3 py-3 text-center tabular-nums">{course[2]}</td><td className="px-3 py-3 text-center tabular-nums">{course[3]}</td><td className="px-3 py-3 text-center tabular-nums">{course[4] ?? '—'}</td><td className="px-4 py-3 text-slate-400">{course[5] || '—'}</td></tr>)}</tbody>
          </table></div>
        </div>)}
      </div>)}
      {filteredYears.length === 0 && <p className="rounded-xl border border-white/10 p-5 text-sm text-slate-400">No subjects match your search.</p>}
      <p className="text-xs text-slate-500">Use this as a reference transcription and confirm current course offerings, prerequisites and unit values with the institution.</p>
    </section>
  )
}
